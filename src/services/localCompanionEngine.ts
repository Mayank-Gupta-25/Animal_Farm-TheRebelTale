import { CHAPTERS } from '@/data/chapters';
import { CHARACTERS_DATA } from '@/data/charactersData';
import { CINEMATIC_EVENTS } from '@/data/cinematicEvents';
import {
  CompanionChatRequest,
  CompanionChatResponse,
  CompanionCitation,
  CompanionQuizRequest,
  CompanionQuizResponse,
  GeneratedQuizQuestion,
  ValidatedCompanionAction,
  SpoilerBoundaryStatus,
  CharacterComparisonMatrix,
} from '@/types/companion';

export interface LocalTextChunk {
  chunk_id: string;
  book_id: string;
  chapter_number: number;
  chapter_title: string;
  section_id: string;
  section_heading: string;
  paragraph_number: number;
  text: string;
  epigraph?: string;
}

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

function buildAllChunks(): LocalTextChunk[] {
  const chunks: LocalTextChunk[] = [];
  for (const chapter of CHAPTERS) {
    for (const section of chapter.sections) {
      section.paragraphs.forEach((paraText, idx) => {
        chunks.push({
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
  return chunks;
}

const ALL_CHUNKS = buildAllChunks();

function computeSpoilerBoundary(
  readingMode: CompanionChatRequest['readingMode'],
  rawChapterNumber?: number,
  rawChapterId?: string,
  queryText = ''
): SpoilerBoundaryStatus {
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

  let blockedFutureTopic = false;
  let blockedReason: string | undefined;

  if (maxAllowedChapter < 10 && queryText.trim().length > 0) {
    const explicitChMatch = queryText.match(/\bchapter\s+(\d{1,2})\b/i);
    if (explicitChMatch) {
      const mentionedCh = parseInt(explicitChMatch[1], 10);
      if (mentionedCh > maxAllowedChapter && mentionedCh <= 10) {
        blockedFutureTopic = true;
        blockedReason = `Your question touches on Chapter ${mentionedCh}, which is beyond your current reading scope (up to Chapter ${maxAllowedChapter} in ${
          readingMode === 'current-chapter'
            ? 'Current Chapter Mode'
            : 'Spoiler-Free Mode'
        }).`;
      }
    }

    if (!blockedFutureTopic) {
      for (const rule of FUTURE_SPOILER_RULES) {
        if (
          maxAllowedChapter < rule.minChapterRequired &&
          rule.pattern.test(queryText)
        ) {
          blockedFutureTopic = true;
          blockedReason = `Your question touches on ${rule.topicLabel}, which occurs later in the novel (beyond Chapter ${maxAllowedChapter}). In Spoiler-Free Mode, future plot developments and character fates are protected.`;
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

export function localSynthesizeReply(
  req: CompanionChatRequest
): CompanionChatResponse {
  const spoilerBoundary = computeSpoilerBoundary(
    req.readingMode,
    req.currentChapterNumber,
    req.currentChapterId,
    req.userMessage
  );

  const activeChapterNum = spoilerBoundary.validatedCurrentChapter;
  const activeChapterObj =
    CHAPTERS.find((c) => c.number === activeChapterNum) ?? CHAPTERS[0];
  const maxCh = spoilerBoundary.maxAllowedChapter;
  const minCh = spoilerBoundary.minAllowedChapter;

  // Filter chunks
  const permittedChunks = ALL_CHUNKS.filter(
    (c) => c.chapter_number >= minCh && c.chapter_number <= maxCh
  );

  // Filter characters
  const permittedChars = CHARACTERS_DATA.filter((char) => {
    const firstAppearance = Math.min(...char.chaptersAppearing);
    return firstAppearance <= maxCh;
  });

  const primaryChar =
    (req.selectedCharacterId
      ? permittedChars.find((c) => c.id === req.selectedCharacterId)
      : undefined) ?? permittedChars[0];

  const citations: CompanionCitation[] = permittedChunks
    .filter((c) => c.chapter_number === activeChapterNum)
    .slice(0, 3)
    .map((chunk) => ({
      chapterNumber: chunk.chapter_number,
      chapterTitle: chunk.chapter_title,
      sectionId: chunk.section_id,
      sectionHeading: chunk.section_heading,
      paragraphNumber: chunk.paragraph_number,
      quoteSnippet:
        chunk.text.length > 220 ? `${chunk.text.slice(0, 217)}...` : chunk.text,
    }));

  // Build suggested 3D actions allowlist
  const suggestedActions: ValidatedCompanionAction[] = [];
  if (primaryChar) {
    suggestedActions.push({
      type: 'FOCUS_3D_CHARACTER',
      label: `Focus ${primaryChar.name} in 3D Farm`,
      characterId: primaryChar.id,
    });
  }
  const matchingCinematic = CINEMATIC_EVENTS.find(
    (c) => c.chapterNumber === activeChapterNum && c.chapterNumber <= maxCh
  );
  if (matchingCinematic) {
    suggestedActions.push({
      type: 'PLAY_3D_CINEMATIC',
      label: `Watch 3D Event: ${matchingCinematic.title}`,
      cinematicId: matchingCinematic.id,
    });
  }
  if (activeChapterNum >= 2 && activeChapterNum <= maxCh) {
    suggestedActions.push({
      type: 'INSPECT_COMMANDMENTS',
      label: `Inspect Ch. ${activeChapterNum} Commandments Wall`,
      chapterNumber: activeChapterNum,
    });
  } else {
    suggestedActions.push({
      type: 'FOCUS_3D_LOCATION',
      label: 'Inspect The Big Barn in 3D',
      locationId: 'barn',
      chapterNumber: activeChapterNum,
    });
  }

  // Handle Spoiler Gate Short-Circuit
  if (spoilerBoundary.blockedFutureTopic) {
    const answer = `> **Spoiler Shield Active (${
      spoilerBoundary.readingMode === 'spoiler-free'
        ? `Spoiler-Free Mode (Chapters 1–${maxCh})`
        : `Current Chapter Mode (Chapter ${maxCh} Only)`
    })**\n> ${
      spoilerBoundary.blockedReason ??
      `Your question touches on events that occur after Chapter ${maxCh}.`
    }\n\nTo protect your reading experience, **The Reading Companion** will not reveal plot developments, late-novel fates, or commandment alterations beyond **Chapter ${maxCh}**.\n\n### Current Story Context (Chapter ${activeChapterObj.number}: ${activeChapterObj.title})\n${activeChapterObj.synopsis}\n\n*Tip: Keep reading past Chapter ${maxCh}, or switch the Reading Scope selector above to **Full Book Mode** if you have already finished the novel and want the complete spoiler-unrestricted answer.*`;

    return {
      answer,
      responseSource: 'deterministic-fallback',
      modelName: 'Deterministic Literary Synthesizer (Local Engine)',
      featureMode: req.featureMode,
      citations,
      suggestedActions,
      followUpQuestions: [
        `How do the events of Chapter ${activeChapterNum} lead up to later conflicts?`,
        `What is the symbolic significance of Chapter ${activeChapterNum}'s developments?`,
      ],
      spoilerBoundary,
    };
  }

  // Feature 2: Explain This Scene / Passage
  if (req.featureMode === 'explain-passage') {
    const passageText =
      req.selectedPassage?.text ||
      citations[0]?.quoteSnippet ||
      activeChapterObj.synopsis;
    const passageCh =
      req.selectedPassage?.chapterNumber || activeChapterObj.number;
    const passageHeading =
      req.selectedPassage?.sectionHeading || activeChapterObj.title;

    const involvedList = permittedChars
      .slice(0, 4)
      .map(
        (c) =>
          `- **${c.name}** (*${c.title}, ${c.species}*): ${c.roleInNovel
            .replace(/,?\s*and whose betrayal in Chapter 9.*$/i, '.')
            .replace(/knacker|slaughterer/gi, 'later hardship')}`
      )
      .join('\n');

    const answer = `### 1. What Is Happening?
In **Chapter ${passageCh}** (*"${passageHeading}"*), this passage captures a pivotal moment in the narrative:
> *"${passageText.slice(0, 320)}${passageText.length > 320 ? '...' : ''}"*

**Explicit Story Context:** ${activeChapterObj.synopsis}

### 2. Who Is Involved?
${involvedList}

### 3. Why Is This Happening?
Within the cause-and-effect arc of **Chapter ${passageCh}**, key catalysts drive this scene:
${activeChapterObj.keyEvents.map((ev) => `- ${ev}`).join('\n')}

### 4. What Does the Passage Mean?
In plain terms, Orwell shows how revolutionary ideals meet the practical realities of power, labor, and persuasion. While the ordinary animals interpret events through loyalty and collective duty, the leadership subtly shapes rules and language to consolidate authority.

### 5. Why Is This Passage Important?
- **Plot Progression:** It marks a transition in the farm's social hierarchy (Current Equality Index in Chapter ${activeChapterObj.number}: **${activeChapterObj.equalityIndex}%**).
- **Thematic Focus:** Highlights *${activeChapterObj.themes.join(', ')}*.

### 6. Hidden Symbolism & Deeper Interpretation
- **Literal Level (Within the Story):** The animals are organizing the farm's labor, governance, and shared memory under the principles of Animalism.
- **Allegorical / Historical Interpretation:** ${activeChapterObj.symbolismAnalysis}`;

    return {
      answer,
      responseSource: 'deterministic-fallback',
      modelName: 'Deterministic Literary Synthesizer (Local Engine)',
      featureMode: req.featureMode,
      citations,
      suggestedActions,
      followUpQuestions: [
        `How does this passage connect to the Seven Commandments?`,
        `What hidden historical symbolism is Orwell embedding in "${activeChapterObj.title}"?`,
        `How do the ordinary animals react to the pigs' behavior in Chapter ${activeChapterNum}?`,
      ],
      spoilerBoundary,
    };
  }

  // Feature 4: Character Chat
  if (req.featureMode === 'character-chat' && primaryChar) {
    const recentDeeds =
      primaryChar.importantEvents
        .filter((ev) => {
          const chMatches = Array.from(ev.matchAll(/Ch(?:apter|\.)\s*(\d{1,2})/gi));
          if (chMatches.length === 0) return true;
          return chMatches.every((m) => parseInt(m[1], 10) <= maxCh);
        })
        .slice(0, 2)
        .join('; ') || `serving the collective cause of Animal Farm`;

    let voiceOpening = '';
    switch (primaryChar.id) {
      case 'napoleon':
        voiceOpening = `Comrade. Listen carefully, for I do not waste words on idle chatter. Everything we have undertaken up through **Chapter ${maxCh}**—including ${recentDeeds}—has been strictly necessary to safeguard Animal Farm's discipline and production.`;
        break;
      case 'snowball':
        voiceOpening = `Comrades! Look at the possibilities before us! If we apply study, committees, and scientific planning, there is no limit to what Animal Farm can achieve. Up to **Chapter ${maxCh}**, my focus has been clear: ${recentDeeds}.`;
        break;
      case 'boxer':
        voiceOpening = `I am not clever with long speeches, comrade, and I never got past the letter D in the alphabet. Whenever a question like yours arises on the farm, I remind myself: *"${primaryChar.signatureQuote}"* Through **Chapter ${maxCh}**, I have focused on my share of the labor: ${recentDeeds}.`;
        break;
      case 'benjamin':
        voiceOpening = `Donkeys live a long time. None of you has ever seen a dead donkey, and I have seen enough seasons come and go to know that hunger, hardship, and disappointment are the unalterable law of life. You ask about events up to **Chapter ${maxCh}**—I watch quietly while others make grand speeches.`;
        break;
      case 'squealer':
        voiceOpening = `Ah, comrade, I am glad you asked! Nothing could be more misunderstood without proper scientific explanation! Some might question what has happened by **Chapter ${maxCh}** (${recentDeeds}), but I ask you plainly: *Surely, comrades, you do not want Jones back?*`;
        break;
      case 'clover':
        voiceOpening = `I often look out across the knoll and think back to the night Old Major first spoke to us in the barn. Up through **Chapter ${maxCh}**, I have tried to care for the younger animals and do my duty (${recentDeeds}), though my heart sometimes feels heavy when I cannot find the words to express my doubts.`;
        break;
      case 'old-major':
        voiceOpening = `Comrades! Remember the wisdom of my seventy-two years upon this earth: Man is the only creature that consumes without producing. In my vision for you, no animal must ever tyrannize over his own kind.`;
        break;
      default:
        voiceOpening = `Speaking from my place on the farm as **${primaryChar.name}** (*${primaryChar.title}*), my guiding belief has always been: *"${primaryChar.signatureQuote}"* Up to **Chapter ${maxCh}**, my experience has centered on ${recentDeeds}.`;
        break;
    }

    const answer = `${voiceOpening}\n\nLooking at our situation in **Chapter ${activeChapterObj.number} (*${activeChapterObj.title}*)**: ${activeChapterObj.synopsis}\n\n*(Fictional in-character interpretation of **${primaryChar.name}**, restricted to knowledge available through Chapter ${maxCh}.)*`;

    return {
      answer,
      responseSource: 'deterministic-fallback',
      modelName: 'Deterministic Literary Synthesizer (Local Engine)',
      featureMode: req.featureMode,
      characterPersona: {
        id: primaryChar.id,
        name: primaryChar.name,
        title: primaryChar.title,
        disclaimer: `Fictional Literary Persona — Grounded in George Orwell's Animal Farm (Chapters 1–${maxCh}).`,
      },
      citations,
      suggestedActions,
      followUpQuestions: [
        `Why do you believe your actions up to Chapter ${maxCh} serve Animal Farm best?`,
        `What does Old Major's dream mean to you personally in Chapter ${activeChapterNum}?`,
      ],
      spoilerBoundary,
    };
  }

  // Feature 9: Comparison Mode
  if (req.featureMode === 'comparison' && permittedChars.length >= 2) {
    const first =
      permittedChars.find((c) => c.id === req.comparisonCharacterIds?.[0]) ??
      permittedChars[0];
    const second =
      permittedChars.find((c) => c.id === req.comparisonCharacterIds?.[1]) ??
      permittedChars[1];

    const comparisonMatrix: CharacterComparisonMatrix = {
      firstCharacterId: first.id,
      firstCharacterName: first.name,
      firstCharacterTitle: first.title,
      secondCharacterId: second.id,
      secondCharacterName: second.name,
      secondCharacterTitle: second.title,
      summary: `A comparative analysis of ${first.name} and ${second.name} grounded in Chapters 1–${maxCh}.`,
      spoilerScopeNote:
        maxCh < 10
          ? `Comparison restricted to events through Chapter ${maxCh} (Spoiler-Free protection active).`
          : 'Full-novel comparison across all 10 chapters.',
      rows: [
        {
          dimension: 'Personality',
          firstCharacterValue: first.personality.join(', '),
          secondCharacterValue: second.personality.join(', '),
        },
        {
          dimension: 'Goals & Motivations',
          firstCharacterValue: first.introduction,
          secondCharacterValue: second.introduction,
        },
        {
          dimension: 'Leadership & Methods',
          firstCharacterValue: first.roleInNovel
            .replace(/,?\s*and whose betrayal in Chapter 9.*$/i, '.')
            .replace(/knacker|slaughterer/gi, 'later hardship'),
          secondCharacterValue: second.roleInNovel
            .replace(/,?\s*and whose betrayal in Chapter 9.*$/i, '.')
            .replace(/knacker|slaughterer/gi, 'later hardship'),
        },
        {
          dimension: 'Beliefs & Maxims',
          firstCharacterValue: first.signatureQuote,
          secondCharacterValue: second.signatureQuote,
        },
        {
          dimension: 'Key Actions',
          firstCharacterValue:
            first.importantEvents
              .filter((ev) => {
                const chMatches = Array.from(
                  ev.matchAll(/Ch(?:apter|\.)\s*(\d{1,2})/gi)
                );
                return (
                  chMatches.length === 0 ||
                  chMatches.every((m) => parseInt(m[1], 10) <= maxCh)
                );
              })
              .slice(0, 2)
              .join(' · ') || `Active through Chapter ${maxCh}.`,
          secondCharacterValue:
            second.importantEvents
              .filter((ev) => {
                const chMatches = Array.from(
                  ev.matchAll(/Ch(?:apter|\.)\s*(\d{1,2})/gi)
                );
                return (
                  chMatches.length === 0 ||
                  chMatches.every((m) => parseInt(m[1], 10) <= maxCh)
                );
              })
              .slice(0, 2)
              .join(' · ') || `Active through Chapter ${maxCh}.`,
        },
        {
          dimension: 'Relationships',
          firstCharacterValue: first.relationships
            .map((r) => `${r.targetName} (${r.relation})`)
            .join(', '),
          secondCharacterValue: second.relationships
            .map((r) => `${r.targetName} (${r.relation})`)
            .join(', '),
        },
        {
          dimension: 'Symbolic Significance',
          firstCharacterValue: first.symbolism,
          secondCharacterValue: second.symbolism,
        },
      ],
    };

    const answer = `### Comparative Literary Analysis: ${first.name} vs. ${second.name}
*Scope: Grounded in textual evidence from Chapters ${minCh}–${maxCh}.*

#### Core Contrast
- **${first.name} (${first.title}):** ${first.introduction} Characterized by *${first.personality.join(', ')}*.
- **${second.name} (${second.title}):** ${second.introduction} Characterized by *${second.personality.join(', ')}*.

#### Divergent Voices & Maxims
- **${first.name}:** *"${first.signatureQuote}"*
- **${second.name}:** *"${second.signatureQuote}"*

#### Allegorical & Symbolic Meaning
- **${first.name}:** ${first.symbolism}
- **${second.name}:** ${second.symbolism}

*Inspect the structured comparison matrix card below for a side-by-side breakdown across all seven literary dimensions.*`;

    return {
      answer,
      responseSource: 'deterministic-fallback',
      modelName: 'Deterministic Literary Synthesizer (Local Engine)',
      featureMode: req.featureMode,
      comparisonMatrix,
      citations,
      suggestedActions,
      followUpQuestions: [
        `How do their leadership styles clash during the meetings in the Barn?`,
        `Which of these two characters has greater influence over the farm by Chapter ${maxCh}?`,
      ],
      spoilerBoundary,
    };
  }

  // Feature 6: Symbolism Mode
  if (req.featureMode === 'symbolism') {
    const answer = `### Literary & Symbolic Analysis — Chapter ${activeChapterObj.number}: *${activeChapterObj.title}*
*Active Scope: Chapters ${minCh}–${maxCh}*

#### 1. Literal Explanation (Explicit Facts in the Novel)
In **Chapter ${activeChapterObj.number}**, the farm's condition is defined as **${activeChapterObj.farmState.toUpperCase()}** (Equality Index: **${activeChapterObj.equalityIndex}%**).
${activeChapterObj.synopsis}

#### 2. Deeper Literary & Allegorical Interpretation
*Note: The following points represent literary and historical interpretation rather than explicit statements in the text.*
- **Allegorical Parallel:** ${activeChapterObj.symbolismAnalysis}
- **Core Themes Active in This Chapter:** ${activeChapterObj.themes.map((t) => `\`${t}\``).join(' · ')}
${primaryChar ? `- **Character Symbolism (${primaryChar.name}):** ${primaryChar.symbolism}` : ''}`;

    return {
      answer,
      responseSource: 'deterministic-fallback',
      modelName: 'Deterministic Literary Synthesizer (Local Engine)',
      featureMode: req.featureMode,
      citations,
      suggestedActions,
      followUpQuestions: [
        `How does Orwell use irony in Chapter ${activeChapterNum}?`,
        `What historical events does Chapter ${activeChapterNum} parallel in Russian history?`,
      ],
      spoilerBoundary,
    };
  }

  // Default: Ask / General Literary Q&A
  const answer = `### Literary Analysis — Chapter ${activeChapterObj.number}: *${activeChapterObj.title}*
*Active Reading Scope: Chapters ${minCh}–${maxCh}*

${activeChapterObj.synopsis}

#### Key Developments in Context
${activeChapterObj.keyEvents.map((ev) => `- ${ev}`).join('\n')}

#### Character Insights
- **${primaryChar.name} (${primaryChar.title}):** ${primaryChar.introduction}
- **Guiding Maxim:** *"${primaryChar.signatureQuote}"*

#### Deeper Literary Meaning
*Distinguishing textual fact from interpretation:* Literally, the animals are managing the day-to-day survival of the farm; allegorically, ${activeChapterObj.symbolismAnalysis}`;

  return {
    answer,
    responseSource: 'deterministic-fallback',
    modelName: 'Deterministic Literary Synthesizer (Local Engine)',
    featureMode: req.featureMode,
    citations,
    suggestedActions,
    followUpQuestions: [
      `What is the deeper symbolic meaning behind the key events in Chapter ${activeChapterNum}?`,
      `How does ${primaryChar.name}'s role evolve through Chapter ${maxCh}?`,
    ],
    spoilerBoundary,
  };
}

export function localSynthesizeQuiz(
  req: CompanionQuizRequest
): CompanionQuizResponse {
  const spoilerBoundary = computeSpoilerBoundary(
    req.readingMode,
    req.currentChapterNumber
  );

  const activeCh =
    CHAPTERS.find((c) => c.number === spoilerBoundary.validatedCurrentChapter) ??
    CHAPTERS[0];
  const difficulty = req.difficulty || 'medium';

  const questions: GeneratedQuizQuestion[] = [
    {
      id: `quiz-mc-ch${activeCh.number}`,
      type: 'multiple-choice',
      chapterNumber: activeCh.number,
      difficulty,
      prompt: `In Chapter ${activeCh.number} ("${activeCh.title}"), which of the following is a central development on the farm?`,
      options: [
        activeCh.keyEvents[0] ??
          'The animals gather in the Big Barn to discuss the future of the farm.',
        'Mr. Jones voluntarily turns Manor Farm into a cooperative and retires to London',
        'The animals vote to abolish agriculture and return the land to wild forest',
        'Frederick and Pilkington merge Foxwood and Pinchfield into a single estate',
      ],
      correctIndex: 0,
      explanation: `In Chapter ${activeCh.number} ("${activeCh.title}"), Orwell records that "${activeCh.keyEvents[0]}" as part of: ${activeCh.synopsis}`,
      citationSectionId: `${activeCh.id}-sec1`,
    },
    {
      id: `quiz-tf-ch${activeCh.number}`,
      type: 'true-false',
      chapterNumber: activeCh.number,
      difficulty,
      prompt:
        activeCh.number <= 2
          ? `True or False: In Chapter ${activeCh.number}, Old Major and the founders of Animalism warn that no animal must ever adopt Man's habits or tyrannize over other animals.`
          : `True or False: By Chapter ${activeCh.number}, the pigs share every privilege, ration, and decision on a completely equal footing with all other working animals without exception.`,
      options: ['True', 'False'],
      correctIndex: activeCh.number <= 2 ? 0 : 1,
      explanation:
        activeCh.number <= 2
          ? `True. The foundational principles of Animalism established in Chapters 1–2 explicitly forbid animals from resembling Man or dominating one another.`
          : `False. By Chapter ${activeCh.number} ("${activeCh.title}"), the pigs have increasingly claimed special privileges and authority under the guise of "brainwork" and security (Equality Index: ${activeCh.equalityIndex}%).`,
      citationSectionId: `${activeCh.id}-sec2`,
    },
    {
      id: `quiz-char-ch${activeCh.number}`,
      type: 'character-identification',
      chapterNumber: activeCh.number,
      difficulty,
      prompt: `Which character is known for the signature maxim "I will work harder! ... If Comrade Napoleon says it, it must be right" and represents the loyal working class?`,
      options: ['Boxer', 'Napoleon', 'Snowball', 'Benjamin'],
      correctIndex: 0,
      explanation: `Boxer embodies selfless labor and steadfast devotion on Animal Farm.`,
      citationSectionId: `${activeCh.id}-sec1`,
    },
    {
      id: `quiz-order-ch${activeCh.number}`,
      type: 'event-ordering',
      chapterNumber: activeCh.number,
      difficulty,
      prompt: `Select the correct chronological sequence of events as they unfold in Chapter ${activeCh.number} ("${activeCh.title}"):`,
      options: [
        `${activeCh.keyEvents[0] || 'Initial gathering'} → ${activeCh.keyEvents[1] || 'Resolution passed'} → ${activeCh.keyEvents[2] || 'Closing hymn'}`,
        `${activeCh.keyEvents[2] || 'Closing hymn'} → ${activeCh.keyEvents[0] || 'Initial gathering'} → ${activeCh.keyEvents[1] || 'Resolution passed'}`,
        `${activeCh.keyEvents[1] || 'Resolution passed'} → ${activeCh.keyEvents[2] || 'Closing hymn'} → ${activeCh.keyEvents[0] || 'Initial gathering'}`,
        `${activeCh.keyEvents[2] || 'Closing hymn'} → ${activeCh.keyEvents[1] || 'Resolution passed'} → ${activeCh.keyEvents[0] || 'Initial gathering'}`,
      ],
      correctIndex: 0,
      explanation: `Events in Chapter ${activeCh.number} progress from the opening developments to the climactic resolution.`,
      citationSectionId: `${activeCh.id}-sec2`,
    },
    {
      id: `quiz-short-ch${activeCh.number}`,
      type: 'short-answer',
      chapterNumber: activeCh.number,
      difficulty,
      prompt: `Comprehension Check: Why are the pigs able to persuade the other animals to accept their decisions in Chapter ${activeCh.number}?`,
      options: [
        'Through their monopoly on literacy, Squealer’s persuasive rhetoric, and the constant threat of Mr. Jones returning',
        'Because every animal on the farm holds a university degree in agricultural science',
        'Because Mr. Pilkington pays the animals weekly wages in gold coins',
        'Because the animals prefer not to harvest any crops at all',
      ],
      correctIndex: 0,
      sampleAnswer: `The pigs leverage their superior literacy, Squealer's manipulation of statistics and fear ("Surely you do not want Jones back?"), and the working animals' trusting loyalty.`,
      explanation: `Control over language, literacy, and fear of the past ("Jones returning") enables the pigs to manufacture consent.`,
      citationSectionId: `${activeCh.id}-sec3`,
    },
    {
      id: `quiz-analytical-ch${activeCh.number}`,
      type: 'analytical',
      chapterNumber: activeCh.number,
      difficulty,
      prompt: `Analytical Question: What deeper literary or allegorical point is George Orwell illustrating in Chapter ${activeCh.number} ("${activeCh.title}")?`,
      options: [
        activeCh.symbolismAnalysis,
        'A purely technical manual on 20th-century English pasture rotation with no political subtext',
        'An argument that human farmers were flawless stewards of animal welfare',
        'A celebration of unbridled industrial pollution over rural life',
      ],
      correctIndex: 0,
      sampleAnswer: activeCh.symbolismAnalysis,
      explanation: `Literary Interpretation: ${activeCh.symbolismAnalysis}`,
      citationSectionId: `${activeCh.id}-sec4`,
    },
  ];

  const count = Math.max(3, Math.min(6, req.questionCount ?? 6));

  return {
    responseSource: 'deterministic-fallback',
    modelName: 'Deterministic Literary Synthesizer (Local Engine)',
    difficulty,
    spoilerBoundary,
    questions: questions.slice(0, count),
  };
}
