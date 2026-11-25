import {
  ReadingScopeMode,
  CompanionFeatureMode,
  SelectedPassageContext,
  SpoilerBoundaryStatus,
} from '../../src/types/companion';
import {
  CommandmentEvolutionItem,
  PropagandaComparisonCase,
  WindmillSimulationStage,
} from '../../src/data/literaryExperiencesData';

export interface BookTextChunk {
  chunk_id: string;
  book_id: string;
  chapter_number: number;
  chapter_title: string;
  section_id: string;
  section_heading: string;
  paragraph_number: number;
  text: string;
  epigraph?: string;
  embedding?: number[]; // Reserved for future hybrid semantic/vector search
}

export interface SpoilerFilteredCharacter {
  id: string;
  name: string;
  title: string;
  category: 'main' | 'supporting';
  species: string;
  faction: string;
  signatureQuote: string;
  introduction: string;
  personality: string[];
  roleInNovel: string;
  permittedEvents: string[];
  relationships: Array<{
    targetId: string;
    targetName: string;
    relation: string;
    description: string;
  }>;
  characterDevelopment: string;
  symbolism: string;
  chaptersAppearingUpToBoundary: number[];
}

export interface RetrievalRequest {
  bookId: string;
  queryText: string;
  readingMode: ReadingScopeMode;
  featureMode: CompanionFeatureMode;
  rawCurrentChapterNumber?: number;
  rawCurrentChapterId?: string;
  activeSectionId?: string;
  selectedPassage?: SelectedPassageContext | null;
  selectedCharacterId?: string | null;
  comparisonCharacterIds?: [string, string];
  conversationHistory?: Array<{ role: 'user' | 'assistant'; content: string }>;
}

export interface RetrievedPassageChunk extends BookTextChunk {
  relevanceScore: number;
}

export interface RetrievedContextBundle {
  bookId: string;
  bookTitle: string;
  bookAuthor: string;
  resolvedQuery: string;
  spoilerBoundary: SpoilerBoundaryStatus;
  activeChapterMeta: {
    number: number;
    id: string;
    title: string;
    subtitle: string;
    farmState: string;
    contextualIntro: string;
    synopsis: string;
    keyEvents: string[];
    themes: string[];
    symbolismAnalysis: string;
    equalityIndex: number;
  };
  permittedChaptersSummary: Array<{
    number: number;
    title: string;
    subtitle: string;
    synopsis: string;
    keyEvents: string[];
    themes: string[];
  }>;
  topChunks: RetrievedPassageChunk[];
  relevantCharacters: SpoilerFilteredCharacter[];
  relevantCommandments: CommandmentEvolutionItem[];
  relevantPropaganda: PropagandaComparisonCase[];
  relevantWindmillStages: WindmillSimulationStage[];
}

export interface IBookRetriever {
  retrieve(request: RetrievalRequest): Promise<RetrievedContextBundle>;
  getAllChunksForRange(
    bookId: string,
    minChapter: number,
    maxChapter: number
  ): BookTextChunk[];
}

