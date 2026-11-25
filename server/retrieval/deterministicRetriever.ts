import { CHAPTERS } from '../../src/data/chapters';
import { CHARACTERS_DATA } from '../../src/data/charactersData';
import {
  COMMANDMENTS_WALL_DATA,
  PROPAGANDA_CASES,
  WINDMILL_SIMULATOR_STAGES,
  CommandmentEvolutionItem,
} from '../../src/data/literaryExperiencesData';
import {
  BookTextChunk,
  IBookRetriever,
  RetrievalRequest,
  RetrievedContextBundle,
  RetrievedPassageChunk,
  SpoilerFilteredCharacter,
} from './types';
import { SpoilerBoundaryStatus } from '../../src/types/companion';

/**
 * Chapter-gated future topic rules for Server-Side Spoiler Enforcement.
 * If the user's maxAllowedChapter is strictly less than `minChapterRequired`
 * and their query matches `pattern`, the server flags `blockedFutureTopic = true`.
 */
const FUTURE_SPOILER_RULES: Array<{
  minChapterRequired: number;
  pattern: RegExp;
  topicLabel: string;
}> = [
  {
    minChapterRequired: 2,
    pattern: /\b(rebellion|expel\s+jones|drive\s+out\s+jones|seven\s+commandments\s+paint)/i,
    topicLabel: 'developments that occur in Chapter 2',
  },
  {
    minChapterRequired: 4,
    pattern: /\b(battle\s+of\s+the\s+cowshed|cowshed\s+ambush)/i,
    topicLabel: 'developments that occur in Chapter 4',
  },
  {
    minChapterRequired: 5,
    pattern: /\b(expel\s+snowball|snowball.{0,20}expel|snowball.{0,20}chase|windmill\s+plan|nine\s+dogs\s+chase)/i,
    topicLabel: 'developments that occur in Chapter 5',
  },
  {
    minChapterRequired: 6,
    pattern: /\b(sleep\s+in\s+beds|with\s+sheets|windmill\s+collapse|november\s+gale|whymper)/i,
    topicLabel: 'developments that occur in Chapter 6',
  },
  {
    minChapterRequired: 7,
    pattern: /\b(hens?\s+rebel|egg\s+rebellion|executions?|great\s+purge|without\s+cause|outlaw\s+beasts\s+of\s+england)/i,
    topicLabel: 'developments that occur in Chapter 7',
  },
  {
    minChapterRequired: 8,
    pattern: /\b(dynamite|blasting\s+powder|battle\s+of\s+the\s+windmill|frederick.{0,20}blow|to\s+excess|forged\s+banknotes)/i,
    topicLabel: 'developments that occur in Chapter 8',
  },
  {
    minChapterRequired: 9,
    pattern: /\b(what\s+happens?\s+to\s+boxer|boxer'?s\s+fate|boxer.{0,25}(die|death|end|betray|knacker|slaughter|van|glue|hospital)|knacker|horse\s+slaughterer|alfred\s+simmonds|spontaneous\s+demonstration)/i,
    topicLabel: 'Boxer’s storyline in a later chapter of the novel',
  },
  {
    minChapterRequired: 10,
    pattern: /\b(at\s+the\s+end|ending|final\s+scene|final\s+chapter|chapter\s+10|walk.{0,15}two\s+legs|two\s+legs\s+better|more\s+equal\s+than\s+others|pig\s+to\s+man|ace\s+of\s+spades|behav(e|ing)\s+like\s+humans)/i,
    topicLabel: 'the ending of the novel in Chapter 10',
  },
];

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'that', 'this', 'with', 'from', 'what', 'why', 'how',
  'who', 'where', 'when', 'did', 'does', 'was', 'were', 'are', 'is', 'in',
  'on', 'at', 'to', 'of', 'about', 'tell', 'me', 'explain', 'mean', 'chapter',
  'animal', 'farm', 'animals', 'book', 'novel', 'story',
]);

export class DeterministicBookRetriever implements IBookRetriever {
  private chunks: BookTextChunk[] = [];

  constructor() {
    this.ingestBookCorpus();
  }

  /**
   * Book Processing Pipeline (Section 6A):
   * Extracts all 10 chapters and 42 sections into paragraph-level chunks
   * with preserved book_id, chapter_number, section_id, and paragraph_number.
   */
  private ingestBookCorpus(): void {
    const ingested: BookTextChunk[] = [];

    for (const chapter of CHAPTERS) {
      for (const section of chapter.sections) {
        section.paragraphs.forEach((paraText, idx) => {
          ingested.push({
            chunk_id: `animal-farm-ch${chapter.number}-${section.id}-p${idx + 1}`,
            book_id: 'animal-farm',
            chapter_number: chapter.number,
            chapter_title: chapter.title,
            section_id: section.id,
            section_heading: section.heading,
            paragraph_number: idx + 1,
            text: paraText,
            epigraph: idx === 0 ? section.epigraph : undefined,
          });
        });
      }
    }

    this.chunks = ingested;
  }

  public getAllChunksForRange(
    bookId: string,
    minChapter: number,
    maxChapter: number
  ): BookTextChunk[] {
    return this.chunks.filter(
      (c) =>
        c.book_id === bookId &&
        c.chapter_number >= minChapter &&
        c.chapter_number <= maxChapter
    );
  }

  /**
   * Validates client-supplied chapter identifiers against CHAPTERS
   * and derives the authoritative server-side spoiler boundary.
   */
  public computeSpoilerBoundary(
    readingMode: RetrievalRequest['readingMode'],
    rawChapterNumber?: number,
    rawChapterId?: string,
    queryText = ''
  ): SpoilerBoundaryStatus {
    // 1. Validate chapter against CHAPTERS dataset
    let validatedChapter = CHAPTERS[0];

    if (rawChapterId) {
      const byId = CHAPTERS.find(
        (c) => c.id === rawChapterId || `chapter-${c.number}` === rawChapterId
      );
      if (byId) validatedChapter = byId;
    } else if (
      typeof rawChapterNumber === 'number' &&
      Number.isFinite(rawChapterNumber)
    ) {
      const clamped = Math.max(1, Math.min(10, Math.round(rawChapterNumber)));
      const byNum = CHAPTERS.find((c) => c.number === clamped);
      if (byNum) validatedChapter = byNum;
    }

    const currentNum = validatedChapter.number;
    let minAllowedChapter = 1;
    let maxAllowedChapter = 10;

    if (readingMode === 'spoiler-free') {
      minAllowedChapter = 1;
      maxAllowedChapter = currentNum;
    } else if (readingMode === 'current-chapter') {
      minAllowedChapter = currentNum;
      maxAllowedChapter = currentNum;
    } else {
      minAllowedChapter = 1;
      maxAllowedChapter = 10;
    }

    // 2. Detect explicit future-chapter questions when in spoiler-restricted modes
    let blockedFutureTopic = false;
    let blockedReason: string | undefined;

    if (maxAllowedChapter < 10 && queryText.trim().length > 0) {
      // Check explicit "Chapter N" mention where N > maxAllowedChapter
      const explicitChMatch = queryText.match(/\bchapter\s+(\d{1,2})\b/i);
      if (explicitChMatch) {
        const mentionedCh = parseInt(explicitChMatch[1], 10);
        if (mentionedCh > maxAllowedChapter && mentionedCh <= 10) {
          blockedFutureTopic = true;
          blockedReason = `Your question asks about Chapter ${mentionedCh}, which is beyond your current reading scope (up to Chapter ${maxAllowedChapter} in ${
            readingMode === 'current-chapter'
              ? 'Current Chapter Mode'
              : 'Spoiler-Free Mode'
          }).`;
        }
      }

      // Check chapter-gated plot event patterns
      if (!blockedFutureTopic) {
        for (const rule of FUTURE_SPOILER_RULES) {
          if (
            rule.minChapterRequired > maxAllowedChapter &&
            rule.pattern.test(queryText)
          ) {
            blockedFutureTopic = true;
            blockedReason = `Your question touches on "${rule.topicLabel}", which occurs later in the novel (beyond Chapter ${maxAllowedChapter}). In ${
              readingMode === 'current-chapter'
                ? 'Current Chapter Mode'
                : 'Spoiler-Free Mode'
            }, future plot developments and character fates are protected.`;
            break;
          }
        }
      }
    }

    return {
      readingMode,
      validatedCurrentChapter: currentNum,
      minAllowedChapter,
      maxAllowedChapter,
      blockedFutureTopic,
      blockedReason,
    };
  }

  /**
   * Resolves conversational pronouns ("he", "she", "they", "it", "that")
   * using recent conversation history, selected character, and current chapter.
   */
  private resolveQueryWithContext(request: RetrievalRequest, currentChapterNum: number): string {
    const raw = request.queryText.trim();
    const hasPronoun = /\b(he|him|his|she|her|they|them|it|that|this)\b/i.test(raw);
    if (!hasPronoun && raw.length > 24) {
      return raw;
    }

    const contextHints: string[] = [];

    if (request.selectedCharacterId) {
      const char = CHARACTERS_DATA.find((c) => c.id === request.selectedCharacterId);
      if (char) contextHints.push(char.name);
    }

    if (request.conversationHistory && request.conversationHistory.length > 0) {
      const recentText = request.conversationHistory
        .slice(-2)
        .map((m) => m.content)
        .join(' ');
      for (const char of CHARACTERS_DATA) {
        if (new RegExp(`\\b${char.name}\\b`, 'i').test(recentText)) {
          contextHints.push(char.name);
        }
      }
    }

    const chapterObj = CHAPTERS.find((c) => c.number === currentChapterNum);
    if (chapterObj && contextHints.length === 0) {
      contextHints.push(chapterObj.title, ...chapterObj.characters.slice(0, 3));
    }

    if (contextHints.length === 0) return raw;
    return `${raw} [Context: ${Array.from(new Set(contextHints)).join(', ')}]`;
  }

  /**
   * Filters character event lists so no event from a chapter > maxAllowedChapter
   * is ever exposed in Spoiler-Free or Current-Chapter mode.
   */
  private filterCharactersByBoundary(
    maxAllowedChapter: number,
    queryTokens: string[],
    selectedCharacterId?: string | null,
    comparisonIds?: [string, string],
    currentChapterNumber = 1
  ): SpoilerFilteredCharacter[] {
    const permittedChars = CHARACTERS_DATA.filter((char) => {
      const firstAppearance = Math.min(...char.chaptersAppearing);
      return firstAppearance <= maxAllowedChapter;
    });

    const scored = permittedChars.map((char) => {
      let score = 0;
      const nameLower = char.name.toLowerCase();
      if (selectedCharacterId === char.id) score += 50;
      if (comparisonIds && comparisonIds.includes(char.id)) score += 50;
      if (char.chaptersAppearing.includes(currentChapterNumber)) score += 5;

      for (const tok of queryTokens) {
        if (nameLower.includes(tok) || char.id.includes(tok)) score += 25;
        if (char.species.toLowerCase().includes(tok)) score += 10;
        if (char.roleInNovel.toLowerCase().includes(tok)) score += 4;
        if (char.symbolism.toLowerCase().includes(tok)) score += 4;
      }

      // Filter importantEvents by checking "(Ch. X)" or "Chapter X" tags
      const permittedEvents = char.importantEvents.filter((ev) => {
        const chMatches = Array.from(ev.matchAll(/Ch(?:apter|\.)\s*(\d{1,2})/gi));
        if (chMatches.length === 0) return true;
        return chMatches.every((m) => parseInt(m[1], 10) <= maxAllowedChapter);
      });

      const safeRoleInNovel =
        maxAllowedChapter < 9
          ? char.roleInNovel
              .replace(/,?\s*and whose betrayal in Chapter 9.*$/i, '.')
              .replace(/knacker|slaughterer/gi, 'later hardship')
          : char.roleInNovel;

      const safeRelationships = char.relationships.map((rel) => ({
        ...rel,
        relation:
          maxAllowedChapter < 9 && /betrayed/i.test(rel.relation)
            ? 'Trusted Leader'
            : rel.relation,
        description:
          maxAllowedChapter < 9
            ? rel.description
                .replace(/knacker’s van|slaughterer’s van/gi, 'later trials')
                .replace(/until the very moment.*$/i, 'with steadfast loyalty.')
            : rel.description,
      }));

      const filteredChar: SpoilerFilteredCharacter = {
        id: char.id,
        name: char.name,
        title: char.title,
        category: char.category,
        species: char.species,
        faction: char.faction,
        signatureQuote: char.signatureQuote,
        introduction: char.introduction,
        personality: char.personality,
        roleInNovel: safeRoleInNovel,
        permittedEvents,
        relationships: safeRelationships,
        characterDevelopment:
          maxAllowedChapter < 10
            ? `Up through Chapter ${maxAllowedChapter}: ${permittedEvents.join(' ')}`
            : char.characterDevelopment,
        symbolism: char.symbolism,
        chaptersAppearingUpToBoundary: char.chaptersAppearing.filter(
          (n) => n <= maxAllowedChapter
        ),
      };

      return { filteredChar, score };
    });

    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((item) => item.filteredChar);
  }

  /**
   * Filters the Seven Commandments evolution items by maxAllowedChapter.
   */
  private filterCommandmentsByBoundary(
    maxAllowedChapter: number
  ): CommandmentEvolutionItem[] {
    if (maxAllowedChapter < 2) return [];
    return COMMANDMENTS_WALL_DATA.map((cmd) => {
      if (cmd.chapterAltered <= maxAllowedChapter) {
        return cmd;
      }
      return {
        ...cmd,
        alteredText: `[Unaltered on the Barn wall as of Chapter ${maxAllowedChapter}]`,
        animalReaction: `Up to Chapter ${maxAllowedChapter}, this Commandment remains in its original Chapter 2 form on the tarred wall.`,
      };
    });
  }

  public async retrieve(request: RetrievalRequest): Promise<RetrievedContextBundle> {
    const spoilerBoundary = this.computeSpoilerBoundary(
      request.readingMode,
      request.rawCurrentChapterNumber,
      request.rawCurrentChapterId,
      request.queryText
    );

    const {
      validatedCurrentChapter,
      minAllowedChapter,
      maxAllowedChapter,
      blockedFutureTopic,
    } = spoilerBoundary;

    const resolvedQuery = this.resolveQueryWithContext(
      request,
      validatedCurrentChapter
    );

    const activeChapterObj =
      CHAPTERS.find((c) => c.number === validatedCurrentChapter) ?? CHAPTERS[0];

    const permittedChapters = CHAPTERS.filter(
      (c) => c.number >= minAllowedChapter && c.number <= maxAllowedChapter
    );

    // Tokenize query + selected passage
    const combinedSearchText = [
      resolvedQuery,
      request.selectedPassage?.text ?? '',
    ]
      .join(' ')
      .toLowerCase();

    const queryTokens = combinedSearchText
      .replace(/[^a-z0-9\s-]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));

    // Filter chunks strictly to [minAllowedChapter, maxAllowedChapter]
    const candidateChunks = this.getAllChunksForRange(
      'animal-farm',
      minAllowedChapter,
      maxAllowedChapter
    );

    const scoredChunks: RetrievedPassageChunk[] = candidateChunks.map((chunk) => {
      let score = 0;
      const textLower = chunk.text.toLowerCase();
      const headingLower = chunk.section_heading.toLowerCase();

      // Boost active chapter & section
      if (chunk.chapter_number === validatedCurrentChapter) {
        score += 6;
      }
      if (request.activeSectionId && chunk.section_id === request.activeSectionId) {
        score += 18;
      }
      if (
        request.selectedPassage &&
        chunk.section_id === request.selectedPassage.sectionId
      ) {
        score += 25;
        if (
          request.selectedPassage.paragraphIndex !== undefined &&
          chunk.paragraph_number === request.selectedPassage.paragraphIndex + 1
        ) {
          score += 45;
        }
      }

      // Lexical overlap scoring
      for (const token of queryTokens) {
        if (headingLower.includes(token)) {
          score += 12;
        }
        if (textLower.includes(token)) {
          score += 8;
        }
      }

      return {
        ...chunk,
        relevanceScore: score,
      };
    });

    const topChunks = blockedFutureTopic
      ? scoredChunks
          .filter((c) => c.chapter_number === validatedCurrentChapter)
          .slice(0, 3)
      : scoredChunks
          .sort((a, b) => b.relevanceScore - a.relevanceScore)
          .slice(0, 6);

    const relevantCharacters = this.filterCharactersByBoundary(
      maxAllowedChapter,
      queryTokens,
      request.selectedCharacterId,
      request.comparisonCharacterIds,
      validatedCurrentChapter
    );

    const relevantCommandments = this.filterCommandmentsByBoundary(
      maxAllowedChapter
    );

    const relevantPropaganda = PROPAGANDA_CASES.filter(
      (p) => p.chapter >= minAllowedChapter && p.chapter <= maxAllowedChapter
    );

    const relevantWindmillStages = WINDMILL_SIMULATOR_STAGES.filter(
      (w) =>
        w.chapterNumber >= minAllowedChapter &&
        w.chapterNumber <= maxAllowedChapter
    );

    return {
      bookId: 'animal-farm',
      bookTitle: 'Animal Farm',
      bookAuthor: 'George Orwell',
      resolvedQuery,
      spoilerBoundary,
      activeChapterMeta: {
        number: activeChapterObj.number,
        id: activeChapterObj.id,
        title: activeChapterObj.title,
        subtitle: activeChapterObj.subtitle,
        farmState: activeChapterObj.farmState,
        contextualIntro: activeChapterObj.contextualIntro,
        synopsis: activeChapterObj.synopsis,
        keyEvents: activeChapterObj.keyEvents,
        themes: activeChapterObj.themes,
        symbolismAnalysis: activeChapterObj.symbolismAnalysis,
        equalityIndex: activeChapterObj.equalityIndex,
      },
      permittedChaptersSummary: permittedChapters.map((c) => ({
        number: c.number,
        title: c.title,
        subtitle: c.subtitle,
        synopsis: c.synopsis,
        keyEvents: c.keyEvents,
        themes: c.themes,
      })),
      topChunks,
      relevantCharacters,
      relevantCommandments,
      relevantPropaganda,
      relevantWindmillStages,
    };
  }
}

export const bookRetriever = new DeterministicBookRetriever();
