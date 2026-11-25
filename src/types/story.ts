export type QualityPreset = 'low' | 'medium' | 'high';

export type FarmStateKey =
  | 'hope'
  | 'rebellion'
  | 'productivity'
  | 'conflict'
  | 'authoritarianism'
  | 'exploitation'
  | 'fear'
  | 'destruction'
  | 'betrayal'
  | 'transformation';

export type FarmLocationId =
  | 'barn'
  | 'farmhouse'
  | 'windmill'
  | 'fields'
  | 'gathering'
  | 'gate';

export type CharacterSpeciesType =
  | 'boar'
  | 'horse'
  | 'donkey'
  | 'raven'
  | 'dog'
  | 'sheep'
  | 'cow'
  | 'human';

export type CharacterAnimState =
  | 'idle'
  | 'walk'
  | 'action'
  | 'secondary';

export type CinematicEventId =
  | 'old-major-speech'
  | 'the-rebellion'
  | 'snowball-expulsion'
  | 'windmill-destruction'
  | 'boxer-betrayal'
  | 'final-window-scene';

export interface CinematicStageBeat {
  progressStart: number;
  progressEnd: number;
  speaker: string;
  caption: string;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
}

export interface CinematicEventData {
  id: CinematicEventId;
  number: number;
  title: string;
  subtitle: string;
  chapterNumber: number;
  farmState: FarmStateKey;
  durationSeconds: number;
  locationId: FarmLocationId;
  summary: string;
  historicalParallel: string;
  focusCharacterIds: string[];
  beats: CinematicStageBeat[];
}

export interface CharacterAnimationClipInfo {
  id: CharacterAnimState;
  label: string;
  description: string;
}

export interface CharacterRelationshipEntry {
  targetId: string;
  targetName: string;
  relation: string;
  description: string;
}

export interface CharacterProfileData {
  id: string;
  name: string;
  title: string;
  category: 'main' | 'supporting';
  species: string;
  speciesType: CharacterSpeciesType;
  faction: 'vanguard' | 'labourers' | 'skeptics' | 'enforcers' | 'humans';
  colorPrimary: string;
  colorSecondary: string;
  colorAccent: string;
  scale: number;
  farmPosition: [number, number, number];
  defaultRotationY: number;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  signatureQuote: string;
  introduction: string;
  personality: string[];
  roleInNovel: string;
  importantEvents: string[];
  relationships: CharacterRelationshipEntry[];
  characterDevelopment: string;
  symbolism: string;
  chaptersAppearing: number[];
  animations: CharacterAnimationClipInfo[];
}

export interface FarmLocationData {
  id: FarmLocationId;
  name: string;
  subtitle: string;
  badge: string;
  position: [number, number, number];
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  summary: string;
  narrativeRole: string;
  keyEvents: string[];
  associatedChapters: number[];
  primaryRoute: string;
  primaryRouteLabel: string;
  secondaryRoute?: string;
  secondaryRouteLabel?: string;
}

export interface FarmEnvironmentPreset {
  chapter: number;
  state: FarmStateKey;
  label: string;
  season: string;
  skyTopColor: string;
  skyHorizonColor: string;
  fogColor: string;
  fogNear: number;
  fogFar: number;
  sunPosition: [number, number, number];
  sunColor: string;
  sunIntensity: number;
  ambientColor: string;
  ambientIntensity: number;
  groundColor: string;
  fieldColor: string;
  foliageColor: string;
  windmillSpeed: number;
  windmillCondition: 'blueprint' | 'building' | 'active' | 'ruined' | 'rebuilt';
  farmhouseLightColor: string;
  weather: 'clear' | 'breeze' | 'autumn' | 'storm' | 'snow' | 'bleak';
  atmosphereNote: string;
  gateSignText: 'MANOR FARM' | 'ANIMAL FARM';
  flagHasEmblem: boolean;
  commandmentsCount: number;
  equalityIndex: number;
  visualChanges: string[];
  politicalSummary: string;
}

export interface ChapterNarrativeSection {
  id: string;
  heading: string;
  epigraph?: string;
  paragraphs: string[];
}

export interface ChapterCheckpointQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ChapterMeta {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  farmState: FarmStateKey;
  readingTime: number;
  contextualIntro: string;
  synopsis: string;
  keyEvents: string[];
  characters: string[];
  characterIds: string[];
  themes: string[];
  symbolismAnalysis: string;
  equalityIndex: number;
  unlocked: boolean;
  sections: ChapterNarrativeSection[];
  checkpoint: ChapterCheckpointQuestion;
}

export interface CharacterPreview {
  id: string;
  name: string;
  species: string;
  role: string;
  allegoryNote: string;
  colorAccent: string;
  summary: string;
  traits: string[];
  keyChapters: number[];
}

export interface StoryState {
  currentChapterNumber: number;
  currentChapterId: string;
  currentFarmState: FarmStateKey;
  selectedLocationId: FarmLocationId | null;
  hoveredLocationId: FarmLocationId | null;
  selectedCharacterId: string | null;
  hoveredCharacterId: string | null;
  activeCharacterAnim: CharacterAnimState;
  characterChapterFilter: number | null;
  activeCinematicId: CinematicEventId | null;
  completedChapters: number[];
  bookmarkedChapters: number[];
  bookmarkedSections: string[];
  chapterQuizAnswers: Record<number, number>;
  isReadingMode: boolean;
  paperTheme: 'dark' | 'parchment';
  isAudioMuted: boolean;
  isReducedMotion: boolean;
  qualityPreset: QualityPreset;
  hasSeenLoadingScreen: boolean;

  setChapterByNumber: (chapterNumber: number) => void;
  setCurrentChapter: (chapterId: string) => void;
  selectLocation: (locationId: FarmLocationId | null) => void;
  setHoveredLocation: (locationId: FarmLocationId | null) => void;
  selectCharacter: (characterId: string | null) => void;
  setHoveredCharacter: (characterId: string | null) => void;
  setActiveCharacterAnim: (anim: CharacterAnimState) => void;
  setCharacterChapterFilter: (chapter: number | null) => void;
  startCinematic: (cinematicId: CinematicEventId) => void;
  stopCinematic: () => void;
  toggleChapterComplete: (chapterNumber: number) => void;
  toggleBookmark: (chapterNumber: number) => void;
  toggleSectionBookmark: (sectionKey: string) => void;
  recordChapterQuizAnswer: (chapterNumber: number, optionIndex: number) => void;
  toggleReadingMode: () => void;
  setPaperTheme: (theme: 'dark' | 'parchment') => void;
  toggleAudioMute: () => void;
  toggleReducedMotion: () => void;
  setQualityPreset: (preset: QualityPreset) => void;
  markLoadingComplete: () => void;
}
