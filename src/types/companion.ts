import { FarmLocationId, CinematicEventId } from './story';

export type ReadingScopeMode = 'spoiler-free' | 'current-chapter' | 'full-book';

export type CompanionFeatureMode =
  | 'ask'
  | 'explain-passage'
  | 'character-explorer'
  | 'character-chat'
  | 'symbolism'
  | 'timeline'
  | 'what-if'
  | 'comparison'
  | 'quiz';

export type ResponseSourceType =
  | 'llm-gemini'
  | 'llm-openai'
  | 'deterministic-fallback';

export type ValidatedCompanionAction =
  | {
      type: 'FOCUS_3D_CHARACTER';
      label: string;
      characterId: string;
    }
  | {
      type: 'FOCUS_3D_LOCATION';
      label: string;
      locationId: FarmLocationId;
      chapterNumber?: number;
    }
  | {
      type: 'PLAY_3D_CINEMATIC';
      label: string;
      cinematicId: CinematicEventId;
    }
  | {
      type: 'NAVIGATE_CHAPTER_SECTION';
      label: string;
      chapterNumber: number;
      sectionId?: string;
    }
  | {
      type: 'INSPECT_COMMANDMENTS';
      label: string;
      chapterNumber: number;
    };

export interface CompanionCitation {
  chapterNumber: number;
  chapterTitle: string;
  sectionId: string;
  sectionHeading: string;
  paragraphNumber?: number;
  quoteSnippet: string;
}

export interface SelectedPassageContext {
  text: string;
  chapterNumber: number;
  chapterTitle: string;
  sectionId: string;
  sectionHeading: string;
  paragraphIndex?: number;
}

export interface CharacterComparisonRow {
  dimension:
    | 'Personality'
    | 'Goals & Motivations'
    | 'Leadership & Methods'
    | 'Beliefs & Maxims'
    | 'Key Actions'
    | 'Relationships'
    | 'Symbolic Significance';
  firstCharacterValue: string;
  secondCharacterValue: string;
}

export interface CharacterComparisonMatrix {
  firstCharacterId: string;
  firstCharacterName: string;
  firstCharacterTitle: string;
  secondCharacterId: string;
  secondCharacterName: string;
  secondCharacterTitle: string;
  summary: string;
  rows: CharacterComparisonRow[];
  spoilerScopeNote: string;
}

export type QuizQuestionType =
  | 'multiple-choice'
  | 'true-false'
  | 'character-identification'
  | 'event-ordering'
  | 'short-answer'
  | 'analytical';

export type QuizDifficulty = 'easy' | 'medium' | 'hard';

export interface GeneratedQuizQuestion {
  id: string;
  type: QuizQuestionType;
  chapterNumber: number;
  difficulty: QuizDifficulty;
  prompt: string;
  options: string[];
  correctIndex: number;
  sampleAnswer?: string;
  explanation: string;
  citationSectionId?: string;
}

export interface CompanionChatRequest {
  bookId: string;
  readingMode: ReadingScopeMode;
  featureMode: CompanionFeatureMode;
  currentChapterId?: string;
  currentChapterNumber: number;
  activeSectionId?: string;
  selectedPassage?: SelectedPassageContext | null;
  selectedCharacterId?: string | null;
  comparisonCharacterIds?: [string, string];
  userMessage: string;
  conversationHistory: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
}

export interface SpoilerBoundaryStatus {
  readingMode: ReadingScopeMode;
  validatedCurrentChapter: number;
  minAllowedChapter: number;
  maxAllowedChapter: number;
  blockedFutureTopic: boolean;
  blockedReason?: string;
}

export interface CompanionChatResponse {
  answer: string;
  responseSource: ResponseSourceType;
  modelName: string;
  featureMode: CompanionFeatureMode;
  characterPersona?: {
    id: string;
    name: string;
    title: string;
    disclaimer: string;
  };
  comparisonMatrix?: CharacterComparisonMatrix;
  citations: CompanionCitation[];
  suggestedActions: ValidatedCompanionAction[];
  followUpQuestions: string[];
  spoilerBoundary: SpoilerBoundaryStatus;
}

export interface CompanionQuizRequest {
  bookId: string;
  readingMode: ReadingScopeMode;
  currentChapterNumber: number;
  difficulty: QuizDifficulty;
  questionCount?: number;
}

export interface CompanionQuizResponse {
  responseSource: ResponseSourceType;
  modelName: string;
  difficulty: QuizDifficulty;
  spoilerBoundary: SpoilerBoundaryStatus;
  questions: GeneratedQuizQuestion[];
}

export interface CompanionMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
  featureMode: CompanionFeatureMode;
  passageSnapshot?: SelectedPassageContext | null;
  responseSource?: ResponseSourceType;
  modelName?: string;
  characterPersona?: {
    id: string;
    name: string;
    title: string;
    disclaimer: string;
  };
  comparisonMatrix?: CharacterComparisonMatrix;
  citations?: CompanionCitation[];
  suggestedActions?: ValidatedCompanionAction[];
  followUpQuestions?: string[];
  spoilerBoundary?: SpoilerBoundaryStatus;
  isError?: boolean;
}

export interface CompanionConversationSession {
  id: string;
  bookId: string;
  title: string;
  threadType: 'general' | 'character';
  characterId?: string;
  updatedAt: string;
  messages: CompanionMessage[];
}

