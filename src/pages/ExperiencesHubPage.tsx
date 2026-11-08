import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Compass,
  BookOpen,
  ArrowRight,
  Film,
  Play,
  Sliders,
  Megaphone,
  Fan,
  Network,
  Award,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Scale,
} from 'lucide-react';
import { CHAPTERS } from '@/data/chapters';
import { FARM_ENVIRONMENT_PRESETS } from '@/data/farmStates';
import { CINEMATIC_EVENTS } from '@/data/cinematicEvents';
import { CHARACTERS_DATA } from '@/data/charactersData';
import {
  PROPAGANDA_CASES,
  PROPAGANDA_VERIFICATION_TASKS,
  WINDMILL_SIMULATOR_STAGES,
  QUIZ_ARENA_QUESTIONS,
} from '@/data/literaryExperiencesData';
import { useStoryStore } from '@/store/useStoryStore';
import { Button } from '@/components/ui/Button';

type ExperienceTab =
  | 'timeline'
  | 'propaganda'
  | 'windmill'
  | 'relationships'
  | 'quiz';

interface ExperiencesHubPageProps {
  feature: ExperienceTab;
}

const FEATURE_META: Record<
  ExperienceTab,
  { badge: string; title: string; subtitle: string; route: string }
> = {
  timeline: {
    badge: 'Interactive Ten-Chapter Chronology & 3D Cinematics',
    title: 'The Farm Timeline, Transformation & Cinematics',
    subtitle:
      'Track how Manor Farm transforms across ten chapters, inspect the Equality Index curve, and launch any of the 6 skippable 3D story events.',
    route: '/timeline',
  },
  propaganda: {
    badge: 'Linguistic Manipulation & Historical Revisionism',
    title: 'The Propaganda Room',
    subtitle:
      'Compare what actually occurred on the pasture (Left Column) with how Squealer and official propaganda presented it (Right Column), then test your eye in the Verification Activity.',
    route: '/propaganda',
  },
  windmill: {
    badge: 'Symbol of Hope, Quarry Labour & Exploitation',
    title: 'Interactive Windmill Simulator',
    subtitle:
      'Simulate the Windmill on the Knoll across its five historical phases—from Snowball’s electrical blueprints to gale collapse, dynamite destruction, and commercial corn-milling.',
    route: '/windmill',
  },
  relationships: {
    badge: 'Political Alliances, Coercion & Power Dynamics',
    title: 'Character Relationship Network',
    subtitle:
      'Click any character node in the interactive network graph to trace alliances, rivalries, propaganda manipulation, and human trade ties.',
    route: '/relationships',
  },
  quiz: {
    badge: 'Comprehensive Literary Assessment',
    title: 'The Quiz Arena',
    subtitle:
      'Test your mastery of events, the Seven Commandments, historical symbolism, and Squealer’s rhetorical revisionism across 12 curated questions.',
    route: '/quiz',
  },
};

export function ExperiencesHubPage({ feature }: ExperiencesHubPageProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<ExperienceTab>(feature);

  useEffect(() => {
    setActiveTab(feature);
  }, [feature]);

  const {
    currentChapterNumber,
    currentFarmState,
    setChapterByNumber,
    selectLocation,
    selectCharacter,
    startCinematic,
  } = useStoryStore();

  // Propaganda verification state
  const [propAnswers, setPropAnswers] = useState<Record<string, number>>({});

  // Windmill simulator state
  const [windmillStageIdx, setWindmillStageIdx] = useState<number>(0);
  const [customRpm, setCustomRpm] = useState<number>(18);
  const activeWindmillStage = WINDMILL_SIMULATOR_STAGES[windmillStageIdx];

  useEffect(() => {
    setCustomRpm(activeWindmillStage.sailSpeedRpm);
  }, [activeWindmillStage]);

  // Relationship graph state
  const [selectedNodeId, setSelectedNodeId] = useState<string>('napoleon');
  const selectedGraphChar =
    CHARACTERS_DATA.find((c) => c.id === selectedNodeId) ?? CHARACTERS_DATA[1];

  // Quiz Arena state
  const [quizCategory, setQuizCategory] = useState<string>('All');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const meta = FEATURE_META[activeTab];
  const activePreset =
    FARM_ENVIRONMENT_PRESETS[currentFarmState] ?? FARM_ENVIRONMENT_PRESETS.hope;

  const filteredQuizQuestions =
    quizCategory === 'All'
      ? QUIZ_ARENA_QUESTIONS
      : QUIZ_ARENA_QUESTIONS.filter((q) => q.category === quizCategory);

  const quizCorrectCount = Object.entries(quizAnswers).filter(([qId, ans]) => {
    const q = QUIZ_ARENA_QUESTIONS.find((item) => item.id === Number(qId));
    return q && q.correctIndex === ans;
  }).length;

  return (
    <div className="max-w-7xl w-full mx-auto px-6 lg:px-12 py-12 space-y-10">
      {/* HEADER */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-parchment/15 pb-8">
        <div className="space-y-3 max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-gold">
            {meta.badge}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-parchment">
            {meta.title}
          </h1>
          <p className="text-sm sm:text-base text-parchment/75 leading-relaxed">
            {meta.subtitle}
          </p>
        </div>

        <Button
          variant="parchment"
          onClick={() => {
            if (activeTab === 'windmill') selectLocation('windmill');
            navigate('/explore');
          }}
        >
          <Compass className="w-4 h-4" />
          <span>Inspect in 3D Farm</span>
        </Button>
      </header>

      {/* INTERACTIVE EXPERIENCE MODULE TABS */}
      <div className="editorial-panel rounded-xl p-2 flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'timeline', label: 'Timeline & Cinematics', icon: Film, route: '/timeline' },
            { id: 'propaganda', label: 'Propaganda Room', icon: Megaphone, route: '/propaganda' },
            { id: 'windmill', label: 'Windmill Simulator', icon: Fan, route: '/windmill' },
            { id: 'relationships', label: 'Relationship Graph', icon: Network, route: '/relationships' },
            { id: 'quiz', label: 'Quiz Arena (12)', icon: Award, route: '/quiz' },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                navigate(tab.route);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all ${
                isActive
                  ? 'bg-gold text-charcoal font-bold shadow'
                  : 'bg-brown/75 text-parchment/80 hover:text-parchment hover:bg-brown'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* =====================================================================
          TAB 1: THE PROPAGANDA ROOM (Two-Column Comparison + Verification)
         ===================================================================== */}
      {activeTab === 'propaganda' && (
        <div className="space-y-10">
          {/* Two-Column Comparison Header */}
          <section className="rounded-xl editorial-panel p-6 md:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-parchment/15 pb-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-gold">
                  Two-Column Historical Revisionism Ledger
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-parchment mt-1">
                  What Actually Happened vs. How Squealer Presented It
                </h2>
              </div>
              <span className="text-xs font-mono text-parchment/60">
                6 Key Cases Across Chapters 3–9
              </span>
            </div>

            <div className="space-y-6">
              {PROPAGANDA_CASES.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl bg-brown/75 border border-parchment/15 p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-parchment/15 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="px-2.5 py-0.5 rounded bg-barn text-parchment font-mono text-xs font-bold">
                        Chapter {item.chapter}
                      </span>
                      <h3 className="font-display text-xl font-bold text-parchment">
                        {item.title}
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-gold">
                      Technique: {item.rhetoricalTechnique}
                    </span>
                  </div>

                  {/* Two-Column Comparison */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-charcoal/85 border border-forest/60 space-y-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-gold block">
                        Left Column · What Actually Happened
                      </span>
                      <p className="text-sm text-parchment/90 leading-relaxed font-serif">
                        {item.whatActuallyHappened}
                      </p>
                    </div>

                    <div className="p-4 rounded-lg bg-barn/20 border border-barn/60 space-y-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-gold block">
                        Right Column · How Propaganda Presented It
                      </span>
                      <p className="text-sm text-parchment/95 leading-relaxed font-serif italic">
                        {item.howSquealerPresentedIt}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-parchment/75">
                    <p>
                      <strong className="text-gold font-mono uppercase">
                        Political Outcome:
                      </strong>{' '}
                      {item.outcome}
                    </p>
                    <Link
                      to={`/story/chapter-${item.chapter}`}
                      className="text-gold font-mono uppercase hover:underline shrink-0"
                    >
                      Read Ch. {item.chapter} &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Interactive Propaganda Verification Activity */}
          <section className="rounded-xl editorial-panel p-6 md:p-8 space-y-6">
            <div className="border-b border-parchment/15 pb-4">
              <span className="text-xs font-mono uppercase tracking-widest text-gold">
                Interactive Verification Activity
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-parchment mt-1">
                Deconstruct Squealer’s Official Decrees
              </h2>
            </div>

            <div className="space-y-6">
              {PROPAGANDA_VERIFICATION_TASKS.map((task, tIdx) => {
                const selectedIdx = propAnswers[task.id];
                return (
                  <div
                    key={task.id}
                    className="p-6 rounded-xl bg-brown/80 border border-gold/30 space-y-4"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-gold">
                      <span>DECREE ANALYSIS 0{tIdx + 1}</span>
                      <span>CHAPTER {task.chapter}</span>
                    </div>

                    <blockquote className="border-l-4 border-barn pl-4 py-1 italic font-serif text-base text-parchment/95">
                      {task.decreeQuote}
                    </blockquote>

                    <p className="font-display text-lg font-bold text-parchment">
                      {task.question}
                    </p>

                    <div className="space-y-2">
                      {task.options.map((opt, oIdx) => {
                        const isSelected = selectedIdx === oIdx;
                        const isCorrect = oIdx === task.correctIndex;
                        const hasAnswered = selectedIdx !== undefined;

                        let style =
                          'bg-charcoal/75 border-parchment/15 text-parchment/85 hover:border-gold/50';
                        if (hasAnswered) {
                          if (isCorrect) {
                            style =
                              'bg-forest text-parchment border-gold font-semibold';
                          } else if (isSelected) {
                            style = 'bg-barn text-parchment border-barn-light';
                          }
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() =>
                              setPropAnswers((prev) => ({
                                ...prev,
                                [task.id]: oIdx,
                              }))
                            }
                            className={`w-full text-left p-3.5 rounded-lg border text-xs sm:text-sm transition-all flex items-center justify-between gap-3 ${style}`}
                          >
                            <span>{opt}</span>
                            {hasAnswered && isCorrect && (
                              <span className="text-xs font-mono text-gold shrink-0">
                                ✓ Verified
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {selectedIdx !== undefined && (
                      <div className="p-4 rounded-lg bg-charcoal/90 border border-gold/30 text-xs sm:text-sm text-parchment/90 leading-relaxed">
                        <strong className="font-mono uppercase text-gold block mb-1">
                          Verification Note:
                        </strong>
                        {task.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* =====================================================================
          TAB 2: INTERACTIVE WINDMILL SIMULATOR
         ===================================================================== */}
      {activeTab === 'windmill' && (
        <div className="space-y-8">
          {/* 5 Phase Selector Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
            {WINDMILL_SIMULATOR_STAGES.map((st, idx) => {
              const isSelected = windmillStageIdx === idx;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setWindmillStageIdx(idx);
                    setChapterByNumber(st.chapterNumber);
                  }}
                  className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between gap-1.5 ${
                    isSelected
                      ? 'bg-gold text-charcoal border-gold font-bold shadow-lg'
                      : 'editorial-panel text-parchment/85 border-parchment/15 hover:border-gold/40'
                  }`}
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider opacity-80">
                    Stage 0{st.stageNumber} · {st.chapterRange}
                  </span>
                  <span className="font-display text-sm font-bold leading-snug">
                    {st.structuralStatus}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT: Interactive Animated Windmill Blueprint & Structural Cutaway */}
            <div className="lg:col-span-6 rounded-xl editorial-panel p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-parchment/15 pb-3">
                <span className="text-xs font-mono uppercase tracking-widest text-gold">
                  Structural &amp; Mechanical Cutaway
                </span>
                <span className="px-2.5 py-0.5 rounded bg-barn text-parchment text-xs font-mono">
                  Status: {activeWindmillStage.structuralStatus}
                </span>
              </div>

              <div className="relative h-72 w-full rounded-xl bg-[#182126] border border-parchment/20 flex items-center justify-center overflow-hidden">
                <svg
                  viewBox="0 0 500 280"
                  className="w-full h-full"
                  aria-label="Interactive Windmill Cutaway Diagram"
                >
                  {/* Blueprint Grid Lines */}
                  {[40, 80, 120, 160, 200, 240].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="500"
                      y2={y}
                      stroke="#F2E9D8"
                      strokeOpacity="0.07"
                    />
                  ))}
                  {/* Limestone Knoll */}
                  <path
                    d="M80 265 Q250 215 420 265 Z"
                    fill="#59564F"
                    stroke="#D5AA55"
                    strokeWidth="2"
                  />

                  {/* Tower Masonry (Full or Collapsed/Dynamited) */}
                  {activeWindmillStage.structuralStatus === 'Collapsed' ||
                  activeWindmillStage.structuralStatus === 'Dynamited' ? (
                    <g>
                      <polygon
                        points="205,240 220,175 280,185 295,240"
                        fill="#7C776E"
                        stroke="#9D4437"
                        strokeWidth="3"
                      />
                      <circle
                        cx="250"
                        cy="165"
                        r="42"
                        fill="#9D4437"
                        opacity="0.45"
                      />
                      <text
                        x="250"
                        y="110"
                        textAnchor="middle"
                        fill="#D5AA55"
                        className="font-mono text-xs"
                      >
                        {activeWindmillStage.structuralStatus === 'Dynamited'
                          ? 'BLASTING POWDER DETONATION (CH. 8)'
                          : 'NOVEMBER GALE COLLAPSE (CH. 6)'}
                      </text>
                    </g>
                  ) : (
                    <g>
                      {/* Tower Walls (thickness scaled by 18in vs 36in!) */}
                      <polygon
                        points="205,240 222,95 278,95 295,240"
                        fill={
                          activeWindmillStage.structuralStatus === 'Blueprint'
                            ? '#1E3442'
                            : '#7C776E'
                        }
                        stroke="#F2E9D8"
                        strokeWidth={
                          activeWindmillStage.wallThicknessInches === 36 ? 6 : 2.5
                        }
                      />
                      {/* Cap */}
                      <polygon
                        points="215,95 250,62 285,95"
                        fill="#9D4437"
                        stroke="#F2E9D8"
                        strokeWidth="2"
                      />
                      {/* Rotating Sails */}
                      <g transform="translate(250, 95)">
                        <g
                          style={{
                            transformOrigin: '0px 0px',
                            animation:
                              customRpm > 0
                                ? `spin ${Math.max(1.5, 36 / customRpm)}s linear infinite`
                                : 'none',
                          }}
                        >
                          <line
                            x1="-75"
                            y1="0"
                            x2="75"
                            y2="0"
                            stroke="#D5AA55"
                            strokeWidth="4"
                          />
                          <line
                            x1="0"
                            y1="-75"
                            x2="0"
                            y2="75"
                            stroke="#D5AA55"
                            strokeWidth="4"
                          />
                          <rect
                            x="12"
                            y="-14"
                            width="58"
                            height="12"
                            fill="#F2E9D8"
                            opacity="0.85"
                          />
                          <rect
                            x="-70"
                            y="2"
                            width="58"
                            height="12"
                            fill="#F2E9D8"
                            opacity="0.85"
                          />
                          <rect
                            x="2"
                            y="12"
                            width="12"
                            height="58"
                            fill="#F2E9D8"
                            opacity="0.85"
                          />
                          <rect
                            x="-14"
                            y="-70"
                            width="12"
                            height="58"
                            fill="#F2E9D8"
                            opacity="0.85"
                          />
                        </g>
                      </g>
                    </g>
                  )}
                </svg>
              </div>

              {/* Interactive RPM Slider */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-gold uppercase">
                    Simulate Wind Sail Velocity (RPM):
                  </span>
                  <span className="text-parchment font-bold">{customRpm} RPM</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={40}
                  value={customRpm}
                  onChange={(e) => setCustomRpm(Number(e.target.value))}
                  aria-label="Windmill sail speed RPM"
                  className="w-full accent-gold cursor-pointer"
                />
              </div>
            </div>

            {/* RIGHT: Engineering Telemetry vs. Working-Class Exploitation Metrics */}
            <div className="lg:col-span-6 rounded-xl editorial-panel p-6 md:p-8 space-y-6">
              <div className="space-y-1.5 border-b border-parchment/15 pb-4">
                <span className="text-xs font-mono uppercase tracking-widest text-gold">
                  {activeWindmillStage.chapterRange}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-parchment">
                  {activeWindmillStage.title}
                </h2>
                <p className="text-xs font-mono text-barn-light">
                  {activeWindmillStage.promiseVsReality}
                </p>
              </div>

              {/* Telemetry Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3 rounded-lg bg-brown/80 border border-parchment/10">
                  <span className="block text-[10px] font-mono text-parchment/60 uppercase">
                    Wall Thickness
                  </span>
                  <span className="font-display text-xl font-bold text-gold">
                    {activeWindmillStage.wallThicknessInches}&Prime;
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-brown/80 border border-parchment/10">
                  <span className="block text-[10px] font-mono text-parchment/60 uppercase">
                    Workweek
                  </span>
                  <span className="font-display text-xl font-bold text-parchment">
                    {activeWindmillStage.weeklyWorkHours} hrs
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-brown/80 border border-parchment/10">
                  <span className="block text-[10px] font-mono text-parchment/60 uppercase">
                    Worker Rations
                  </span>
                  <span className="font-display text-xl font-bold text-barn-light">
                    {activeWindmillStage.workerRationLevel}%
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-brown/80 border border-parchment/10">
                  <span className="block text-[10px] font-mono text-parchment/60 uppercase">
                    Heated Stalls
                  </span>
                  <span className="font-mono text-xs font-bold text-parchment mt-1 block">
                    {activeWindmillStage.electricStallsActive
                      ? 'PROMISED'
                      : 'ABANDONED'}
                  </span>
                </div>
              </div>

              <p className="text-sm text-parchment/90 leading-relaxed">
                {activeWindmillStage.description}
              </p>

              <div className="p-4 rounded-lg bg-brown/75 border border-gold/30 space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold">
                  Impact on Boxer &amp; The Working Animals
                </span>
                <p className="text-xs text-parchment/85 leading-relaxed">
                  {activeWindmillStage.boxerRole}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setChapterByNumber(activeWindmillStage.chapterNumber);
                    selectLocation('windmill');
                    navigate('/explore');
                  }}
                >
                  <Compass className="w-4 h-4" />
                  <span>
                    Inspect Ch. {activeWindmillStage.chapterNumber} Windmill in 3D
                  </span>
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    startCinematic('windmill-destruction');
                    navigate('/explore');
                  }}
                >
                  <Film className="w-4 h-4 text-gold" />
                  <span>Watch 3D Windmill Blast Sequence</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 3: INTERACTIVE CHARACTER RELATIONSHIP NETWORK GRAPH
         ===================================================================== */}
      {activeTab === 'relationships' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Interactive Circular Network Graph SVG */}
          <div className="lg:col-span-7 rounded-xl editorial-panel p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-parchment/15 pb-3">
              <span className="text-xs font-mono uppercase tracking-widest text-gold">
                Interactive 16-Character Allegorical Network
              </span>
              <span className="text-xs font-mono text-parchment/60">
                Click any node to trace relationships
              </span>
            </div>

            <div className="relative w-full aspect-square max-h-[520px] mx-auto bg-charcoal/80 rounded-xl border border-parchment/15 p-2">
              <svg
                viewBox="0 0 600 600"
                className="w-full h-full"
                aria-label="Character Relationship Network Graph"
              >
                {/* Compute circular coordinates for all 16 characters */}
                {(() => {
                  const cx = 300;
                  const cy = 300;
                  const r = 225;
                  const coords: Record<string, { x: number; y: number }> = {};
                  CHARACTERS_DATA.forEach((ch, idx) => {
                    const angle =
                      (idx / CHARACTERS_DATA.length) * Math.PI * 2 -
                      Math.PI / 2;
                    coords[ch.id] = {
                      x: cx + Math.cos(angle) * r,
                      y: cy + Math.sin(angle) * r,
                    };
                  });

                  const connectedIds = new Set(
                    selectedGraphChar.relationships.map((rel) => rel.targetId)
                  );

                  return (
                    <>
                      {/* Background Relationship Edges */}
                      {CHARACTERS_DATA.flatMap((source) =>
                        source.relationships.map((rel) => {
                          const p1 = coords[source.id];
                          const p2 = coords[rel.targetId];
                          if (!p1 || !p2) return null;
                          const isHighlighted =
                            source.id === selectedGraphChar.id ||
                            rel.targetId === selectedGraphChar.id;
                          return (
                            <line
                              key={`${source.id}-${rel.targetId}`}
                              x1={p1.x}
                              y1={p1.y}
                              x2={p2.x}
                              y2={p2.y}
                              stroke={isHighlighted ? '#D5AA55' : '#F2E9D8'}
                              strokeOpacity={isHighlighted ? 0.9 : 0.12}
                              strokeWidth={isHighlighted ? 2.8 : 1}
                            />
                          );
                        })
                      )}

                      {/* Character Nodes */}
                      {CHARACTERS_DATA.map((ch) => {
                        const pt = coords[ch.id];
                        const isSelected = ch.id === selectedGraphChar.id;
                        const isNeighbor = connectedIds.has(ch.id);

                        return (
                          <g
                            key={ch.id}
                            transform={`translate(${pt.x}, ${pt.y})`}
                            onClick={() => setSelectedNodeId(ch.id)}
                            className="cursor-pointer"
                          >
                            <circle
                              r={isSelected ? 24 : isNeighbor ? 19 : 15}
                              fill={
                                isSelected
                                  ? '#D5AA55'
                                  : isNeighbor
                                  ? '#9D4437'
                                  : '#302C27'
                              }
                              stroke={ch.colorAccent}
                              strokeWidth={isSelected ? 4 : 2}
                            />
                            <text
                              y={isSelected ? 36 : 30}
                              textAnchor="middle"
                              fill={isSelected ? '#D5AA55' : '#F2E9D8'}
                              className="font-mono text-[10px] font-bold select-none"
                            >
                              {ch.name}
                            </text>
                          </g>
                        );
                      })}
                    </>
                  );
                })()}
              </svg>
            </div>
          </div>

          {/* RIGHT: Selected Node Relationship Dossier */}
          <div className="lg:col-span-5 rounded-xl editorial-panel p-6 space-y-5">
            <div className="border-b border-parchment/15 pb-4 space-y-1">
              <div className="flex items-center justify-between text-xs font-mono text-gold">
                <span className="uppercase">{selectedGraphChar.species}</span>
                <span className="px-2 py-0.5 rounded bg-brown uppercase">
                  Faction: {selectedGraphChar.faction}
                </span>
              </div>
              <h2 className="font-display text-3xl font-bold text-parchment">
                {selectedGraphChar.name}
              </h2>
              <p className="text-xs font-mono text-parchment/75">
                {selectedGraphChar.title}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-parchment/85 leading-relaxed">
              {selectedGraphChar.roleInNovel}
            </p>

            <div className="space-y-2.5">
              <h3 className="text-xs font-mono uppercase tracking-widest text-gold">
                Direct Political &amp; Personal Ties (Click to Inspect)
              </h3>
              <div className="space-y-2">
                {selectedGraphChar.relationships.map((rel) => (
                  <button
                    key={rel.targetId}
                    type="button"
                    onClick={() => setSelectedNodeId(rel.targetId)}
                    className="w-full text-left p-3.5 rounded-lg bg-brown/80 hover:bg-brown border border-parchment/15 hover:border-gold transition-all space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif font-bold text-sm text-parchment">
                        {rel.targetName}
                      </span>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-charcoal text-gold">
                        {rel.relation}
                      </span>
                    </div>
                    <p className="text-xs text-parchment/80 leading-relaxed">
                      {rel.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-parchment/15">
              <Link to={`/characters/${selectedGraphChar.id}`}>
                <Button variant="primary" size="sm" className="w-full">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>3D Turntable Studio</span>
                </Button>
              </Link>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  selectCharacter(selectedGraphChar.id);
                  navigate('/explore');
                }}
              >
                <Compass className="w-3.5 h-3.5 text-gold" />
                <span>Locate in 3D Farm</span>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 4: THE QUIZ ARENA (12 Comprehensive Literary Questions)
         ===================================================================== */}
      {activeTab === 'quiz' && (
        <div className="space-y-8">
          {/* Scoreboard & Category Filter */}
          <div className="rounded-xl editorial-panel p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {(['All', 'Events', 'Commandments', 'Symbolism', 'Propaganda'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setQuizCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                      quizCategory === cat
                        ? 'bg-gold text-charcoal font-bold'
                        : 'bg-brown text-parchment/75 hover:text-parchment'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="text-xs font-mono">
                <span className="text-parchment/70">Score: </span>
                <span className="text-gold font-bold text-sm">
                  {quizCorrectCount} / {QUIZ_ARENA_QUESTIONS.length}
                </span>
                <span className="text-parchment/50 ml-2">
                  ({Object.keys(quizAnswers).length} answered)
                </span>
              </div>

              <Button
                variant="secondary"
                size="sm"
                onClick={() => setQuizAnswers({})}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Quiz</span>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredQuizQuestions.map((q) => {
              const userAns = quizAnswers[q.id];
              const isAnswered = userAns !== undefined;

              return (
                <article
                  key={q.id}
                  className="rounded-xl editorial-panel p-6 flex flex-col justify-between gap-4 border border-parchment/15"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="px-2.5 py-0.5 rounded bg-brown text-gold">
                        Q{String(q.id).padStart(2, '0')} · {q.category}
                      </span>
                      <span className="text-parchment/60">
                        Chapter {q.chapter}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-parchment leading-snug">
                      {q.question}
                    </h3>

                    <div className="space-y-2 pt-1">
                      {q.options.map((opt, oIdx) => {
                        const isSelected = userAns === oIdx;
                        const isCorrect = oIdx === q.correctIndex;

                        let btnClass =
                          'bg-charcoal/75 border-parchment/15 text-parchment/85 hover:border-gold/50';
                        if (isAnswered) {
                          if (isCorrect) {
                            btnClass =
                              'bg-forest text-parchment border-gold font-semibold';
                          } else if (isSelected) {
                            btnClass =
                              'bg-barn text-parchment border-barn-light';
                          }
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() =>
                              setQuizAnswers((prev) => ({
                                ...prev,
                                [q.id]: oIdx,
                              }))
                            }
                            className={`w-full text-left p-3 rounded-lg border text-xs transition-all flex items-center justify-between gap-2 ${btnClass}`}
                          >
                            <span>
                              <strong className="font-mono mr-1.5">
                                {String.fromCharCode(65 + oIdx)}.
                              </strong>
                              {opt}
                            </span>
                            {isAnswered && isCorrect && (
                              <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {isAnswered && (
                    <div className="p-3.5 rounded-lg bg-brown/85 border border-gold/30 text-xs text-parchment/90 leading-relaxed">
                      <strong className="font-mono uppercase text-gold block mb-0.5">
                        Explanation:
                      </strong>
                      {q.explanation}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 5: TIMELINE, 6 CINEMATICS & 10-STATE FARM TRANSFORMATION
         ===================================================================== */}
      {activeTab === 'timeline' && (
        <div className="space-y-10">
          {/* SECTION 1: 6 Skippable 3D Cinematic Story Events */}
          <section className="rounded-xl editorial-panel p-6 md:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-parchment/15 pb-4">
              <div className="space-y-1">
                <span className="text-xs font-mono uppercase tracking-widest text-gold flex items-center gap-1.5">
                  <Film className="w-4 h-4" />
                  6 Skippable 3D Cinematic Story Events
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-parchment">
                  Choreographed 3D Narrative Sequences
                </h2>
              </div>
              <span className="text-xs font-mono text-parchment/60">
                12–14s camera choreography · Live captions · Skippable anytime
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {CINEMATIC_EVENTS.map((ev) => (
                <article
                  key={ev.id}
                  className="rounded-xl bg-brown/75 border border-parchment/15 hover:border-gold/50 p-5 flex flex-col justify-between gap-4 transition-all"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-gold font-bold">
                        EVENT 0{ev.number} · CH. {ev.chapterNumber}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-charcoal text-parchment/75 text-[10px] uppercase">
                        {ev.durationSeconds}s · {ev.farmState}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-parchment">
                      {ev.title}
                    </h3>
                    <p className="text-xs font-mono text-gold/90">{ev.subtitle}</p>
                    <p className="text-xs text-parchment/80 leading-relaxed">
                      {ev.summary}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-parchment/15">
                    <p className="text-[11px] font-mono text-parchment/65">
                      <strong className="text-gold">Allegory:</strong>{' '}
                      {ev.historicalParallel}
                    </p>
                    <Button
                      variant="primary"
                      size="sm"
                      className="w-full"
                      onClick={() => {
                        startCinematic(ev.id);
                        navigate('/explore');
                      }}
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Launch 3D Sequence</span>
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* SECTION 2: 10-State Story-Driven Farm Transformation Matrix */}
          <section className="rounded-xl editorial-panel p-6 md:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-parchment/15 pb-4">
              <div className="space-y-1">
                <span className="text-xs font-mono uppercase tracking-widest text-gold flex items-center gap-1.5">
                  <Sliders className="w-4 h-4" />
                  10-State Environmental Metamorphosis
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-parchment">
                  Synchronized Chapter State &amp; Illustrative Equality Indicator
                </h2>
              </div>
              <span className="text-xs font-mono text-parchment/60">
                Click any chapter card to morph the live 3D background immediately
              </span>
            </div>

            {/* Active State Highlight Banner */}
            <div className="p-5 rounded-xl bg-brown/85 border border-gold/40 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-gold">
                  Active 3D Environment · Chapter {activePreset.chapter}
                </span>
                <h3 className="font-display text-2xl font-bold text-parchment">
                  {activePreset.label} ({activePreset.season})
                </h3>
                <p className="text-xs text-parchment/85 leading-relaxed">
                  {activePreset.politicalSummary}
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-mono">
                  <span className="px-2.5 py-1 rounded bg-charcoal text-gold">
                    Gate: {activePreset.gateSignText}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-charcoal text-parchment">
                    Windmill: {activePreset.windmillCondition}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-charcoal text-parchment">
                    Equality: {activePreset.equalityIndex}%
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-2">
                <p className="text-xs font-mono uppercase tracking-wider text-gold">
                  3D Visual &amp; Architectural Changes in State {activePreset.chapter}:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-parchment/85">
                  {activePreset.visualChanges.map((change, idx) => (
                    <li
                      key={idx}
                      className="p-2.5 rounded bg-charcoal/70 border border-parchment/10 flex items-start gap-2"
                    >
                      <span className="text-gold font-bold">&bull;</span>
                      <span>{change}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CHAPTERS.map((ch) => {
                const isSelected = ch.number === currentChapterNumber;
                return (
                  <div
                    key={ch.id}
                    onClick={() => setChapterByNumber(ch.number)}
                    className={`cursor-pointer p-4 rounded-lg border transition-all flex flex-col justify-between gap-3 ${
                      isSelected
                        ? 'bg-brown border-gold ring-1 ring-gold/50'
                        : 'bg-charcoal/80 border-parchment/15 hover:border-parchment/40'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-gold font-bold">
                        CH. {String(ch.number).padStart(2, '0')} ·{' '}
                        {ch.farmState.toUpperCase()}
                      </span>
                      <span className="text-parchment/70">
                        Equality Index: {ch.equalityIndex}%
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-parchment">
                      {ch.title}
                    </h3>
                    <div className="w-full h-1.5 bg-charcoal rounded-full overflow-hidden">
                      <div
                        className="h-full bg-barn transition-all duration-500"
                        style={{ width: `${ch.equalityIndex}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs text-parchment/70 pt-1">
                      <span className="truncate max-w-xs">{ch.keyEvents[0]}</span>
                      <div className="flex items-center gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setChapterByNumber(ch.number);
                            navigate('/explore');
                          }}
                          className="text-parchment/80 hover:text-gold font-mono uppercase text-[11px]"
                        >
                          3D View
                        </button>
                        <Link
                          to={`/story/${ch.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-gold font-mono uppercase hover:underline inline-flex items-center gap-1"
                        >
                          <span>Read</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* FOOTER NAVIGATION */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-parchment/15">
        <Link to="/story">
          <Button variant="secondary">
            <BookOpen className="w-4 h-4 text-gold" />
            <span>Browse All 10 Chapters</span>
          </Button>
        </Link>
        <Link to="/commandments">
          <Button variant="primary">
            <Scale className="w-4 h-4" />
            <span>Inspect Seven Commandments Wall</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
