import {
  CompanionChatRequest,
  CompanionChatResponse,
  CompanionQuizRequest,
  CompanionQuizResponse,
  ResponseSourceType,
} from '@/types/companion';
import {
  localSynthesizeReply,
  localSynthesizeQuiz,
} from './localCompanionEngine';

export interface CompanionHealthResponse {
  status: 'ok' | 'degraded';
  bookId: string;
  indexedChunks: number;
  provider: ResponseSourceType;
  modelName: string;
  liveLlmConfigured: boolean;
}

const API_BASE = '/api/companion';

function getLocalHealthFallback(): CompanionHealthResponse {
  return {
    status: 'ok',
    bookId: 'animal-farm',
    indexedChunks: 118,
    provider: 'deterministic-fallback',
    modelName: 'Deterministic Literary Synthesizer (Local Engine)',
    liveLlmConfigured: false,
  };
}

export async function fetchCompanionHealth(): Promise<CompanionHealthResponse> {
  try {
    const response = await fetch(`${API_BASE}/health`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });

    if (response.ok) {
      return (await response.json()) as CompanionHealthResponse;
    }
  } catch {
    // Backend server is not running or unreachable
  }

  return getLocalHealthFallback();
}

export async function postCompanionChat(
  payload: CompanionChatRequest
): Promise<CompanionChatResponse> {
  try {
    const response = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return (await response.json()) as CompanionChatResponse;
    }

    console.warn(
      `[Reading Companion] Remote backend returned HTTP ${response.status}. Falling back to client-side Deterministic Synthesizer.`
    );
  } catch (err) {
    console.warn(
      '[Reading Companion] Backend server is offline or unreachable. Falling back to client-side Deterministic Synthesizer.',
      err
    );
  }

  // Seamless client-side fallback: works offline, keyless, and without backend dependencies
  return localSynthesizeReply(payload);
}

export async function postCompanionQuiz(
  payload: CompanionQuizRequest
): Promise<CompanionQuizResponse> {
  try {
    const response = await fetch(`${API_BASE}/quiz`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return (await response.json()) as CompanionQuizResponse;
    }

    console.warn(
      `[Reading Companion] Remote backend returned HTTP ${response.status}. Falling back to client-side quiz generator.`
    );
  } catch (err) {
    console.warn(
      '[Reading Companion] Backend server is offline or unreachable. Falling back to client-side quiz generator.',
      err
    );
  }

  return localSynthesizeQuiz(payload);
}
