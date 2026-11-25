import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  X,
  Send,
  ShieldCheck,
  BookOpen,
  Compass,
  Users,
  MessageCircle,
  Eye,
  GitBranch,
  HelpCircle,
  Scale,
  Award,
  RotateCcw,
  Copy,
  Check,
  Plus,
  Trash2,
  Edit3,
  ChevronDown,
  ChevronRight,
  Cpu,
  AlertTriangle,
  Play,
  MapPin,
  FileText,
} from 'lucide-react';
import { useCompanionStore } from '@/store/useCompanionStore';
import { useStoryStore } from '@/store/useStoryStore';
import { CHARACTERS_DATA } from '@/data/charactersData';
import { CHAPTERS } from '@/data/chapters';
import {
  CompanionFeatureMode,
  ReadingScopeMode,
  ValidatedCompanionAction,
  QuizDifficulty,
} from '@/types/companion';
import { dispatchCompanionAction } from '@/services/actionDispatcher';

const FEATURE_TABS: Array<{
  id: CompanionFeatureMode;
  label: string;
  icon: React.FC<{ className?: string }>;
  placeholder: string;
}> = [
  {
    id: 'ask',
    label: 'Ask Book',
    icon: BookOpen,
    placeholder: 'Ask anything about the plot, themes, or commandments...',
  },
  {
    id: 'explain-passage',
    label: 'Explain Scene',
    icon: FileText,
    placeholder: 'Paste a quote or ask to explain the current chapter scene...',
  },
  {
    id: 'character-explorer',
    label: 'Characters',
    icon: Users,
    placeholder: 'Ask for a deep profile on any character in the farm...',
  },
  {
    id: 'character-chat',
    label: 'Character Chat',
    icon: MessageCircle,
    placeholder: 'Speak directly with the selected character...',
  },
  {
    id: 'symbolism',
    label: 'Symbolism',
    icon: Eye,
    placeholder: 'Ask about hidden meanings, allegory, or historical parallels...',
  },
  {
    id: 'timeline',
    label: 'Timeline',
    icon: GitBranch,
    placeholder: 'Trace the cause-and-effect chain of events...',
  },
  {
    id: 'what-if',
    label: 'What-If',
    icon: HelpCircle,
    placeholder: 'What if Snowball had not been expelled? Explore a scenario...',
  },
  {
    id: 'comparison',
    label: 'Compare',
    icon: Scale,
    placeholder: 'Compare these two characters across leadership and beliefs...',
  },
  {
    id: 'quiz',
    label: 'Quiz Lab',
    icon: Award,
    placeholder: 'Test your comprehension of the permitted chapters...',
  },
];

/**
 * Lightweight, safe Markdown renderer for structured literary explanations.
 */
const FormattedLiteraryMarkdown: React.FC<{
  content: string;
  isParchment: boolean;
}> = ({ content, isParchment }) => {
  const lines = content.split('\n');

  const formatInline = (text: string): React.ReactNode[] => {
    const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong
            key={idx}
            className={
              isParchment ? 'font-bold text-[#1f160f]' : 'font-semibold text-amber-200'
            }
          >
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('*') && part.endsWith('*')) {
        return (
          <em key={idx} className="italic">
            {part.slice(1, -1)}
          </em>
        );
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code
            key={idx}
            className={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
              isParchment
                ? 'bg-[#e6d5b8] text-[#7c2d12]'
                : 'bg-stone-800 text-amber-300'
            }`}
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      return part;
    });
  };

  return (
    <div className="space-y-2 text-xs leading-relaxed sm:text-[13px]">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-1" />;

        if (line.startsWith('### ')) {
          return (
            <h4
              key={idx}
              className={`mt-3 font-serif text-sm font-bold tracking-wide ${
                isParchment ? 'text-[#7c2d12]' : 'text-amber-300'
              }`}
            >
              {formatInline(line.slice(4))}
            </h4>
          );
        }

        if (line.startsWith('#### ')) {
          return (
            <h5
              key={idx}
              className={`mt-2.5 font-serif text-xs font-bold uppercase tracking-wider ${
                isParchment ? 'text-[#5c4938]' : 'text-stone-300'
              }`}
            >
              {formatInline(line.slice(5))}
            </h5>
          );
        }

        if (line.startsWith('> ')) {
          return (
            <blockquote
              key={idx}
              className={`border-l-2 pl-3 font-serif italic ${
                isParchment
                  ? 'border-[#8c3b1b] bg-[#e6d5b8]/45 py-1 pr-2 text-[#3d2e20]'
                  : 'border-amber-500/60 bg-stone-950/50 py-1 pr-2 text-stone-300'
              }`}
            >
              {formatInline(line.slice(2))}
            </blockquote>
          );
        }

        if (line.startsWith('- ')) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span
                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                  isParchment ? 'bg-[#8c3b1b]' : 'bg-amber-400'
                }`}
              />
              <div className="flex-1">{formatInline(line.slice(2))}</div>
            </div>
          );
        }

        return <p key={idx}>{formatInline(line)}</p>;
      })}
    </div>
  );
};

export const AIReadingCompanionDrawer: React.FC = () => {
  const navigate = useNavigate();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const isOpen = useCompanionStore((s) => s.isOpen);
  const readingMode = useCompanionStore((s) => s.readingMode);
  const featureMode = useCompanionStore((s) => s.featureMode);
  const selectedCharacterId = useCompanionStore((s) => s.selectedCharacterId);
  const comparisonPair = useCompanionStore((s) => s.comparisonPair);
  const selectedPassage = useCompanionStore((s) => s.selectedPassage);
  const sessions = useCompanionStore((s) => s.sessions);
  const activeSessionId = useCompanionStore((s) => s.activeSessionId);
  const isLoading = useCompanionStore((s) => s.isLoading);
  const error = useCompanionStore((s) => s.error);
  const providerStatus = useCompanionStore((s) => s.providerStatus);

  const quizDifficulty = useCompanionStore((s) => s.quizDifficulty);
  const quizQuestions = useCompanionStore((s) => s.quizQuestions);
  const quizUserAnswers = useCompanionStore((s) => s.quizUserAnswers);
  const quizSubmitted = useCompanionStore((s) => s.quizSubmitted);
  const isQuizLoading = useCompanionStore((s) => s.isQuizLoading);

  const closeCompanion = useCompanionStore((s) => s.closeCompanion);
  const setReadingMode = useCompanionStore((s) => s.setReadingMode);
  const setFeatureMode = useCompanionStore((s) => s.setFeatureMode);
  const setSelectedCharacterId = useCompanionStore(
    (s) => s.setSelectedCharacterId
  );
  const setComparisonPair = useCompanionStore((s) => s.setComparisonPair);
  const setSelectedPassage = useCompanionStore((s) => s.setSelectedPassage);
  const checkProviderHealth = useCompanionStore((s) => s.checkProviderHealth);
  const createNewSession = useCompanionStore((s) => s.createNewSession);
  const selectSession = useCompanionStore((s) => s.selectSession);
  const renameSession = useCompanionStore((s) => s.renameSession);
  const deleteSession = useCompanionStore((s) => s.deleteSession);
  const clearActiveSessionMessages = useCompanionStore(
    (s) => s.clearActiveSessionMessages
  );
  const sendMessage = useCompanionStore((s) => s.sendMessage);
  const regenerateLastResponse = useCompanionStore(
    (s) => s.regenerateLastResponse
  );
  const setQuizDifficulty = useCompanionStore((s) => s.setQuizDifficulty);
  const generateQuiz = useCompanionStore((s) => s.generateQuiz);
  const selectQuizOption = useCompanionStore((s) => s.selectQuizOption);
  const submitQuizAnswers = useCompanionStore((s) => s.submitQuizAnswers);

  const currentChapterNumber = useStoryStore((s) => s.currentChapterNumber);
  const paperTheme = useStoryStore((s) => s.paperTheme);

  const [inputText, setInputText] = useState('');
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [expandedCitations, setExpandedCitations] = useState<
    Record<string, boolean>
  >({});
  const [isRenamingSession, setIsRenamingSession] = useState(false);
  const [renameDraft, setRenameDraft] = useState('');

  const isParchment = paperTheme === 'parchment';
  const currentChapterObj =
    CHAPTERS.find((c) => c.number === currentChapterNumber) ?? CHAPTERS[0];

  const activeSession =
    sessions.find((s) => s.id === activeSessionId) ?? sessions[0];

  useEffect(() => {
    if (isOpen && !providerStatus) {
      void checkProviderHealth();
    }
  }, [isOpen, providerStatus, checkProviderHealth]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, activeSession?.messages.length, isLoading]);

  if (!isOpen) return null;

  const activeTabConfig =
    FEATURE_TABS.find((t) => t.id === featureMode) ?? FEATURE_TABS[0];

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (isLoading) return;
    const text = inputText.trim();
    if (!text && featureMode !== 'explain-passage') return;
    setInputText('');
    await sendMessage(text);
  };

  const handleCopyMessage = async (msgId: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMsgId(msgId);
      setTimeout(() => setCopiedMsgId(null), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleActionClick = (action: ValidatedCompanionAction) => {
    dispatchCompanionAction(action, navigate);
  };

  const handleQuickCharacterProfile = (charId: string) => {
    setSelectedCharacterId(charId);
    const charObj = CHARACTERS_DATA.find((c) => c.id === charId);
    if (!charObj) return;
    void sendMessage(
      `Provide a comprehensive character profile and textual analysis of ${charObj.name} (${charObj.title}) up to Chapter ${
        readingMode === 'full-book' ? 10 : currentChapterNumber
      }.`,
      'character-explorer'
    );
  };

  const handleRunCharacterComparison = () => {
    const first = CHARACTERS_DATA.find((c) => c.id === comparisonPair[0]);
    const second = CHARACTERS_DATA.find((c) => c.id === comparisonPair[1]);
    if (!first || !second) return;
    void sendMessage(
      `Compare ${first.name} and ${second.name} across personality, leadership methods, beliefs, key actions, and symbolic significance.`,
      'comparison'
    );
  };

  const handleStartRename = () => {
    if (!activeSession) return;
    setRenameDraft(activeSession.title);
    setIsRenamingSession(true);
  };

  const handleSaveRename = () => {
    if (activeSession && renameDraft.trim()) {
      renameSession(activeSession.id, renameDraft.trim());
    }
    setIsRenamingSession(false);
  };

  const quizScore = quizQuestions.reduce((acc, q) => {
    return quizUserAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs animate-fade-in">
      {/* Backdrop click to close */}
      <div
        className="flex-1"
        onClick={closeCompanion}
        aria-hidden="true"
      />

      {/* Slide-over Companion Panel */}
      <aside
        aria-label="The Reading Companion"
        className={`relative flex h-full w-full flex-col border-l shadow-2xl sm:w-[480px] md:w-[540px] ${
          isParchment
            ? 'border-[#c5ab7c] bg-[#f6eee0] text-[#2b2118]'
            : 'border-stone-800 bg-stone-950 text-stone-100'
        }`}
      >
        {/* 1. Identity & Engine Status Header */}
        <header
          className={`border-b px-4 py-3 ${
            isParchment
              ? 'border-[#d6c29d] bg-[#efe3ce]'
              : 'border-stone-800/90 bg-stone-900/90'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                  isParchment
                    ? 'border-[#b99b6b] bg-[#e6d5b8] text-[#7c2d12]'
                    : 'border-amber-500/35 bg-amber-500/15 text-amber-300'
                }`}
              >
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-serif text-base font-bold tracking-wide">
                    The Reading Companion
                  </h2>
                  <span
                    title={
                      providerStatus?.liveLlmConfigured
                        ? `Connected to live LLM (${providerStatus.modelName})`
                        : 'Running in Offline Fallback Mode using the Deterministic Literary Synthesizer over local book data.'
                    }
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                      providerStatus?.liveLlmConfigured
                        ? isParchment
                          ? 'border-emerald-800/30 bg-emerald-900/10 text-emerald-900'
                          : 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                        : isParchment
                        ? 'border-[#b99b6b] bg-[#e6d5b8] text-[#5c4938]'
                        : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                    }`}
                  >
                    <Cpu className="h-2.5 w-2.5" />
                    {providerStatus?.liveLlmConfigured
                      ? `Live AI (${providerStatus.modelName})`
                      : 'Deterministic Synthesizer (Fallback Mode)'}
                  </span>
                </div>
                <p
                  className={`font-serif text-[11px] italic ${
                    isParchment ? 'text-[#5c4938]' : 'text-stone-400'
                  }`}
                >
                  “Every story has another layer. Let’s discover it.”
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={closeCompanion}
              aria-label="Close The Reading Companion"
              className={`rounded-xl p-1.5 transition-colors ${
                isParchment
                  ? 'text-[#5c4938] hover:bg-[#e6d5b8]'
                  : 'text-stone-400 hover:bg-stone-800 hover:text-stone-100'
              }`}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* 2. Reading Mode / Spoiler Scope Bar */}
          <div className="mt-3 flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span
                className={`font-semibold uppercase tracking-wider ${
                  isParchment ? 'text-[#5c4938]' : 'text-stone-400'
                }`}
              >
                Spoiler Scope · Active Ch. {currentChapterNumber} ({currentChapterObj.title})
              </span>
              <span
                className={`inline-flex items-center gap-1 text-[10px] font-medium ${
                  readingMode === 'full-book'
                    ? isParchment
                      ? 'text-red-800'
                      : 'text-rose-400'
                    : isParchment
                    ? 'text-emerald-800'
                    : 'text-emerald-400'
                }`}
              >
                <ShieldCheck className="h-3 w-3" />
                {readingMode === 'spoiler-free'
                  ? `Ch. 1–${currentChapterNumber} Protected`
                  : readingMode === 'current-chapter'
                  ? `Ch. ${currentChapterNumber} Isolated`
                  : 'All 10 Chapters Unlocked'}
              </span>
            </div>

            <div
              className={`grid grid-cols-3 gap-1 rounded-xl border p-1 ${
                isParchment
                  ? 'border-[#ccb68e] bg-[#e6d5b8]/60'
                  : 'border-stone-800 bg-stone-950/80'
              }`}
            >
              {(
                [
                  {
                    id: 'spoiler-free',
                    label: `Spoiler-Free (1–${currentChapterNumber})`,
                  },
                  {
                    id: 'current-chapter',
                    label: `Ch. ${currentChapterNumber} Only`,
                  },
                  {
                    id: 'full-book',
                    label: 'Full Book (1–10)',
                  },
                ] as Array<{ id: ReadingScopeMode; label: string }>
              ).map((m) => {
                const active = readingMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setReadingMode(m.id)}
                    className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition-all ${
                      active
                        ? m.id === 'full-book'
                          ? 'bg-rose-600 text-white shadow-xs'
                          : 'bg-amber-600 text-white shadow-xs'
                        : isParchment
                        ? 'text-[#5c4938] hover:bg-[#dec9a4]'
                        : 'text-stone-400 hover:bg-stone-800 hover:text-stone-200'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Feature Mode Navigation Pills */}
          <div className="mt-2.5 flex items-center gap-1 overflow-x-auto pb-1 no-scrollbar">
            {FEATURE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = featureMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFeatureMode(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[11px] font-medium transition-all ${
                    isActive
                      ? isParchment
                        ? 'border-[#8c3b1b] bg-[#8c3b1b] text-white shadow-xs'
                        : 'border-amber-500/60 bg-amber-500/20 text-amber-200'
                      : isParchment
                      ? 'border-[#d6c29d] bg-[#f6eee0] text-[#5c4938] hover:bg-[#e6d5b8]'
                      : 'border-stone-800 bg-stone-900 text-stone-400 hover:border-stone-700 hover:text-stone-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* 4. Contextual Sub-Toolbar (Session Manager, Character Picker, Comparison Picker) */}
        {featureMode !== 'quiz' && (
          <div
            className={`border-b px-4 py-2 text-xs ${
              isParchment
                ? 'border-[#d6c29d] bg-[#ede0c8]/70'
                : 'border-stone-800/80 bg-stone-900/50'
            }`}
          >
            {/* Conversation Session Switcher & Controls */}
            <div className="flex items-center justify-between gap-2">
              {isRenamingSession ? (
                <div className="flex flex-1 items-center gap-1.5">
                  <input
                    type="text"
                    value={renameDraft}
                    onChange={(e) => setRenameDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSaveRename();
                      if (e.key === 'Escape') setIsRenamingSession(false);
                    }}
                    className={`flex-1 rounded-lg border px-2 py-1 text-xs ${
                      isParchment
                        ? 'border-[#b99b6b] bg-white text-[#2b2118]'
                        : 'border-stone-700 bg-stone-950 text-stone-100'
                    }`}
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={handleSaveRename}
                    className="rounded-lg bg-amber-600 px-2 py-1 text-[11px] font-semibold text-white"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <select
                  aria-label="Select conversation thread"
                  value={activeSession?.id ?? ''}
                  onChange={(e) => selectSession(e.target.value)}
                  className={`max-w-[230px] truncate rounded-lg border px-2 py-1 text-[11px] font-medium ${
                    isParchment
                      ? 'border-[#c5ab7c] bg-[#f6eee0] text-[#2b2118]'
                      : 'border-stone-800 bg-stone-950 text-stone-200'
                  }`}
                >
                  {sessions.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.threadType === 'character' ? '🎭 ' : '📖 '}
                      {s.title} ({s.messages.length})
                    </option>
                  ))}
                </select>
              )}

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => createNewSession()}
                  title="Start New Conversation"
                  className={`rounded-lg p-1.5 transition-colors ${
                    isParchment
                      ? 'text-[#5c4938] hover:bg-[#dec9a4]'
                      : 'text-stone-400 hover:bg-stone-800 hover:text-stone-200'
                  }`}
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleStartRename}
                  title="Rename Thread"
                  className={`rounded-lg p-1.5 transition-colors ${
                    isParchment
                      ? 'text-[#5c4938] hover:bg-[#dec9a4]'
                      : 'text-stone-400 hover:bg-stone-800 hover:text-stone-200'
                  }`}
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={clearActiveSessionMessages}
                  title="Clear Messages in Current Thread"
                  className={`rounded-lg p-1.5 transition-colors ${
                    isParchment
                      ? 'text-[#5c4938] hover:bg-[#dec9a4]'
                      : 'text-stone-400 hover:bg-stone-800 hover:text-stone-200'
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                {sessions.length > 1 && activeSession && (
                  <button
                    type="button"
                    onClick={() => deleteSession(activeSession.id)}
                    title="Delete Thread"
                    className="rounded-lg p-1.5 text-rose-400 transition-colors hover:bg-rose-500/15"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Character Selector for Character Explorer or Character Chat */}
            {(featureMode === 'character-chat' ||
              featureMode === 'character-explorer') && (
              <div className="mt-2 flex flex-col gap-1.5">
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                  {CHARACTERS_DATA.map((char) => {
                    const isSelected = selectedCharacterId === char.id;
                    return (
                      <button
                        key={char.id}
                        type="button"
                        onClick={() =>
                          featureMode === 'character-explorer'
                            ? handleQuickCharacterProfile(char.id)
                            : setSelectedCharacterId(char.id)
                        }
                        className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all ${
                          isSelected
                            ? 'border-amber-500 bg-amber-600 text-white'
                            : isParchment
                            ? 'border-[#c5ab7c] bg-[#f6eee0] text-[#4a3a2a] hover:bg-[#e6d5b8]'
                            : 'border-stone-800 bg-stone-950 text-stone-300 hover:border-stone-700'
                        }`}
                      >
                        {char.name}
                      </button>
                    );
                  })}
                </div>
                {featureMode === 'character-chat' && (
                  <div
                    className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[10px] ${
                      isParchment
                        ? 'border-[#c5ab7c] bg-[#e6d5b8]/60 text-[#5c4938]'
                        : 'border-amber-500/25 bg-amber-500/10 text-amber-200/90'
                    }`}
                  >
                    <AlertTriangle className="h-3 w-3 shrink-0" />
                    <span>
                      <strong>Fictional Literary Persona:</strong> Speaking as{' '}
                      {CHARACTERS_DATA.find((c) => c.id === selectedCharacterId)
                        ?.name ?? 'Character'}{' '}
                      using only events up to your permitted chapter range.
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Character Comparison Selector */}
            {featureMode === 'comparison' && (
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <select
                  aria-label="First character to compare"
                  value={comparisonPair[0]}
                  onChange={(e) =>
                    setComparisonPair([e.target.value, comparisonPair[1]])
                  }
                  className={`rounded-lg border px-2 py-1 text-xs ${
                    isParchment
                      ? 'border-[#b99b6b] bg-[#f6eee0] text-[#2b2118]'
                      : 'border-stone-700 bg-stone-950 text-stone-200'
                  }`}
                >
                  {CHARACTERS_DATA.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <span className="text-[11px] font-bold uppercase opacity-70">
                  vs.
                </span>
                <select
                  aria-label="Second character to compare"
                  value={comparisonPair[1]}
                  onChange={(e) =>
                    setComparisonPair([comparisonPair[0], e.target.value])
                  }
                  className={`rounded-lg border px-2 py-1 text-xs ${
                    isParchment
                      ? 'border-[#b99b6b] bg-[#f6eee0] text-[#2b2118]'
                      : 'border-stone-700 bg-stone-950 text-stone-200'
                  }`}
                >
                  {CHARACTERS_DATA.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleRunCharacterComparison}
                  className="ml-auto inline-flex items-center gap-1 rounded-lg bg-amber-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-amber-500"
                >
                  <Scale className="h-3 w-3" />
                  Compare Now
                </button>
              </div>
            )}

            {/* Selected Passage Banner if attached */}
            {selectedPassage && (
              <div
                className={`mt-2 flex items-start justify-between gap-2 rounded-xl border p-2 ${
                  isParchment
                    ? 'border-[#b99b6b] bg-[#e6d5b8]/70 text-[#2b2118]'
                    : 'border-amber-500/30 bg-stone-950/90 text-stone-200'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-amber-500">
                    Active Passage · Ch. {selectedPassage.chapterNumber} (
                    {selectedPassage.sectionHeading})
                  </div>
                  <p className="line-clamp-2 font-serif text-[11px] italic opacity-90">
                    “{selectedPassage.text}”
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPassage(null)}
                  aria-label="Clear selected passage"
                  className="rounded p-0.5 opacity-70 hover:opacity-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* 5. Main Body: Either Quiz Lab or Conversational Stream */}
        {featureMode === 'quiz' ? (
          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            <div
              className={`rounded-2xl border p-4 ${
                isParchment
                  ? 'border-[#c5ab7c] bg-[#ede0c8]/80'
                  : 'border-stone-800 bg-stone-900/80'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-sm font-bold">
                    Spoiler-Safe Comprehension & Analytical Quiz
                  </h3>
                  <p
                    className={`text-[11px] ${
                      isParchment ? 'text-[#5c4938]' : 'text-stone-400'
                    }`}
                  >
                    Questions strictly bounded by your active Reading Mode (
                    {readingMode === 'spoiler-free'
                      ? `Chapters 1–${currentChapterNumber}`
                      : readingMode === 'current-chapter'
                      ? `Chapter ${currentChapterNumber} Only`
                      : 'Chapters 1–10'}
                    ).
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  {(['easy', 'medium', 'hard'] as QuizDifficulty[]).map(
                    (diff) => (
                      <button
                        key={diff}
                        type="button"
                        onClick={() => setQuizDifficulty(diff)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold uppercase ${
                          quizDifficulty === diff
                            ? 'bg-amber-600 text-white'
                            : isParchment
                            ? 'bg-[#dfd0b5] text-[#4a3a2a]'
                            : 'bg-stone-800 text-stone-400'
                        }`}
                      >
                        {diff}
                      </button>
                    )
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => void generateQuiz()}
                disabled={isQuizLoading}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-amber-500 disabled:opacity-50"
              >
                <Award className="h-4 w-4" />
                {isQuizLoading
                  ? 'Generating Spoiler-Checked Questions...'
                  : quizQuestions.length > 0
                  ? `Regenerate Ch. ${currentChapterNumber} Quiz (${quizDifficulty.toUpperCase()})`
                  : `Generate Ch. ${currentChapterNumber} Quiz (${quizDifficulty.toUpperCase()})`}
              </button>
            </div>

            {quizQuestions.length > 0 && (
              <div className="space-y-4">
                {quizQuestions.map((q, qIdx) => {
                  const selectedIdx = quizUserAnswers[q.id];
                  return (
                    <div
                      key={q.id}
                      className={`rounded-2xl border p-4 ${
                        isParchment
                          ? 'border-[#c5ab7c] bg-[#faf3e6]'
                          : 'border-stone-800 bg-stone-900/60'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-amber-500">
                        <span>
                          Question {qIdx + 1} · {q.type.replace('-', ' ')}
                        </span>
                        <span>Chapter {q.chapterNumber}</span>
                      </div>
                      <p className="mt-1.5 font-serif text-xs font-semibold sm:text-sm">
                        {q.prompt}
                      </p>

                      <div className="mt-3 space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isChosen = selectedIdx === optIdx;
                          const isCorrect = q.correctIndex === optIdx;
                          let optionStyle = isParchment
                            ? 'border-[#d6c29d] bg-[#f6eee0] hover:bg-[#e6d5b8]'
                            : 'border-stone-800 bg-stone-950 hover:border-stone-700';

                          if (quizSubmitted) {
                            if (isCorrect) {
                              optionStyle =
                                'border-emerald-500/70 bg-emerald-500/15 text-emerald-400 font-semibold';
                            } else if (isChosen && !isCorrect) {
                              optionStyle =
                                'border-rose-500/70 bg-rose-500/15 text-rose-400';
                            }
                          } else if (isChosen) {
                            optionStyle =
                              'border-amber-500 bg-amber-500/20 font-semibold';
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() => selectQuizOption(q.id, optIdx)}
                              className={`flex w-full items-start gap-2.5 rounded-xl border p-2.5 text-left text-xs transition-all ${optionStyle}`}
                            >
                              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-current text-[10px]">
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span className="flex-1">{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && (
                        <div
                          className={`mt-3 rounded-xl border p-2.5 text-xs ${
                            isParchment
                              ? 'border-[#b99b6b] bg-[#e6d5b8]/60 text-[#2b2118]'
                              : 'border-stone-700 bg-stone-950/90 text-stone-300'
                          }`}
                        >
                          <p className="font-semibold text-amber-500">
                            Literary Explanation:
                          </p>
                          <p className="mt-0.5">{q.explanation}</p>
                        </div>
                      )}
                    </div>
                  );
                })}

                {!quizSubmitted ? (
                  <button
                    type="button"
                    onClick={submitQuizAnswers}
                    disabled={
                      Object.keys(quizUserAnswers).length < quizQuestions.length
                    }
                    className="w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-emerald-500 disabled:opacity-40"
                  >
                    Submit Quiz Answers ({Object.keys(quizUserAnswers).length}/
                    {quizQuestions.length} Answered)
                  </button>
                ) : (
                  <div
                    className={`rounded-2xl border p-4 text-center ${
                      isParchment
                        ? 'border-[#8c3b1b] bg-[#e6d5b8]'
                        : 'border-amber-500/40 bg-amber-500/10'
                    }`}
                  >
                    <p className="font-serif text-base font-bold">
                      Quiz Score: {quizScore} / {quizQuestions.length}
                    </p>
                    <p className="mt-1 text-xs opacity-80">
                      {quizScore === quizQuestions.length
                        ? 'Comrade of the First Order! You have mastered this chapter.'
                        : 'Review the explanations above or ask The Reading Companion for deeper context.'}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {/* Empty State / Quick Starters */}
            {(!activeSession || activeSession.messages.length === 0) && (
              <div className="space-y-4 py-2">
                <div
                  className={`rounded-2xl border p-4 ${
                    isParchment
                      ? 'border-[#c5ab7c] bg-[#ede0c8]/80'
                      : 'border-stone-800 bg-stone-900/70'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-500">
                    <Compass className="h-4 w-4" />
                    Chapter {currentChapterNumber}: {currentChapterObj.title}
                  </div>
                  <p className="mt-1.5 font-serif text-xs leading-relaxed opacity-90">
                    {currentChapterObj.contextualIntro}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {[
                      `Summarize the key events and themes of Chapter ${currentChapterNumber}`,
                      `How does power shift on the farm in Chapter ${currentChapterNumber}?`,
                      `What hidden historical symbolism appears in Chapter ${currentChapterNumber}?`,
                      `What happens to Boxer at the end?`,
                    ].map((starter, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => void sendMessage(starter)}
                        className={`rounded-xl border px-3 py-1.5 text-left text-[11px] font-medium transition-all ${
                          isParchment
                            ? 'border-[#b99b6b] bg-[#f6eee0] text-[#2b2118] hover:bg-[#e6d5b8]'
                            : 'border-stone-700 bg-stone-950 text-stone-300 hover:border-amber-500/50 hover:text-amber-200'
                        }`}
                      >
                        “{starter}”
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Conversation Messages */}
            {activeSession?.messages.map((msg) => {
              const isUser = msg.role === 'user';
              const showCitations = !!expandedCitations[msg.id];

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    isUser ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[94%] rounded-2xl border p-3.5 shadow-sm ${
                      isUser
                        ? isParchment
                          ? 'border-[#8c3b1b] bg-[#8c3b1b] text-white'
                          : 'border-amber-500/40 bg-amber-600/20 text-amber-50'
                        : isParchment
                        ? 'border-[#c5ab7c] bg-[#faf3e6] text-[#2b2118]'
                        : 'border-stone-800 bg-stone-900/90 text-stone-100'
                    }`}
                  >
                    {/* Persona Banner if in-character */}
                    {!isUser && msg.characterPersona && (
                      <div
                        className={`mb-2.5 flex items-center justify-between gap-2 border-b pb-2 ${
                          isParchment
                            ? 'border-[#d6c29d]'
                            : 'border-stone-800'
                        }`}
                      >
                        <div>
                          <span className="font-serif text-xs font-bold text-amber-500">
                            🎭 {msg.characterPersona.name} (
                            {msg.characterPersona.title})
                          </span>
                          <p className="text-[10px] opacity-75">
                            {msg.characterPersona.disclaimer}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Quoted Passage Snapshot on User Message */}
                    {isUser && msg.passageSnapshot && (
                      <div className="mb-2 rounded-lg border border-white/20 bg-black/20 p-2 font-serif text-[11px] italic">
                        “{msg.passageSnapshot.text.slice(0, 180)}
                        {msg.passageSnapshot.text.length > 180 ? '...' : ''}”
                      </div>
                    )}

                    {/* Message Body */}
                    {isUser ? (
                      <p className="text-xs leading-relaxed">{msg.content}</p>
                    ) : (
                      <FormattedLiteraryMarkdown
                        content={msg.content}
                        isParchment={isParchment}
                      />
                    )}

                    {/* Character Comparison Matrix Table */}
                    {!isUser && msg.comparisonMatrix && (
                      <div
                        className={`mt-3 overflow-hidden rounded-xl border ${
                          isParchment
                            ? 'border-[#b99b6b] bg-[#f6eee0]'
                            : 'border-stone-700 bg-stone-950'
                        }`}
                      >
                        <div
                          className={`border-b px-3 py-2 text-[11px] font-bold ${
                            isParchment
                              ? 'border-[#b99b6b] bg-[#e6d5b8]'
                              : 'border-stone-800 bg-stone-900 text-amber-300'
                          }`}
                        >
                          {msg.comparisonMatrix.firstCharacterName} vs.{' '}
                          {msg.comparisonMatrix.secondCharacterName} —{' '}
                          <span className="font-normal opacity-80">
                            {msg.comparisonMatrix.spoilerScopeNote}
                          </span>
                        </div>
                        <div className="divide-y divide-stone-800/40 text-[11px]">
                          {msg.comparisonMatrix.rows.map((row) => (
                            <div
                              key={row.dimension}
                              className="grid grid-cols-1 gap-1 p-2.5 sm:grid-cols-7"
                            >
                              <div className="font-bold text-amber-500 sm:col-span-2">
                                {row.dimension}
                              </div>
                              <div className="sm:col-span-2">
                                <span className="font-semibold opacity-75">
                                  {msg.comparisonMatrix?.firstCharacterName}:{' '}
                                </span>
                                {row.firstCharacterValue}
                              </div>
                              <div className="sm:col-span-3">
                                <span className="font-semibold opacity-75">
                                  {msg.comparisonMatrix?.secondCharacterName}:{' '}
                                </span>
                                {row.secondCharacterValue}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Validated 3D & Reader Action Chips */}
                    {!isUser &&
                      msg.suggestedActions &&
                      msg.suggestedActions.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-stone-700/30 pt-2.5">
                          {msg.suggestedActions.map((act, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handleActionClick(act)}
                              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                                isParchment
                                  ? 'border-[#8c3b1b]/40 bg-[#e6d5b8] text-[#7c2d12] hover:bg-[#d8c19a]'
                                  : 'border-amber-500/35 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
                              }`}
                            >
                              {act.type === 'PLAY_3D_CINEMATIC' ? (
                                <Play className="h-3 w-3" />
                              ) : act.type === 'NAVIGATE_CHAPTER_SECTION' ? (
                                <BookOpen className="h-3 w-3" />
                              ) : (
                                <MapPin className="h-3 w-3" />
                              )}
                              {act.label}
                            </button>
                          ))}
                        </div>
                      )}

                    {/* Citations Accordion + Copy / Regenerate Bar */}
                    {!isUser && (
                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-stone-700/25 pt-2 text-[10px]">
                        <div className="flex items-center gap-2">
                          {msg.citations && msg.citations.length > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedCitations((prev) => ({
                                  ...prev,
                                  [msg.id]: !prev[msg.id],
                                }))
                              }
                              className="inline-flex items-center gap-1 font-semibold text-amber-500 hover:underline"
                            >
                              {showCitations ? (
                                <ChevronDown className="h-3 w-3" />
                              ) : (
                                <ChevronRight className="h-3 w-3" />
                              )}
                              {msg.citations.length} Book Evidence Citations
                            </button>
                          )}
                          <span className="opacity-60">
                            {msg.responseSource === 'deterministic-fallback'
                              ? 'Local Book Synthesizer'
                              : msg.modelName}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              void handleCopyMessage(msg.id, msg.content)
                            }
                            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 opacity-75 hover:opacity-100"
                          >
                            {copiedMsgId === msg.id ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-400" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                Copy
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => void regenerateLastResponse()}
                            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 opacity-75 hover:opacity-100"
                          >
                            <RotateCcw className="h-3 w-3" />
                            Regenerate
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Expanded Book Citations */}
                    {!isUser &&
                      showCitations &&
                      msg.citations &&
                      msg.citations.length > 0 && (
                        <div className="mt-2 space-y-1.5">
                          {msg.citations.map((cit, cIdx) => (
                            <div
                              key={cIdx}
                              className={`rounded-lg border p-2 text-[11px] ${
                                isParchment
                                  ? 'border-[#c5ab7c] bg-[#efe3ce]'
                                  : 'border-stone-800 bg-stone-950'
                              }`}
                            >
                              <div className="flex items-center justify-between font-semibold text-amber-500">
                                <span>
                                  Ch. {cit.chapterNumber}: {cit.chapterTitle} —{' '}
                                  {cit.sectionHeading} (¶{cit.paragraphNumber})
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleActionClick({
                                      type: 'NAVIGATE_CHAPTER_SECTION',
                                      label: 'Jump to text',
                                      chapterNumber: cit.chapterNumber,
                                      sectionId: cit.sectionId,
                                    })
                                  }
                                  className="underline"
                                >
                                  Open in Reader
                                </button>
                              </div>
                              <p className="mt-1 font-serif italic opacity-85">
                                “{cit.quoteSnippet}”
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                  </div>

                  {/* Follow-Up Question Chips on the latest assistant message */}
                  {!isUser &&
                    msg.followUpQuestions &&
                    msg.followUpQuestions.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {msg.followUpQuestions.map((fq, fqIdx) => (
                          <button
                            key={fqIdx}
                            type="button"
                            onClick={() => void sendMessage(fq)}
                            className={`rounded-xl border px-2.5 py-1 text-left text-[11px] transition-colors ${
                              isParchment
                                ? 'border-[#c5ab7c] bg-[#efe3ce] text-[#4a3a2a] hover:bg-[#e6d5b8]'
                                : 'border-stone-800 bg-stone-900 text-stone-300 hover:border-amber-500/40 hover:text-amber-200'
                            }`}
                          >
                            ↪ {fq}
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              );
            })}

            {isLoading && (
              <div
                className={`rounded-2xl border p-3.5 text-xs ${
                  isParchment
                    ? 'border-[#c5ab7c] bg-[#faf3e6] text-[#5c4938]'
                    : 'border-stone-800 bg-stone-900 text-stone-400'
                }`}
              >
                <div className="flex items-center gap-2 font-serif italic">
                  <Sparkles className="h-4 w-4 animate-spin text-amber-500" />
                  Consulting textual evidence (Chapters{' '}
                  {readingMode === 'current-chapter'
                    ? currentChapterNumber
                    : `1–${
                        readingMode === 'full-book' ? 10 : currentChapterNumber
                      }`}
                  )...
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-300">
                {error}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}

        {/* 6. Input Composer Footer */}
        {featureMode !== 'quiz' && (
          <form
            onSubmit={(e) => void handleSend(e)}
            className={`border-t p-3 ${
              isParchment
                ? 'border-[#d6c29d] bg-[#efe3ce]'
                : 'border-stone-800 bg-stone-900/95'
            }`}
          >
            <div className="flex items-end gap-2">
              <textarea
                rows={2}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    void handleSend();
                  }
                }}
                placeholder={activeTabConfig.placeholder}
                className={`flex-1 resize-none rounded-xl border px-3 py-2 text-xs focus:outline-none ${
                  isParchment
                    ? 'border-[#b99b6b] bg-[#faf3e6] text-[#2b2118] placeholder-[#7a644e] focus:border-[#8c3b1b]'
                    : 'border-stone-700 bg-stone-950 text-stone-100 placeholder-stone-500 focus:border-amber-500'
                }`}
              />
              <button
                type="submit"
                disabled={
                  isLoading ||
                  (!inputText.trim() && featureMode !== 'explain-passage')
                }
                aria-label="Send message to The Reading Companion"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-600 text-white shadow-sm transition-colors hover:bg-amber-500 disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}
      </aside>
    </div>
  );
};
