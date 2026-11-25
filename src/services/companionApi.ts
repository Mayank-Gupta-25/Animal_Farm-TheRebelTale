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

/**
 * Resolves the Companion API base URL:
 * - Production (Vercel -> Render): Uses `VITE_API_BASE_URL` (e.g. `https://animal-farm-api.onrender.com`),
 *   safely normalizing trailing slashes or accidental `/api` suffixes.
 * - Local Development: Falls back to `/api/companion` (proxied by Vite to `http://127.0.0.1:3001`).
 */
function resolveApiBase(): string {
  const rawBase = (import.meta.env.VITE_API_BASE_URL ?? '').trim();
  if (!rawBase) {
    return '/api/companion';
  }

  const normalizedOrigin = rawBase
    .replace(/\/+$/, '')
    .replace(/\/api\/companion$/i, '')
    .replace(/\/api$/i, '');

  return `${normalizedOrigin}/api/companion`;
}

export const COMPANION_API_BASE = resolveApiBase();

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
    const response = await fetch(`${COMPANION_API_BASE}/health`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(15000),
    });

    if (response.ok) {
      return (await response.json()) as CompanionHealthResponse;
    }
  } catch {
    // Backend server is cold-starting, offline, or unreachable
  }

  return getLocalHealthFallback();
}

export async function postCompanionChat(
  payload: CompanionChatRequest
): Promise<CompanionChatResponse> {
  try {
    const response = await fetch(`${COMPANION_API_BASE}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(30000),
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

  // Seamless client-side fallback: works offline, keyless, and during backend cold starts
  return localSynthesizeReply(payload);
}

export async function postCompanionQuiz(
  payload: CompanionQuizRequest
): Promise<CompanionQuizResponse> {
  try {
    const response = await fetch(`${COMPANION_API_BASE}/quiz`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(25000),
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
