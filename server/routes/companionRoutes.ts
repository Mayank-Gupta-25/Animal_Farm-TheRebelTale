import { Router, Request, Response, NextFunction } from 'express';
import { bookRetriever } from '../retrieval/deterministicRetriever';
import {
  generateCompanionQuiz,
  generateCompanionReply,
  getActiveProviderStatus,
} from '../services/llmClient';
import {
  CompanionChatRequest,
  CompanionFeatureMode,
  CompanionQuizRequest,
  QuizDifficulty,
  ReadingScopeMode,
} from '../../src/types/companion';

export const companionRouter = Router();

const VALID_READING_MODES = new Set<ReadingScopeMode>([
  'spoiler-free',
  'current-chapter',
  'full-book',
]);

const VALID_FEATURE_MODES = new Set<CompanionFeatureMode>([
  'ask',
  'explain-passage',
  'character-explorer',
  'character-chat',
  'symbolism',
  'timeline',
  'what-if',
  'comparison',
  'quiz',
]);

const VALID_DIFFICULTIES = new Set<QuizDifficulty>(['easy', 'medium', 'hard']);

const MAX_MESSAGE_CHARS = 1500;
const MAX_HISTORY_TURNS = 16;

// Lightweight in-memory per-IP sliding window rate limiter
const rateLimitStore = new Map<string, number[]>();

function rateLimitMiddleware(req: Request, res: Response, next: NextFunction) {
  const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS) || 60000;
  const maxRequests = Number(process.env.RATE_LIMIT_MAX_REQUESTS) || 35;

  const clientIp =
    (typeof req.headers['x-forwarded-for'] === 'string'
      ? req.headers['x-forwarded-for'].split(',')[0].trim()
      : req.ip) || 'local-client';

  const now = Date.now();
  const timestamps = (rateLimitStore.get(clientIp) ?? []).filter(
    (t) => now - t < windowMs
  );

  if (timestamps.length >= maxRequests) {
    res.status(429).json({
      error:
        'Rate limit reached for The Reading Companion. Please wait a moment before sending another question.',
    });
    return;
  }

  timestamps.push(now);
  rateLimitStore.set(clientIp, timestamps);
  next();
}

companionRouter.use(rateLimitMiddleware);

/**
 * GET /api/companion/health
 * Returns provider status, model info, and retrieval readiness.
 */
companionRouter.get('/health', (_req: Request, res: Response) => {
  const providerStatus = getActiveProviderStatus();
  const totalChunks = bookRetriever.getAllChunksForRange(
    'animal-farm',
    1,
    10
  ).length;

  res.json({
    status: 'ok',
    bookId: 'animal-farm',
    indexedChunks: totalChunks,
    ...providerStatus,
  });
});

/**
 * POST /api/companion/chat
 * Handles all 9 conversational and analytical modes with server-enforced spoiler security.
 */
companionRouter.post('/chat', async (req: Request, res: Response) => {
  try {
    const body = req.body as Partial<CompanionChatRequest>;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    const userMessage =
      typeof body.userMessage === 'string' ? body.userMessage.trim() : '';
    if (!userMessage && body.featureMode !== 'explain-passage') {
      res.status(400).json({ error: 'Please provide a question or message.' });
      return;
    }

    if (userMessage.length > MAX_MESSAGE_CHARS) {
      res.status(400).json({
        error: `Message exceeds maximum length of ${MAX_MESSAGE_CHARS} characters.`,
      });
      return;
    }

    const readingMode: ReadingScopeMode = VALID_READING_MODES.has(
      body.readingMode as ReadingScopeMode
    )
      ? (body.readingMode as ReadingScopeMode)
      : 'spoiler-free';

    const featureMode: CompanionFeatureMode = VALID_FEATURE_MODES.has(
      body.featureMode as CompanionFeatureMode
    )
      ? (body.featureMode as CompanionFeatureMode)
      : 'ask';

    const rawHistory = Array.isArray(body.conversationHistory)
      ? body.conversationHistory
      : [];
    const sanitizedHistory = rawHistory
      .filter(
        (turn) =>
          turn &&
          (turn.role === 'user' || turn.role === 'assistant') &&
          typeof turn.content === 'string'
      )
      .slice(-MAX_HISTORY_TURNS)
      .map((turn) => ({
        role: turn.role,
        content: turn.content.slice(0, 1200),
      }));

    const chatRequest: CompanionChatRequest = {
      bookId: 'animal-farm',
      readingMode,
      featureMode,
      currentChapterId:
        typeof body.currentChapterId === 'string'
          ? body.currentChapterId
          : undefined,
      currentChapterNumber: Number(body.currentChapterNumber) || 1,
      activeSectionId:
        typeof body.activeSectionId === 'string'
          ? body.activeSectionId
          : undefined,
      selectedPassage: body.selectedPassage ?? null,
      selectedCharacterId:
        typeof body.selectedCharacterId === 'string'
          ? body.selectedCharacterId
          : null,
      comparisonCharacterIds:
        Array.isArray(body.comparisonCharacterIds) &&
        body.comparisonCharacterIds.length === 2
          ? [
              String(body.comparisonCharacterIds[0]),
              String(body.comparisonCharacterIds[1]),
            ]
          : undefined,
      userMessage:
        userMessage ||
        `Please explain this selected passage from Chapter ${
          body.selectedPassage?.chapterNumber ?? body.currentChapterNumber ?? 1
        }.`,
      conversationHistory: sanitizedHistory,
    };

    const bundle = await bookRetriever.retrieve({
      bookId: chatRequest.bookId,
      queryText: chatRequest.userMessage,
      readingMode: chatRequest.readingMode,
      featureMode: chatRequest.featureMode,
      rawCurrentChapterNumber: chatRequest.currentChapterNumber,
      rawCurrentChapterId: chatRequest.currentChapterId,
      activeSectionId: chatRequest.activeSectionId,
      selectedPassage: chatRequest.selectedPassage,
      selectedCharacterId: chatRequest.selectedCharacterId,
      comparisonCharacterIds: chatRequest.comparisonCharacterIds,
      conversationHistory: chatRequest.conversationHistory,
    });

    const response = await generateCompanionReply(chatRequest, bundle);
    res.json(response);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unexpected server error';
    res.status(500).json({ error: message });
  }
});

/**
 * POST /api/companion/quiz
 * Generates spoiler-safe multi-type comprehension and analytical quizzes.
 */
companionRouter.post('/quiz', async (req: Request, res: Response) => {
  try {
    const body = req.body as Partial<CompanionQuizRequest>;
    const readingMode: ReadingScopeMode = VALID_READING_MODES.has(
      body?.readingMode as ReadingScopeMode
    )
      ? (body?.readingMode as ReadingScopeMode)
      : 'spoiler-free';

    const difficulty: QuizDifficulty = VALID_DIFFICULTIES.has(
      body?.difficulty as QuizDifficulty
    )
      ? (body?.difficulty as QuizDifficulty)
      : 'medium';

    const quizRequest: CompanionQuizRequest = {
      bookId: 'animal-farm',
      readingMode,
      currentChapterNumber: Number(body?.currentChapterNumber) || 1,
      difficulty,
      questionCount: Number(body?.questionCount) || 6,
    };

    const bundle = await bookRetriever.retrieve({
      bookId: quizRequest.bookId,
      queryText: `Quiz for Chapter ${quizRequest.currentChapterNumber}`,
      readingMode: quizRequest.readingMode,
      featureMode: 'quiz',
      rawCurrentChapterNumber: quizRequest.currentChapterNumber,
    });

    const quizResponse = await generateCompanionQuiz(quizRequest, bundle);
    res.json(quizResponse);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unexpected server error';
    res.status(500).json({ error: message });
  }
});