import { NavigateFunction } from 'react-router-dom';
import { ValidatedCompanionAction } from '@/types/companion';
import { useStoryStore } from '@/store/useStoryStore';
import { CHAPTERS } from '@/data/chapters';

const ALLOWED_ACTION_TYPES = new Set([
  'FOCUS_3D_CHARACTER',
  'FOCUS_3D_LOCATION',
  'PLAY_3D_CINEMATIC',
  'NAVIGATE_CHAPTER_SECTION',
  'INSPECT_COMMANDMENTS',
]);

/**
 * Executes a validated, allowlisted Companion action by invoking existing
 * application store methods and router navigation.
 * Never executes arbitrary strings or dynamic function names.
 */
export function dispatchCompanionAction(
  action: ValidatedCompanionAction,
  navigate: NavigateFunction,
  onAfterNavigate?: () => void
): void {
  if (!action || !ALLOWED_ACTION_TYPES.has(action.type)) {
    return;
  }

  const storyStore = useStoryStore.getState();

  switch (action.type) {
    case 'FOCUS_3D_CHARACTER': {
      storyStore.selectCharacter(action.characterId);
      navigate('/explore');
      onAfterNavigate?.();
      break;
    }

    case 'FOCUS_3D_LOCATION': {
      if (action.chapterNumber) {
        storyStore.setChapterByNumber(action.chapterNumber);
      }
      storyStore.selectLocation(action.locationId);
      navigate('/explore');
      onAfterNavigate?.();
      break;
    }

    case 'PLAY_3D_CINEMATIC': {
      storyStore.startCinematic(action.cinematicId);
      navigate('/explore');
      onAfterNavigate?.();
      break;
    }

    case 'INSPECT_COMMANDMENTS': {
      storyStore.setChapterByNumber(action.chapterNumber);
      storyStore.selectLocation('barn');
      navigate('/commandments');
      onAfterNavigate?.();
      break;
    }

    case 'NAVIGATE_CHAPTER_SECTION': {
      const targetChapter = CHAPTERS.find(
        (c) => c.number === action.chapterNumber
      );
      if (!targetChapter) return;
      storyStore.setCurrentChapter(targetChapter.id);
      navigate(`/story/${targetChapter.id}`);
      if (action.sectionId) {
        setTimeout(() => {
          document
            .getElementById(action.sectionId!)
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 220);
      }
      onAfterNavigate?.();
      break;
    }
  }
}