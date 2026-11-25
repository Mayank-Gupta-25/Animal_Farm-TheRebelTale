import { CHARACTERS_DATA } from '../../src/data/charactersData';
import { FARM_LOCATIONS } from '../../src/data/farmLocations';
import { CINEMATIC_EVENTS } from '../../src/data/cinematicEvents';
import { CHAPTERS } from '../../src/data/chapters';
import { ValidatedCompanionAction } from '../../src/types/companion';
import { FarmLocationId, CinematicEventId } from '../../src/types/story';
import { RetrievedContextBundle } from '../retrieval/types';

const VALID_CHARACTER_IDS = new Set(CHARACTERS_DATA.map((c) => c.id));
const VALID_LOCATION_IDS = new Set<FarmLocationId>(
  FARM_LOCATIONS.map((l) => l.id)
);
const VALID_CINEMATIC_MAP = new Map<CinematicEventId, number>(
  CINEMATIC_EVENTS.map((e) => [e.id, e.chapterNumber])
);

/**
 * Validates and sanitizes an array of candidate companion actions against
 * our strict allowlist and the server-enforced spoiler boundary.
 * Never allows arbitrary function names or code execution.
 */
export function validateCompanionActions(
  candidates: unknown[],
  maxAllowedChapter: number
): ValidatedCompanionAction[] {
  if (!Array.isArray(candidates)) return [];
  const validated: ValidatedCompanionAction[] = [];

  for (const raw of candidates) {
    if (!raw || typeof raw !== 'object') continue;
    const item = raw as Record<string, unknown>;
    const type = item.type;
    const label =
      typeof item.label === 'string' ? item.label.slice(0, 65).trim() : '';
    if (!label) continue;

    if (type === 'FOCUS_3D_CHARACTER') {
      const charId = String(item.characterId ?? '');
      if (!VALID_CHARACTER_IDS.has(charId)) continue;
      const charObj = CHARACTERS_DATA.find((c) => c.id === charId);
      if (
        charObj &&
        Math.min(...charObj.chaptersAppearing) <= maxAllowedChapter
      ) {
        validated.push({
          type: 'FOCUS_3D_CHARACTER',
          label,
          characterId: charId,
        });
      }
    } else if (type === 'FOCUS_3D_LOCATION') {
      const locId = String(item.locationId ?? '') as FarmLocationId;
      if (!VALID_LOCATION_IDS.has(locId)) continue;
      const chNum =
        typeof item.chapterNumber === 'number'
          ? Math.max(1, Math.min(maxAllowedChapter, Math.round(item.chapterNumber)))
          : undefined;
      validated.push({
        type: 'FOCUS_3D_LOCATION',
        label,
        locationId: locId,
        chapterNumber: chNum,
      });
    } else if (type === 'PLAY_3D_CINEMATIC') {
      const cinId = String(item.cinematicId ?? '') as CinematicEventId;
      const cinCh = VALID_CINEMATIC_MAP.get(cinId);
      if (cinCh !== undefined && cinCh <= maxAllowedChapter) {
        validated.push({
          type: 'PLAY_3D_CINEMATIC',
          label,
          cinematicId: cinId,
        });
      }
    } else if (type === 'NAVIGATE_CHAPTER_SECTION') {
      const chNum = Number(item.chapterNumber);
      if (
        !Number.isInteger(chNum) ||
        chNum < 1 ||
        chNum > maxAllowedChapter
      ) {
        continue;
      }
      const chObj = CHAPTERS.find((c) => c.number === chNum);
      if (!chObj) continue;
      const secId =
        typeof item.sectionId === 'string' &&
        chObj.sections.some((s) => s.id === item.sectionId)
          ? item.sectionId
          : undefined;
      validated.push({
        type: 'NAVIGATE_CHAPTER_SECTION',
        label,
        chapterNumber: chNum,
        sectionId: secId,
      });
    } else if (type === 'INSPECT_COMMANDMENTS') {
      const chNum = Number(item.chapterNumber);
      if (
        Number.isInteger(chNum) &&
        chNum >= 1 &&
        chNum <= maxAllowedChapter
      ) {
        validated.push({
          type: 'INSPECT_COMMANDMENTS',
          label,
          chapterNumber: chNum,
        });
      }
    }
  }

  return validated.slice(0, 4);
}

/**
 * Deterministically builds spoiler-safe 3D and reader actions based on the
 * retrieved context bundle.
 */
export function deriveContextualActions(
  bundle: RetrievedContextBundle
): ValidatedCompanionAction[] {
  const actions: ValidatedCompanionAction[] = [];
  const maxCh = bundle.spoilerBoundary.maxAllowedChapter;
  const activeCh = bundle.activeChapterMeta.number;

  // 1. Focus top relevant character in 3D Farm
  if (bundle.relevantCharacters.length > 0) {
    const topChar = bundle.relevantCharacters[0];
    actions.push({
      type: 'FOCUS_3D_CHARACTER',
      label: `Focus ${topChar.name} in 3D Farm`,
      characterId: topChar.id,
    });
  }

  // 2. If there is a cinematic event for the active chapter (and <= maxCh), offer it
  const matchingCinematic = CINEMATIC_EVENTS.find(
    (c) => c.chapterNumber === activeCh && c.chapterNumber <= maxCh
  );
  if (matchingCinematic) {
    actions.push({
      type: 'PLAY_3D_CINEMATIC',
      label: `Watch 3D Event: ${matchingCinematic.title}`,
      cinematicId: matchingCinematic.id,
    });
  }

  // 3. Offer relevant 3D location or Commandments Wall
  if (activeCh >= 2 && activeCh <= maxCh) {
    actions.push({
      type: 'INSPECT_COMMANDMENTS',
      label: `Inspect Ch. ${activeCh} Commandments Wall`,
      chapterNumber: activeCh,
    });
  } else {
    actions.push({
      type: 'FOCUS_3D_LOCATION',
      label: 'Inspect The Big Barn in 3D',
      locationId: 'barn',
      chapterNumber: activeCh,
    });
  }

  // 4. Jump to top cited chapter section
  if (bundle.topChunks.length > 0) {
    const chunk = bundle.topChunks[0];
    if (chunk.chapter_number <= maxCh) {
      actions.push({
        type: 'NAVIGATE_CHAPTER_SECTION',
        label: `Read Ch. ${chunk.chapter_number}: ${chunk.section_heading}`,
        chapterNumber: chunk.chapter_number,
        sectionId: chunk.section_id,
      });
    }
  }

  return validateCompanionActions(actions, maxCh);
}

