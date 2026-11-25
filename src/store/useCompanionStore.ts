import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  CompanionConversationSession,
  CompanionFeatureMode,
  CompanionMessage,
  GeneratedQuizQuestion,
  QuizDifficulty,
  ReadingScopeMode,
  ResponseSourceType,
  SelectedPassageContext,
} from '@/types/companion';
import {
  fetchCompanionHealth,
  postCompanionChat,
  postCompanionQuiz,
} from '@/services/companionApi';
import { useStoryStore } from './useStoryStore';
import { CHARACTERS_DATA } from '@/data/charactersData';

function createInitialSession(): CompanionConversationSession {
  return {
    id: 'session-general-default',
    bookId: 'animal-farm',
    title: 'General Literary Inquiry',
    threadType: 'general',
    updatedAt: new Date().toISOString(),
    messages: [],
  };
}

interface CompanionState {
  isOpen: boolean;
  readingMode: ReadingScopeMode;
  featureMode: CompanionFeatureMode;
  selectedCharacterId: string;
  comparisonPair: [string, string];
  selectedPassage: SelectedPassageContext | null;
  sessions: CompanionConversationSession[];
  activeSessionId: string;
  isLoading: boolean;
  error: string | null;
  providerStatus: {
    provider: ResponseSourceType;
    modelName: string;
    liveLlmConfigured: boolean;
  } | null;

  // Quiz Generator State
  quizDifficulty: QuizDifficulty;
  quizQuestions: GeneratedQuizQuestion[];
  quizUserAnswers: Record<string, number>;
  quizSubmitted: boolean;
  isQuizLoading: boolean;

  // Actions
  openCompanion: (options?: {
    featureMode?: CompanionFeatureMode;
    selectedPassage?: SelectedPassageContext | null;
    characterId?: string;
  }) => void;
  closeCompanion: () => void;
  toggleCompanion: () => void;
  setReadingMode: (mode: ReadingScopeMode) => void;
  setFeatureMode: (mode: CompanionFeatureMode) => void;
  setSelectedCharacterId: (characterId: string) => void;
  setComparisonPair: (pair: [string, string]) => void;
  setSelectedPassage: (passage: SelectedPassageContext | null) => void;
  checkProviderHealth: () => Promise<void>;

  // Conversation Session Actions
  createNewSession: (title?: string) => string;
  selectSession: (sessionId: string) => void;
  renameSession: (sessionId: string, newTitle: string) => void;
  deleteSession: (sessionId: string) => void;
  clearActiveSessionMessages: () => void;

  // Messaging & Regeneration
  sendMessage: (
    userText: string,
    overrideFeatureMode?: CompanionFeatureMode
  ) => Promise<void>;
  explainPassageInCompanion: (passage: SelectedPassageContext) => Promise<void>;
  regenerateLastResponse: () => Promise<void>;

  // Quiz Actions
  setQuizDifficulty: (difficulty: QuizDifficulty) => void;
  generateQuiz: () => Promise<void>;
  selectQuizOption: (questionId: string, optionIndex: number) => void;
  submitQuizAnswers: () => void;
  resetQuizState: () => void;
}

export const useCompanionStore = create<CompanionState>()(
  persist(
    (set, get) => ({
      isOpen: false,
      readingMode: 'spoiler-free',
      featureMode: 'ask',
      selectedCharacterId: 'napoleon',
      comparisonPair: ['napoleon', 'snowball'],
      selectedPassage: null,
      sessions: [createInitialSession()],
      activeSessionId: 'session-general-default',
      isLoading: false,
      error: null,
      providerStatus: null,

      quizDifficulty: 'medium',
      quizQuestions: [],
      quizUserAnswers: {},
      quizSubmitted: false,
      isQuizLoading: false,

      openCompanion: (options) => {
        set((state) => {
          const nextFeature = options?.featureMode ?? state.featureMode;
          const nextCharId = options?.characterId ?? state.selectedCharacterId;
          const nextPassage =
            options?.selectedPassage !== undefined
              ? options.selectedPassage
              : state.selectedPassage;

          return {
            isOpen: true,
            featureMode: nextFeature,
            selectedCharacterId: nextCharId,
            selectedPassage: nextPassage,
            error: null,
          };
        });

        if (options?.featureMode === 'character-chat' && options.characterId) {
          get().setSelectedCharacterId(options.characterId);
        }
      },

      closeCompanion: () => set({ isOpen: false }),

      toggleCompanion: () => set((state) => ({ isOpen: !state.isOpen })),

      setReadingMode: (mode) => set({ readingMode: mode, error: null }),

      setFeatureMode: (mode) => {
        const state = get();
        if (mode === 'character-chat') {
          // Ensure a dedicated character conversation session is active
          const charId = state.selectedCharacterId || 'napoleon';
          const charObj = CHARACTERS_DATA.find((c) => c.id === charId);
          const existingCharSession = state.sessions.find(
            (s) => s.threadType === 'character' && s.characterId === charId
          );

          if (existingCharSession) {
            set({
              featureMode: mode,
              activeSessionId: existingCharSession.id,
              error: null,
            });
          } else {
            const newId = `session-char-${charId}-${Date.now()}`;
            const newSession: CompanionConversationSession = {
              id: newId,
              bookId: 'animal-farm',
              title: `Dialogue with ${charObj?.name ?? charId}`,
              threadType: 'character',
              characterId: charId,
              updatedAt: new Date().toISOString(),
              messages: [],
            };
            set({
              featureMode: mode,
              sessions: [newSession, ...state.sessions],
              activeSessionId: newId,
              error: null,
            });
          }
          return;
        }

        // Switching back to a general literary mode
        const currentSession = state.sessions.find(
          (s) => s.id === state.activeSessionId
        );
        if (currentSession?.threadType === 'character') {
          const generalSession =
            state.sessions.find((s) => s.threadType === 'general') ??
            createInitialSession();
          const hasGeneral = state.sessions.some(
            (s) => s.id === generalSession.id
          );
          set({
            featureMode: mode,
            sessions: hasGeneral
              ? state.sessions
              : [generalSession, ...state.sessions],
            activeSessionId: generalSession.id,
            error: null,
          });
        } else {
          set({ featureMode: mode, error: null });
        }
      },

      setSelectedCharacterId: (characterId) => {
        const state = get();
        if (state.featureMode === 'character-chat') {
          const charObj = CHARACTERS_DATA.find((c) => c.id === characterId);
          const existingCharSession = state.sessions.find(
            (s) =>
              s.threadType === 'character' && s.characterId === characterId
          );
          if (existingCharSession) {
            set({
              selectedCharacterId: characterId,
              activeSessionId: existingCharSession.id,
              error: null,
            });
          } else {
            const newId = `session-char-${characterId}-${Date.now()}`;
            const newSession: CompanionConversationSession = {
              id: newId,
              bookId: 'animal-farm',
              title: `Dialogue with ${charObj?.name ?? characterId}`,
              threadType: 'character',
              characterId,
              updatedAt: new Date().toISOString(),
              messages: [],
            };
            set({
              selectedCharacterId: characterId,
              sessions: [newSession, ...state.sessions],
              activeSessionId: newId,
              error: null,
            });
          }
        } else {
          set({ selectedCharacterId: characterId, error: null });
        }
      },

      setComparisonPair: (pair) => set({ comparisonPair: pair }),

      setSelectedPassage: (passage) => set({ selectedPassage: passage }),

      checkProviderHealth: async () => {
        try {
          const health = await fetchCompanionHealth();
          set({
            providerStatus: {
              provider: health.provider,
              modelName: health.modelName,
              liveLlmConfigured: health.liveLlmConfigured,
            },
          });
        } catch {
          set({
            providerStatus: {
              provider: 'deterministic-fallback',
              modelName: 'Deterministic Literary Synthesizer (Offline Mode)',
              liveLlmConfigured: false,
            },
          });
        }
      },

      createNewSession: (title) => {
        const newId = `session-general-${Date.now()}`;
        const newSession: CompanionConversationSession = {
          id: newId,
          bookId: 'animal-farm',
          title: title?.trim() || 'New Literary Inquiry',
          threadType: 'general',
          updatedAt: new Date().toISOString(),
          messages: [],
        };
        set((state) => ({
          sessions: [newSession, ...state.sessions],
          activeSessionId: newId,
          featureMode:
            state.featureMode === 'character-chat' ? 'ask' : state.featureMode,
          error: null,
        }));
        return newId;
      },

      selectSession: (sessionId) => {
        const state = get();
        const target = state.sessions.find((s) => s.id === sessionId);
        if (!target) return;
        if (target.threadType === 'character' && target.characterId) {
          set({
            activeSessionId: sessionId,
            featureMode: 'character-chat',
            selectedCharacterId: target.characterId,
            error: null,
          });
        } else {
          set({
            activeSessionId: sessionId,
            featureMode:
              state.featureMode === 'character-chat'
                ? 'ask'
                : state.featureMode,
            error: null,
          });
        }
      },

      renameSession: (sessionId, newTitle) => {
        const trimmed = newTitle.trim();
        if (!trimmed) return;
        set((state) => ({
          sessions: state.sessions.map((s) =>
            s.id === sessionId
              ? { ...s, title: trimmed.slice(0, 60), updatedAt: new Date().toISOString() }
              : s
          ),
        }));
      },

      deleteSession: (sessionId) => {
        set((state) => {
          const remaining = state.sessions.filter((s) => s.id !== sessionId);
          if (remaining.length === 0) {
            const fallback = createInitialSession();
            return {
              sessions: [fallback],
              activeSessionId: fallback.id,
            };
          }
          const nextActiveId =
            state.activeSessionId === sessionId
              ? remaining[0].id
              : state.activeSessionId;
          return {
            sessions: remaining,
            activeSessionId: nextActiveId,
          };
        });
      },

      clearActiveSessionMessages: () => {
        set((state) => ({
          sessions: state.sessions.map((s) =>
            s.id === state.activeSessionId
              ? { ...s, messages: [], updatedAt: new Date().toISOString() }
              : s
          ),
          error: null,
        }));
      },

      sendMessage: async (userText, overrideFeatureMode) => {
        const trimmed = userText.trim();
        const state = get();
        const modeToUse = overrideFeatureMode ?? state.featureMode;

        if (!trimmed && modeToUse !== 'explain-passage') return;

        const storyState = useStoryStore.getState();
        const currentSession =
          state.sessions.find((s) => s.id === state.activeSessionId) ??
          state.sessions[0];

        const userMsgId = `msg-user-${Date.now()}`;
        const displayPrompt =
          trimmed ||
          `Explain this passage from Chapter ${
            state.selectedPassage?.chapterNumber ??
            storyState.currentChapterNumber
          } ("${state.selectedPassage?.sectionHeading ?? 'Selected Scene'}")`;

        const userMessageObj: CompanionMessage = {
          id: userMsgId,
          role: 'user',
          content: displayPrompt,
          createdAt: new Date().toISOString(),
          featureMode: modeToUse,
          passageSnapshot:
            modeToUse === 'explain-passage' ? state.selectedPassage : null,
        };

        const priorTurns = currentSession.messages
          .filter((m) => !m.isError)
          .slice(-10)
          .map((m) => ({
            role: m.role,
            content: m.content,
          }));

        // Auto-title untitled general session on first message
        const shouldAutoTitle =
          currentSession.threadType === 'general' &&
          currentSession.messages.length === 0 &&
          (currentSession.title === 'General Literary Inquiry' ||
            currentSession.title === 'New Literary Inquiry');

        const updatedTitle = shouldAutoTitle
          ? displayPrompt.slice(0, 44) + (displayPrompt.length > 44 ? '...' : '')
          : currentSession.title;

        set((prev) => ({
          isLoading: true,
          error: null,
          featureMode: modeToUse,
          sessions: prev.sessions.map((s) =>
            s.id === currentSession.id
              ? {
                  ...s,
                  title: updatedTitle,
                  updatedAt: new Date().toISOString(),
                  messages: [...s.messages, userMessageObj],
                }
              : s
          ),
        }));

        try {
          const response = await postCompanionChat({
            bookId: 'animal-farm',
            readingMode: state.readingMode,
            featureMode: modeToUse,
            currentChapterId: storyState.currentChapterId,
            currentChapterNumber: storyState.currentChapterNumber,
            selectedPassage: state.selectedPassage,
            selectedCharacterId:
              modeToUse === 'character-chat' ||
              modeToUse === 'character-explorer'
                ? state.selectedCharacterId
                : null,
            comparisonCharacterIds:
              modeToUse === 'comparison' ? state.comparisonPair : undefined,
            userMessage: displayPrompt,
            conversationHistory: priorTurns,
          });

          const assistantMessage: CompanionMessage = {
            id: `msg-assistant-${Date.now()}`,
            role: 'assistant',
            content: response.answer,
            createdAt: new Date().toISOString(),
            featureMode: response.featureMode,
            responseSource: response.responseSource,
            modelName: response.modelName,
            characterPersona: response.characterPersona,
            comparisonMatrix: response.comparisonMatrix,
            citations: response.citations,
            suggestedActions: response.suggestedActions,
            followUpQuestions: response.followUpQuestions,
            spoilerBoundary: response.spoilerBoundary,
          };

          set((prev) => ({
            isLoading: false,
            providerStatus: {
              provider: response.responseSource,
              modelName: response.modelName,
              liveLlmConfigured:
                response.responseSource !== 'deterministic-fallback',
            },
            sessions: prev.sessions.map((s) =>
              s.id === currentSession.id
                ? {
                    ...s,
                    updatedAt: new Date().toISOString(),
                    messages: [...s.messages, assistantMessage],
                  }
                : s
            ),
          }));
        } catch (err) {
          const errMsg =
            err instanceof Error
              ? err.message
              : 'Unable to reach The Reading Companion server.';
          set({
            isLoading: false,
            error: errMsg,
          });
        }
      },

      explainPassageInCompanion: async (passage) => {
        set({
          isOpen: true,
          featureMode: 'explain-passage',
          selectedPassage: passage,
          error: null,
        });
        await get().sendMessage(
          `Please explain this selected passage from Chapter ${passage.chapterNumber} ("${passage.sectionHeading}"): "${passage.text.slice(0, 220)}${passage.text.length > 220 ? '...' : ''}"`,
          'explain-passage'
        );
      },

      regenerateLastResponse: async () => {
        const state = get();
        if (state.isLoading) return;
        const currentSession = state.sessions.find(
          (s) => s.id === state.activeSessionId
        );
        if (!currentSession || currentSession.messages.length === 0) return;

        // Find the last user message
        const messages = [...currentSession.messages];
        let lastUserIdx = -1;
        for (let i = messages.length - 1; i >= 0; i--) {
          if (messages[i].role === 'user') {
            lastUserIdx = i;
            break;
          }
        }
        if (lastUserIdx === -1) return;

        const lastUserMessage = messages[lastUserIdx];
        const trimmedMessages = messages.slice(0, lastUserIdx);

        set((prev) => ({
          sessions: prev.sessions.map((s) =>
            s.id === currentSession.id
              ? { ...s, messages: trimmedMessages }
              : s
          ),
        }));

        await get().sendMessage(
          lastUserMessage.content,
          lastUserMessage.featureMode
        );
      },

      setQuizDifficulty: (difficulty) => set({ quizDifficulty: difficulty }),

      generateQuiz: async () => {
        const state = get();
        const storyState = useStoryStore.getState();

        set({
          isQuizLoading: true,
          quizSubmitted: false,
          quizUserAnswers: {},
          error: null,
        });

        try {
          const res = await postCompanionQuiz({
            bookId: 'animal-farm',
            readingMode: state.readingMode,
            currentChapterNumber: storyState.currentChapterNumber,
            difficulty: state.quizDifficulty,
            questionCount: 6,
          });

          set({
            isQuizLoading: false,
            quizQuestions: res.questions,
            providerStatus: {
              provider: res.responseSource,
              modelName: res.modelName,
              liveLlmConfigured:
                res.responseSource !== 'deterministic-fallback',
            },
          });
        } catch (err) {
          const errMsg =
            err instanceof Error ? err.message : 'Failed to generate quiz.';
          set({
            isQuizLoading: false,
            error: errMsg,
          });
        }
      },

      selectQuizOption: (questionId, optionIndex) => {
        if (get().quizSubmitted) return;
        set((state) => ({
          quizUserAnswers: {
            ...state.quizUserAnswers,
            [questionId]: optionIndex,
          },
        }));
      },

      submitQuizAnswers: () => set({ quizSubmitted: true }),

      resetQuizState: () =>
        set({
          quizQuestions: [],
          quizUserAnswers: {},
          quizSubmitted: false,
        }),
    }),
    {
      name: 'animal-farm-reading-companion-storage',
      partialize: (state) => ({
        readingMode: state.readingMode,
        selectedCharacterId: state.selectedCharacterId,
        comparisonPair: state.comparisonPair,
        sessions: state.sessions,
        activeSessionId: state.activeSessionId,
        quizDifficulty: state.quizDifficulty,
      }),
    }
  )
);
