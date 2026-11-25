import {
  CompanionChatRequest,
  CompanionChatResponse,
  CompanionCitation,
  CompanionQuizRequest,
  CompanionQuizResponse,
  GeneratedQuizQuestion,
  ResponseSourceType,
} from '../../src/types/companion';
import { RetrievedContextBundle, SpoilerFilteredCharacter } from '../retrieval/types';
import { deriveContextualActions } from './actionValidator';
import {
  buildCompanionPrompts,
  buildCharacterComparisonMatrix,
  sanitizeUserText,
} from './promptBuilder';

const DEFAULT_TIMEOUT_MS = 18000;
const DEFAULT_MAX_OUTPUT_TOKENS = 1100;

function getTimeoutMs(): number {
  const parsed = Number(process.env.LLM_TIMEOUT_MS);
  return Number.isFinite(parsed) && parsed >= 3000 && parsed <= 60000
    ? parsed
    : DEFAULT_TIMEOUT_MS;
}

function getMaxOutputTokens(): number {
  const parsed = Number(process.env.LLM_MAX_OUTPUT_TOKENS);
  return Number.isFinite(parsed) && parsed >= 256 && parsed <= 4096
    ? parsed
    : DEFAULT_MAX_OUTPUT_TOKENS;
}

export function getActiveProviderStatus(): {
  provider: ResponseSourceType;
  modelName: string;
  liveLlmConfigured: boolean;
} {
  const preferredProvider = (process.env.LLM_PROVIDER || 'auto')
    .trim()
    .toLowerCase();
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const openaiKey = process.env.OPENAI_API_KEY?.trim();

  if (preferredProvider === 'offline' || preferredProvider === 'deterministic') {
    return {
      provider: 'deterministic-fallback',
      modelName: 'Deterministic Literary Synthesizer (Local Book Engine)',
      liveLlmConfigured: false,
    };
  }

  if (preferredProvider === 'openai' && openaiKey) {
    return {
      provider: 'llm-openai',
      modelName: process.env.OPENAI_MODEL?.trim() || 'gpt-4o-mini',
      liveLlmConfigured: true,
    };
  }

  if ((preferredProvider === 'gemini' || preferredProvider === 'auto') && geminiKey) {
    return {
      provider: 'llm-gemini',
      modelName: process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash',
      liveLlmConfigured: true,
    };
  }

  if (openaiKey) {
    return {
      provider: 'llm-openai',
      modelName: process.env.OPENAI_MODEL?.trim() || 'gpt-4o-mini',
      liveLlmConfigured: true,
    };
  }

  return {
    provider: 'deterministic-fallback',
    modelName: 'Deterministic Literary Synthesizer (Local Book Engine)',
    liveLlmConfigured: false,
  };
}

/**
 * Extracts spoiler-safe citations from the retrieved text chunks.
 */
function buildCitations(bundle: RetrievedContextBundle): CompanionCitation[] {
  const maxCh = bundle.spoilerBoundary.maxAllowedChapter;
  const minCh = bundle.spoilerBoundary.minAllowedChapter;

  return bundle.topChunks
    .filter((c) => c.chapter_number >= minCh && c.chapter_number <= maxCh)
    .slice(0, 4)
    .map((chunk) => ({
      chapterNumber: chunk.chapter_number,
      chapterTitle: chunk.chapter_title,
      sectionId: chunk.section_id,
      sectionHeading: chunk.section_heading,
      paragraphNumber: chunk.paragraph_number,
      quoteSnippet:
        chunk.text.length > 220 ? `${chunk.text.slice(0, 217)}...` : chunk.text,
    }));
}

/**
 * Generates spoiler-safe follow-up questions tailored to the user's current
 * chapter and active feature mode.
 */
function buildFollowUpQuestions(
  req: CompanionChatRequest,
  bundle: RetrievedContextBundle
): string[] {
  const chNum = bundle.activeChapterMeta.number;
  const chTitle = bundle.activeChapterMeta.title;
  const maxCh = bundle.spoilerBoundary.maxAllowedChapter;
  const topChar = bundle.relevantCharacters[0];

  if (req.featureMode === 'character-chat' && topChar) {
    return [
      `Why do you believe your actions up to Chapter ${maxCh} serve Animal Farm best?`,
      `What is your honest opinion of ${
        topChar.id === 'napoleon' ? 'Snowball' : 'Napoleon'
      } at this stage of the story?`,
      `What does Old Major's dream mean to you personally in Chapter ${chNum}?`,
    ];
  }

  if (req.featureMode === 'explain-passage') {
    return [
      `How does this passage in Chapter ${chNum} connect to the Seven Commandments?`,
      `What hidden historical symbolism is Orwell embedding in "${chTitle}"?`,
      `How do the ordinary animals react to the pigs' behavior in Chapter ${chNum}?`,
    ];
  }

  if (req.featureMode === 'comparison') {
    return [
      `How do their leadership styles clash during the meetings in the Barn?`,
      `Which of these two characters has greater influence over the farm by Chapter ${maxCh}?`,
      `What historical figures or social classes do these two characters symbolize?`,
    ];
  }

  return [
    `What is the deeper symbolic meaning behind the key events in Chapter ${chNum} ("${chTitle}")?`,
    topChar
      ? `How does ${topChar.name}'s role evolve through Chapter ${maxCh}?`
      : `How do the pigs consolidate authority by Chapter ${maxCh}?`,
    `What if the animals had questioned Squealer's explanations in Chapter ${chNum}?`,
  ];
}

/**
 * Deterministic Literary Synthesizer (Offline / Keyless Fallback Mode).
 * Clearly labeled as a deterministic fallback mode (never masquerading as a live LLM),
 * while delivering thorough, structured, citation-backed literary explanations.
 */
export function synthesizeDeterministicResponse(
  req: CompanionChatRequest,
  bundle: RetrievedContextBundle
): string {
  const { spoilerBoundary, activeChapterMeta, topChunks, relevantCharacters } =
    bundle;
  const minCh = spoilerBoundary.minAllowedChapter;
  const maxCh = spoilerBoundary.maxAllowedChapter;
  const scopeLabel =
    spoilerBoundary.readingMode === 'spoiler-free'
      ? `Spoiler-Free Mode (Chapters 1–${maxCh})`
      : spoilerBoundary.readingMode === 'current-chapter'
      ? `Current Chapter Mode (Chapter ${maxCh} Only)`
      : 'Full Book Mode (Chapters 1–10)';

  // 1. Strict Spoiler Gate Short-Circuit
  if (spoilerBoundary.blockedFutureTopic) {
    const charMention = relevantCharacters[0];
    const safeProgressSummary = charMention
      ? `\n\n### What We Know So Far (Through Chapter ${maxCh})\n- **${charMention.name} (${charMention.title}):** ${charMention.introduction}\n- **Documented Actions up to Chapter ${maxCh}:** ${
          charMention.permittedEvents.length > 0
            ? charMention.permittedEvents.join('; ')
            : `Introduced in the early chapters of the rebellion.`
        }\n- **Characteristic Maxim:** *"${charMention.signatureQuote}"*`
      : `\n\n### Current Story Context (Chapter ${activeChapterMeta.number}: ${activeChapterMeta.title})\n${activeChapterMeta.synopsis}`;

    return `> **Spoiler Shield Active (${scopeLabel})**\n> ${
      spoilerBoundary.blockedReason ??
      `Your question touches on events that occur after Chapter ${maxCh}.`
    }\n\nTo protect your reading experience, **The Reading Companion** will not reveal plot developments, late-novel fates, or commandment alterations beyond **Chapter ${maxCh}**.${safeProgressSummary}\n\n*Tip: Keep reading past Chapter ${maxCh}, or switch the Reading Scope selector above to **Full Book Mode** if you have already finished the novel and want the complete spoiler-unrestricted answer.*`;
  }

  const primaryChunk = topChunks[0];
  const secondaryChunk = topChunks[1];
  const primaryChar =
    (req.selectedCharacterId
      ? relevantCharacters.find((c) => c.id === req.selectedCharacterId)
      : undefined) ?? relevantCharacters[0];

  // 2. Feature 2: Explain This Scene / Passage (6-Part Structured Breakdown)
  if (req.featureMode === 'explain-passage') {
    const passageText =
      req.selectedPassage?.text ||
      primaryChunk?.text ||
      activeChapterMeta.synopsis;
    const passageCh =
      req.selectedPassage?.chapterNumber ||
      primaryChunk?.chapter_number ||
      activeChapterMeta.number;
    const passageHeading =
      req.selectedPassage?.sectionHeading ||
      primaryChunk?.section_heading ||
      activeChapterMeta.title;

    const involvedList =
      relevantCharacters.length > 0
        ? relevantCharacters
            .slice(0, 4)
            .map(
              (c) =>
                `- **${c.name}** (*${c.title}, ${c.species}*): ${c.roleInNovel}`
            )
            .join('\n')
        : `- **The Animals of Manor/Animal Farm:** Collectively navigating the aftermath of the Rebellion in Chapter ${passageCh}.`;

    return `### 1. What Is Happening?
In **Chapter ${passageCh}** (*"${passageHeading}"*), this passage captures a pivotal moment in the narrative:
> *"${passageText.slice(0, 320)}${passageText.length > 320 ? '...' : ''}"*

**Explicit Story Context:** ${activeChapterMeta.synopsis}

### 2. Who Is Involved?
${involvedList}

### 3. Why Is This Happening?
Within the cause-and-effect arc of **Chapter ${passageCh}**, key catalysts drive this scene:
${activeChapterMeta.keyEvents.map((ev) => `- ${ev}`).join('\n')}

### 4. What Does the Passage Mean?
In plain terms, Orwell shows how high revolutionary ideals meet the practical realities of power, labor, and persuasion. While the ordinary animals interpret events through loyalty and collective duty, the leadership subtly shapes rules and language to consolidate authority.

### 5. Why Is This Passage Important?
- **Plot Progression:** It marks a transition in the farm's social hierarchy (Current Equality Index in Chapter ${activeChapterMeta.number}: **${activeChapterMeta.equalityIndex}%**).
- **Thematic Focus:** Highlights *${activeChapterMeta.themes.join(', ')}*.

### 6. Hidden Symbolism & Deeper Interpretation
- **Literal Level (Within the Story):** The animals are organizing the farm's labor, governance, and shared memory under the principles of Animalism.
- **Allegorical / Historical Interpretation:** ${activeChapterMeta.symbolismAnalysis}`;
  }

  // 3. Feature 4: Fictional Character Conversation Mode
  if (req.featureMode === 'character-chat' && primaryChar) {
    return synthesizeInCharacterReply(
      primaryChar,
      req.userMessage,
      activeChapterMeta,
      maxCh,
      primaryChunk?.text
    );
  }

  // 4. Feature 9: Character Comparison Mode
  if (req.featureMode === 'comparison' && relevantCharacters.length >= 2) {
    const first = relevantCharacters[0];
    const second = relevantCharacters[1];
    return `### Comparative Literary Analysis: ${first.name} vs. ${second.name}
*Scope: Grounded in textual evidence from Chapters ${minCh}–${maxCh}.*

#### Core Contrast
- **${first.name} (${first.title}):** ${first.introduction} Characterized by *${first.personality.join(', ')}*, ${first.name}'s role centers on: ${first.roleInNovel}
- **${second.name} (${second.title}):** ${second.introduction} Characterized by *${second.personality.join(', ')}*, ${second.name}'s role centers on: ${second.roleInNovel}

#### Divergent Voices & Maxims
- **${first.name}:** *"${first.signatureQuote}"*
- **${second.name}:** *"${second.signatureQuote}"*

#### Allegorical & Symbolic Meaning
- **${first.name}:** ${first.symbolism}
- **${second.name}:** ${second.symbolism}

*Inspect the structured comparison matrix card below for a side-by-side breakdown across all seven literary dimensions.*`;
  }

  // 5. Feature 6: Hidden Meaning & Symbolism Mode
  if (req.featureMode === 'symbolism') {
    const cmdNote =
      bundle.relevantCommandments.length > 0
        ? `\n\n#### The Evolving Law (Commandment #${bundle.relevantCommandments[0].number})\n- **Original Principle:** *"${bundle.relevantCommandments[0].originalText}"*\n- **Historical/Literary Significance:** ${bundle.relevantCommandments[0].historicalMeaning}`
        : '';

    return `### Literary & Symbolic Analysis — Chapter ${activeChapterMeta.number}: *${activeChapterMeta.title}*
*Active Scope: ${scopeLabel}*

#### 1. Literal Explanation (Explicit Facts in the Novel)
In **Chapter ${activeChapterMeta.number}**, the farm's condition is defined as **${activeChapterMeta.farmState.toUpperCase()}** (Equality Index: **${activeChapterMeta.equalityIndex}%**).
${activeChapterMeta.synopsis}

${
  primaryChunk
    ? `**Direct Textual Evidence (Ch. ${primaryChunk.chapter_number}, "${primaryChunk.section_heading}", ¶${primaryChunk.paragraph_number}):**\n> *"${primaryChunk.text.slice(0, 280)}${primaryChunk.text.length > 280 ? '...' : ''}"*`
    : ''
}

#### 2. Deeper Literary & Allegorical Interpretation
*Note: The following points represent literary and historical interpretation rather than explicit statements in the text.*
- **Allegorical Parallel:** ${activeChapterMeta.symbolismAnalysis}
- **Core Themes Active in This Chapter:** ${activeChapterMeta.themes.map((t) => `\`${t}\``).join(' · ')}
${
  primaryChar
    ? `- **Character Symbolism (${primaryChar.name}):** ${primaryChar.symbolism}`
    : ''
}${cmdNote}`;
  }

  // 6. Feature 7: Story Timeline & Cause-and-Effect Explorer
  if (req.featureMode === 'timeline') {
    const timelineChapters = bundle.permittedChaptersSummary;
    const timelineMarkdown = timelineChapters
      .map(
        (ch) =>
          `- **Chapter ${ch.number}: ${ch.title} (${ch.subtitle})**\n  - *Core Cause & Effect:* ${ch.synopsis}\n  - *Key Milestones:* ${ch.keyEvents.slice(0, 3).join(' → ')}`
      )
      .join('\n');

    return `### Chronological Cause-and-Effect Timeline (Chapters ${minCh}–${maxCh})
Here is how events unfold and trigger subsequent developments within your active reading range:

${timelineMarkdown}

#### Why This Progression Matters
Each chapter's compromises—starting with the unchallenged disappearance of the milk and apples in Chapter 2–3—create the institutional precedent for the next stage of hierarchy.`;
  }

  // 7. Feature 8: Hypothetical "What-If" Scenarios
  if (req.featureMode === 'what-if') {
    return `### Counterfactual "What-If" Exploration (Grounded in Chapters ${minCh}–${maxCh})
**Your Scenario:** *"${sanitizeUserText(req.userMessage, 240)}"*

#### 1. What Actually Happened in the Novel (Textual Fact)
In **Chapter ${activeChapterMeta.number} (*${activeChapterMeta.title}*)**, ${activeChapterMeta.synopsis}
${
  primaryChunk
    ? `\n> *"${primaryChunk.text.slice(0, 250)}${primaryChunk.text.length > 250 ? '...' : ''}"* (Ch. ${primaryChunk.chapter_number}, "${primaryChunk.section_heading}")`
    : ''
}

#### 2. Plausible Counterfactual Analysis (Literary Interpretation)
Based on the established psychology and power dynamics of the characters up to **Chapter ${maxCh}**:
${
  primaryChar
    ? `- **${primaryChar.name}'s Likely Response:** Given ${primaryChar.name}'s traits (*${primaryChar.personality.join(', ')}*) and role (${primaryChar.roleInNovel}), any challenge to the emerging order had to overcome both physical enforcement and ideological persuasion.`
    : ''
}
- **Structural Obstacle on the Farm:** Orwell emphasizes that the pigs' monopoly on literacy, technical planning, and Squealer's rhetorical framing makes grassroots resistance difficult unless the working animals (especially **Boxer**, **Clover**, and **Benjamin**) unite both physical strength and critical literacy.`;
  }

  // 8. Feature 1 & 3: General Book Q&A and Character Explorer
  const charSection =
    primaryChar &&
    (req.featureMode === 'character-explorer' ||
      req.userMessage.toLowerCase().includes(primaryChar.name.toLowerCase()))
      ? `### Character Dossier: ${primaryChar.name} (*${primaryChar.title}*)
- **Species & Faction:** ${primaryChar.species} · ${primaryChar.faction}
- **Signature Maxim:** *"${primaryChar.signatureQuote}"*
- **Profile:** ${primaryChar.introduction}
- **Role in the Narrative:** ${primaryChar.roleInNovel}
- **Documented Actions (Chapters ${minCh}–${maxCh}):**
${primaryChar.permittedEvents.map((e) => `  - ${e}`).join('\n')}
- **Character Evolution:** ${primaryChar.characterDevelopment}
- **Allegorical Symbolism (Literary Interpretation):** ${primaryChar.symbolism}\n\n`
      : '';

  const evidenceSection = primaryChunk
    ? `### Direct Evidence from the Text
- **Chapter ${primaryChunk.chapter_number}: ${primaryChunk.chapter_title}** (*${primaryChunk.section_heading}*, ¶${primaryChunk.paragraph_number}):
  > *"${primaryChunk.text.slice(0, 300)}${primaryChunk.text.length > 300 ? '...' : ''}"*
${
  secondaryChunk
    ? `- **Additional Context (Ch. ${secondaryChunk.chapter_number}, *${secondaryChunk.section_heading}*, ¶${secondaryChunk.paragraph_number}):**\n  > *"${secondaryChunk.text.slice(0, 240)}${secondaryChunk.text.length > 240 ? '...' : ''}"*`
    : ''
}`
    : '';

  const propagandaNote =
    bundle.relevantPropaganda.length > 0
      ? `\n\n### Rhetoric vs. Reality (${bundle.relevantPropaganda[0].title})\n- **Squealer's Claim:** *"${bundle.relevantPropaganda[0].howSquealerPresentedIt}"*\n- **Actual Reality:** ${bundle.relevantPropaganda[0].whatActuallyHappened}\n- **Technique Used:** \`${bundle.relevantPropaganda[0].rhetoricalTechnique}\``
      : '';

  return `${charSection}### Analysis — Chapter ${activeChapterMeta.number}: *${activeChapterMeta.title}*
*Scope: ${scopeLabel}*

${activeChapterMeta.synopsis}

#### Key Developments in Context
${activeChapterMeta.keyEvents.map((ev) => `- ${ev}`).join('\n')}

${evidenceSection}

#### Deeper Literary Meaning
*Distinguishing textual fact from interpretation:* Literally, the animals are managing the day-to-day survival of the farm; allegorically, ${activeChapterMeta.symbolismAnalysis}${propagandaNote}`;
}

/**
 * Generates an authentic first-person in-character response bounded by maxAllowedChapter.
 */
function synthesizeInCharacterReply(
  character: SpoilerFilteredCharacter,
  userMessage: string,
  activeChapterMeta: RetrievedContextBundle['activeChapterMeta'],
  maxCh: number,
  topQuote?: string
): string {
  const recentDeeds =
    character.permittedEvents.length > 0
      ? character.permittedEvents.join('; ')
      : `taking part in the life of the farm through Chapter ${maxCh}`;

  const qLower = userMessage.toLowerCase();

  let openingVoice = '';
  switch (character.id) {
    case 'napoleon':
      openingVoice = `Comrade. Listen carefully, for I do not waste words on idle chatter. Everything we have undertaken up through **Chapter ${maxCh}**—including ${recentDeeds}—has been strictly necessary to safeguard Animal Farm's discipline and production.`;
      break;
    case 'snowball':
      openingVoice = `Comrades! Look at the possibilities before us! If we apply study, committees, and scientific planning, there is no limit to what Animal Farm can achieve. Up to **Chapter ${maxCh}**, my focus has been clear: ${recentDeeds}.`;
      break;
    case 'boxer':
      openingVoice = `I am not clever with long speeches, comrade, and I never got past the letter D in the alphabet. Whenever a question like yours arises on the farm, I remind myself: *"${character.signatureQuote}"* Through **Chapter ${maxCh}**, I have focused on my share of the labor: ${recentDeeds}.`;
      break;
    case 'benjamin':
      openingVoice = `Donkeys live a long time. None of you has ever seen a dead donkey, and I have seen enough seasons come and go to know that hunger, hardship, and disappointment are the unalterable law of life. You ask about events up to **Chapter ${maxCh}**—I watch quietly while others make grand speeches.`;
      break;
    case 'squealer':
      openingVoice = `Ah, comrade, I am glad you asked! Nothing could be more misunderstood without proper scientific explanation! Some might question what has happened by **Chapter ${maxCh}** (${recentDeeds}), but I ask you plainly: *Surely, comrades, you do not want Jones back?*`;
      break;
    case 'clover':
      openingVoice = `I often look out across the knoll and think back to the night Old Major first spoke to us in the barn. Up through **Chapter ${maxCh}**, I have tried to care for the younger animals and do my duty (${recentDeeds}), though my heart sometimes feels heavy when I cannot find the words to express my thoughts.`;
      break;
    case 'old-major':
      openingVoice = `Comrades! Remember the wisdom of my seventy-two years upon this earth: Man is the only creature that consumes without producing. In my vision for you, no animal must ever tyrannize over his own kind.`;
      break;
    default:
      openingVoice = `Speaking from my place on the farm as **${character.name}** (*${character.title}*), my guiding belief has always been: *"${character.signatureQuote}"* Up to **Chapter ${maxCh}**, my experience has centered on ${recentDeeds}.`;
      break;
  }

  const contextReflection = qLower.includes('windmill')
    ? `\n\nAs for the Windmill and the labor on the quarry: in **Chapter ${activeChapterMeta.number} (*${activeChapterMeta.title}*)**, ${activeChapterMeta.synopsis}`
    : `\n\nLooking at our situation in **Chapter ${activeChapterMeta.number} (*${activeChapterMeta.title}*)**: ${activeChapterMeta.synopsis}`;

  const quoteAnchor = topQuote
    ? `\n\nAs the chronicle of our farm records in this chapter:\n> *"${topQuote.slice(0, 220)}${topQuote.length > 220 ? '...' : ''}"*`
    : '';

  return `${openingVoice}${contextReflection}${quoteAnchor}\n\n*(Fictional in-character interpretation of **${character.name}**, restricted to knowledge available through Chapter ${maxCh}.)*`;
}

/**
 * Calls Google Gemini API if GEMINI_API_KEY is configured.
 */
async function callGeminiChat(
  systemPrompt: string,
  userPrompt: string,
  history: CompanionChatRequest['conversationHistory'],
  modelName: string
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) throw new Error('Missing GEMINI_API_KEY');

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    modelName
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = [
    ...history.slice(-8).map((turn) => ({
      role: turn.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: sanitizeUserText(turn.content, 900) }],
    })),
    {
      role: 'user',
      parts: [{ text: userPrompt }],
    },
  ];

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(getTimeoutMs()),
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemPrompt }],
      },
      contents,
      generationConfig: {
        temperature: 0.35,
        maxOutputTokens: getMaxOutputTokens(),
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`Gemini API returned HTTP ${response.status}`);
  }

  const data = (await response.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };

  const text = data.candidates?.[0]?.content?.parts
    ?.map((p) => p.text ?? '')
    .join('')
    .trim();

  if (!text) {
    throw new Error('Empty response from Gemini API');
  }

  return text;
}

/**
 * Calls OpenAI Chat Completions API if OPENAI_API_KEY is configured.
 */
async function callOpenAIChat(
  systemPrompt: string,
  userPrompt: string,
  history: CompanionChatRequest['conversationHistory'],
  modelName: string
): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) throw new Error('Missing OPENAI_API_KEY');

  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.slice(-8).map((turn) => ({
      role: turn.role,
      content: sanitizeUserText(turn.content, 900),
    })),
    { role: 'user', content: userPrompt },
  ];

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    signal: AbortSignal.timeout(getTimeoutMs()),
    body: JSON.stringify({
      model: modelName,
      messages,
      temperature: 0.35,
      max_tokens: getMaxOutputTokens(),
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API returned HTTP ${response.status}`);
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };

  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) {
    throw new Error('Empty response from OpenAI API');
  }

  return text;
}

/**
 * Main entry point to generate a Companion chat response.
 * Enforces server-side spoiler boundaries, builds comparison matrices and personas,
 * attempts live LLM generation if configured, and falls back cleanly to the
 * Deterministic Literary Synthesizer when offline or keyless.
 */
export async function generateCompanionReply(
  req: CompanionChatRequest,
  bundle: RetrievedContextBundle
): Promise<CompanionChatResponse> {
  const status = getActiveProviderStatus();
  const maxCh = bundle.spoilerBoundary.maxAllowedChapter;

  // Build character persona metadata if in character-chat mode
  const personaChar =
    req.featureMode === 'character-chat'
      ? (req.selectedCharacterId
          ? bundle.relevantCharacters.find(
              (c) => c.id === req.selectedCharacterId
            )
          : undefined) ?? bundle.relevantCharacters[0]
      : undefined;

  const characterPersona = personaChar
    ? {
        id: personaChar.id,
        name: personaChar.name,
        title: personaChar.title,
        disclaimer: `Fictional Literary Persona — Grounded in George Orwell's Animal Farm (Chapters 1–${maxCh}).`,
      }
    : undefined;

  // Build CharacterComparisonMatrix if in comparison mode
  const comparisonMatrix =
    req.featureMode === 'comparison' && bundle.relevantCharacters.length >= 2
      ? buildCharacterComparisonMatrix(
          bundle.relevantCharacters[0],
          bundle.relevantCharacters[1],
          maxCh
        )
      : undefined;

  let answerText = '';
  let finalSource: ResponseSourceType = status.provider;
  let finalModelName = status.modelName;

  // Always enforce spoiler shield deterministically if a future spoiler topic was detected
  if (bundle.spoilerBoundary.blockedFutureTopic) {
    answerText = synthesizeDeterministicResponse(req, bundle);
  } else if (status.provider === 'llm-gemini') {
    try {
      const { systemPrompt, userPrompt } = buildCompanionPrompts(req, bundle);
      answerText = await callGeminiChat(
        systemPrompt,
        userPrompt,
        req.conversationHistory,
        status.modelName
      );
    } catch {
      finalSource = 'deterministic-fallback';
      finalModelName =
        'Deterministic Literary Synthesizer (Fallback after API error)';
      answerText = synthesizeDeterministicResponse(req, bundle);
    }
  } else if (status.provider === 'llm-openai') {
    try {
      const { systemPrompt, userPrompt } = buildCompanionPrompts(req, bundle);
      answerText = await callOpenAIChat(
        systemPrompt,
        userPrompt,
        req.conversationHistory,
        status.modelName
      );
    } catch {
      finalSource = 'deterministic-fallback';
      finalModelName =
        'Deterministic Literary Synthesizer (Fallback after API error)';
      answerText = synthesizeDeterministicResponse(req, bundle);
    }
  } else {
    answerText = synthesizeDeterministicResponse(req, bundle);
  }

  return {
    answer: answerText,
    responseSource: finalSource,
    modelName: finalModelName,
    featureMode: req.featureMode,
    characterPersona,
    comparisonMatrix,
    citations: buildCitations(bundle),
    suggestedActions: deriveContextualActions(bundle),
    followUpQuestions: buildFollowUpQuestions(req, bundle),
    spoilerBoundary: bundle.spoilerBoundary,
  };
}

/**
 * Generates a spoiler-bounded, multi-type interactive quiz covering only the
 * permitted chapters (Feature 10: AI Quiz & Comprehension Generator).
 * Includes all 6 required question types:
 *   1. multiple-choice
 *   2. true-false
 *   3. character-identification
 *   4. event-ordering
 *   5. short-answer
 *   6. analytical
 */
export async function generateCompanionQuiz(
  req: CompanionQuizRequest,
  bundle: RetrievedContextBundle
): Promise<CompanionQuizResponse> {
  const status = getActiveProviderStatus();
  const minCh = bundle.spoilerBoundary.minAllowedChapter;
  const maxCh = bundle.spoilerBoundary.maxAllowedChapter;
  const activeCh = bundle.activeChapterMeta;
  const difficulty = req.difficulty || 'medium';

  const questions: GeneratedQuizQuestion[] = [];

  // 1. Multiple Choice Question (Chapter Plot & Key Events)
  const keyEvent =
    activeCh.keyEvents[0] ??
    'The animals gather in the Big Barn to discuss the future of the farm.';
  questions.push({
    id: `quiz-mc-ch${activeCh.number}`,
    type: 'multiple-choice',
    chapterNumber: activeCh.number,
    difficulty,
    prompt: `In Chapter ${activeCh.number} ("${activeCh.title}"), which of the following is a central development on the farm?`,
    options: [
      keyEvent,
      'Mr. Jones voluntarily turns Manor Farm into a cooperative and retires to London',
      'The animals vote to abolish agriculture and return the land to wild forest',
      'Frederick and Pilkington merge Foxwood and Pinchfield into a single estate',
    ],
    correctIndex: 0,
    explanation: `In Chapter ${activeCh.number} ("${activeCh.title}"), Orwell records that "${keyEvent}" as part of: ${activeCh.synopsis}`,
    citationSectionId: `${activeCh.id}-s1`,
  });

  // 2. True / False Question (Grounded in Chapter Equality & Farm State)
  const isUtopianEarly = activeCh.number <= 2;
  questions.push({
    id: `quiz-tf-ch${activeCh.number}`,
    type: 'true-false',
    chapterNumber: activeCh.number,
    difficulty,
    prompt: isUtopianEarly
      ? `True or False: In Chapter ${activeCh.number}, Old Major and the founders of Animalism warn that no animal must ever adopt Man's habits or tyrannize over other animals.`
      : `True or False: By Chapter ${activeCh.number}, the pigs share every privilege, ration, and decision on an completely equal footing with all other working animals without exception.`,
    options: ['True', 'False'],
    correctIndex: isUtopianEarly ? 0 : 1,
    explanation: isUtopianEarly
      ? `True. The foundational principles of Animalism established in Chapters 1–2 explicitly forbid animals from resembling Man or dominating one another.`
      : `False. By Chapter ${activeCh.number} ("${activeCh.title}"), the pigs have increasingly claimed special privileges and authority under the guise of "brainwork" and security (Equality Index: ${activeCh.equalityIndex}%).`,
    citationSectionId: `${activeCh.id}-s2`,
  });

  // 3. Character Identification Question (Filtered to characters appearing up to maxCh)
  const targetChar =
    bundle.relevantCharacters.find((c) => c.id === 'boxer') ??
    bundle.relevantCharacters[0];
  const distractorChars = ['Napoleon', 'Snowball', 'Squealer', 'Benjamin'].filter(
    (name) => name.toLowerCase() !== targetChar.name.toLowerCase()
  );
  const charOptions = [targetChar.name, ...distractorChars.slice(0, 3)];

  questions.push({
    id: `quiz-char-ch${activeCh.number}`,
    type: 'character-identification',
    chapterNumber: activeCh.number,
    difficulty,
    prompt: `Which character is known for the signature maxim "${targetChar.signatureQuote}" and is described as: "${targetChar.introduction}"?`,
    options: charOptions,
    correctIndex: 0,
    explanation: `${targetChar.name} (${targetChar.title}) embodies ${targetChar.roleInNovel}`,
    citationSectionId: `${activeCh.id}-s1`,
  });

  // 4. Event Ordering Question (Within permitted chapters)
  const chEvents =
    activeCh.keyEvents.length >= 3
      ? activeCh.keyEvents.slice(0, 3)
      : [
          bundle.permittedChaptersSummary[0]?.keyEvents[0] ??
            'Old Major delivers his speech in the Big Barn',
          activeCh.keyEvents[0] ?? 'The animals organize the work of the farm',
          activeCh.keyEvents[1] ??
            'The leadership announces new arrangements for the harvest',
        ];
  const correctSequence = `${chEvents[0]} → ${chEvents[1]} → ${chEvents[2]}`;
  const scrambled1 = `${chEvents[2]} → ${chEvents[0]} → ${chEvents[1]}`;
  const scrambled2 = `${chEvents[1]} → ${chEvents[2]} → ${chEvents[0]}`;
  const scrambled3 = `${chEvents[2]} → ${chEvents[1]} → ${chEvents[0]}`;

  questions.push({
    id: `quiz-order-ch${activeCh.number}`,
    type: 'event-ordering',
    chapterNumber: activeCh.number,
    difficulty,
    prompt: `Select the correct chronological order of events as they unfold in Chapter ${activeCh.number} ("${activeCh.title}"):`,
    options: [correctSequence, scrambled1, scrambled2, scrambled3],
    correctIndex: 0,
    explanation: `In Chapter ${activeCh.number}, the narrative progresses from "${chEvents[0]}" to "${chEvents[1]}", culminating in "${chEvents[2]}".`,
    citationSectionId: `${activeCh.id}-s2`,
  });

  // 5. Short-Answer Comprehension Question (with guided options + model answer)
  questions.push({
    id: `quiz-short-ch${activeCh.number}`,
    type: 'short-answer',
    chapterNumber: activeCh.number,
    difficulty,
    prompt: `Short-Answer Check: Why are the pigs able to persuade the other animals to accept their decisions in Chapter ${activeCh.number}?`,
    options: [
      'Through their monopoly on literacy, Squealer’s persuasive rhetoric, and the constant threat of Mr. Jones returning',
      'Because every animal on the farm holds a university degree in agricultural science',
      'Because Mr. Pilkington pays the animals weekly wages in gold coins',
      'Because the animals prefer not to harvest any crops at all',
    ],
    correctIndex: 0,
    sampleAnswer: `The pigs leverage their superior literacy, Squealer's manipulation of statistics and fear ("Surely you do not want Jones back?"), and the working animals' trusting loyalty.`,
    explanation: `Orwell demonstrates throughout Chapters ${minCh}–${maxCh} that control over language, literacy, and fear of the past ("Jones returning") enables the pigs to manufacture consent.`,
    citationSectionId: `${activeCh.id}-s3`,
  });

  // 6. Analytical / Thematic Question (Symbolism & Allegory within boundary)
  questions.push({
    id: `quiz-analytical-ch${activeCh.number}`,
    type: 'analytical',
    chapterNumber: activeCh.number,
    difficulty,
    prompt: `Analytical Question (${difficulty.toUpperCase()}): What deeper literary or allegorical point is George Orwell illustrating in Chapter ${activeCh.number} ("${activeCh.title}")?`,
    options: [
      activeCh.symbolismAnalysis,
      'A purely technical manual on 20th-century English pasture rotation with no political subtext',
      'An argument that aristocratic human farmers were flawless stewards of animal welfare',
      'A celebration of unbridled industrial pollution over rural life',
    ],
    correctIndex: 0,
    sampleAnswer: activeCh.symbolismAnalysis,
    explanation: `Literary Interpretation: ${activeCh.symbolismAnalysis}`,
    citationSectionId: `${activeCh.id}-s4`,
  });

  const count = Math.max(3, Math.min(6, req.questionCount ?? 6));

  return {
    responseSource: status.provider,
    modelName: status.modelName,
    difficulty,
    spoilerBoundary: bundle.spoilerBoundary,
    questions: questions.slice(0, count),
  };
}