import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  StoryState,
  QualityPreset,
  FarmLocationId,
  CharacterAnimState,
  CinematicEventId,
} from '@/types/story';
import { CHAPTERS } from '@/data/chapters';
import { FARM_STATES_BY_CHAPTER } from '@/data/farmStates';
import { CINEMATIC_EVENTS } from '@/data/cinematicEvents';
import { ambientAudio } from '@/utils/ambientAudio';

export const useStoryStore = create<StoryState>()(
  persist(
    (set) => ({
      currentChapterNumber: 1,
      currentChapterId: CHAPTERS[0].id,
      currentFarmState: 'hope',
      selectedLocationId: null,
      hoveredLocationId: null,
      selectedCharacterId: null,
      hoveredCharacterId: null,
      activeCharacterAnim: 'action',
      characterChapterFilter: null,
      activeCinematicId: null,
      completedChapters: [],
      bookmarkedChapters: [],
      bookmarkedSections: [],
      chapterQuizAnswers: {},
      isReadingMode: false,
      paperTheme: 'dark',
      isAudioMuted: true,
      isReducedMotion: false,
      qualityPreset: 'high',
      hasSeenLoadingScreen: false,

      setChapterByNumber: (chapterNumber: number) => {
        const clamped = Math.max(1, Math.min(10, chapterNumber));
        const chapter = CHAPTERS.find((c) => c.number === clamped) ?? CHAPTERS[0];
        const farmState = FARM_STATES_BY_CHAPTER[clamped] ?? 'hope';
        set({
          currentChapterNumber: clamped,
          currentChapterId: chapter.id,
          currentFarmState: farmState,
        });
      },

      setCurrentChapter: (chapterId: string) => {
        const chapter = CHAPTERS.find((c) => c.id === chapterId) ?? CHAPTERS[0];
        const farmState = FARM_STATES_BY_CHAPTER[chapter.number] ?? 'hope';
        set({
          currentChapterId: chapter.id,
          currentChapterNumber: chapter.number,
          currentFarmState: farmState,
        });
      },

      selectLocation: (locationId: FarmLocationId | null) =>
        set((state) => ({
          selectedLocationId: locationId,
          selectedCharacterId: locationId ? null : state.selectedCharacterId,
          activeCinematicId: locationId ? null : state.activeCinematicId,
        })),

      setHoveredLocation: (locationId: FarmLocationId | null) =>
        set({ hoveredLocationId: locationId }),

      selectCharacter: (characterId: string | null) =>
        set((state) => ({
          selectedCharacterId: characterId,
          selectedLocationId: characterId ? null : state.selectedLocationId,
          activeCinematicId: characterId ? null : state.activeCinematicId,
          activeCharacterAnim: characterId ? 'action' : state.activeCharacterAnim,
        })),

      setHoveredCharacter: (characterId: string | null) =>
        set({ hoveredCharacterId: characterId }),

      setActiveCharacterAnim: (anim: CharacterAnimState) =>
        set({ activeCharacterAnim: anim }),

      setCharacterChapterFilter: (chapter: number | null) =>
        set({ characterChapterFilter: chapter }),

      startCinematic: (cinematicId: CinematicEventId) => {
        const event = CINEMATIC_EVENTS.find((e) => e.id === cinematicId);
        if (!event) return;
        const chapter =
          CHAPTERS.find((c) => c.number === event.chapterNumber) ?? CHAPTERS[0];
        set({
          activeCinematicId: cinematicId,
          selectedLocationId: null,
          selectedCharacterId: null,
          currentChapterNumber: event.chapterNumber,
          currentChapterId: chapter.id,
          currentFarmState: event.farmState,
        });
      },

      stopCinematic: () => set({ activeCinematicId: null }),

      toggleChapterComplete: (chapterNumber: number) =>
        set((state) => {
          const exists = state.completedChapters.includes(chapterNumber);
          return {
            completedChapters: exists
              ? state.completedChapters.filter((n) => n !== chapterNumber)
              : [...state.completedChapters, chapterNumber],
          };
        }),

      toggleBookmark: (chapterNumber: number) =>
        set((state) => {
          const exists = state.bookmarkedChapters.includes(chapterNumber);
          return {
            bookmarkedChapters: exists
              ? state.bookmarkedChapters.filter((n) => n !== chapterNumber)
              : [...state.bookmarkedChapters, chapterNumber],
          };
        }),

      toggleSectionBookmark: (sectionKey: string) =>
        set((state) => {
          const exists = state.bookmarkedSections.includes(sectionKey);
          return {
            bookmarkedSections: exists
              ? state.bookmarkedSections.filter((s) => s !== sectionKey)
              : [...state.bookmarkedSections, sectionKey],
          };
        }),

      recordChapterQuizAnswer: (chapterNumber: number, optionIndex: number) =>
        set((state) => ({
          chapterQuizAnswers: {
            ...state.chapterQuizAnswers,
            [chapterNumber]: optionIndex,
          },
        })),

      toggleReadingMode: () =>
        set((state) => ({ isReadingMode: !state.isReadingMode })),

      setPaperTheme: (theme: 'dark' | 'parchment') =>
        set({ paperTheme: theme }),

      toggleAudioMute: () =>
        set((state) => {
          const nextMuted = !state.isAudioMuted;
          if (nextMuted) {
            ambientAudio.stop();
          } else {
            ambientAudio.start();
          }
          return { isAudioMuted: nextMuted };
        }),

      toggleReducedMotion: () =>
        set((state) => ({ isReducedMotion: !state.isReducedMotion })),

      setQualityPreset: (preset: QualityPreset) =>
        set({ qualityPreset: preset }),

      markLoadingComplete: () =>
        set({ hasSeenLoadingScreen: true }),
    }),
    {
      name: 'animal-farm-story-storage',
      partialize: (state) => ({
        currentChapterNumber: state.currentChapterNumber,
        currentChapterId: state.currentChapterId,
        currentFarmState: state.currentFarmState,
        completedChapters: state.completedChapters,
        bookmarkedChapters: state.bookmarkedChapters,
        bookmarkedSections: state.bookmarkedSections,
        chapterQuizAnswers: state.chapterQuizAnswers,
        isReadingMode: state.isReadingMode,
        paperTheme: state.paperTheme,
        isReducedMotion: state.isReducedMotion,
        qualityPreset: state.qualityPreset,
      }),
    }
  )
);
