import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  CheckCircle2,
  Compass,
  Volume2,
  Square,
  Maximize2,
  Minimize2,
  Sun,
  Moon,
  List,
  HelpCircle,
  Users,
  Film,
  Sparkles,
} from 'lucide-react';
import { CHAPTERS } from '@/data/chapters';
import { CHARACTERS_DATA } from '@/data/charactersData';
import { CINEMATIC_EVENTS } from '@/data/cinematicEvents';
import { useStoryStore } from '@/store/useStoryStore';
import { useCompanionStore } from '@/store/useCompanionStore';
import { SelectedPassageContext } from '@/types/companion';
import { SelectionActionPopover } from '@/components/AICompanion/SelectionActionPopover';
import { ChapterIllustration } from '@/components/ChapterReader/ChapterIllustration';
import { Button } from '@/components/ui/Button';

export function ChapterPage() {
  const { chapterId } = useParams<{ chapterId: string }>();
  const navigate = useNavigate();

  const {
    completedChapters,
    bookmarkedChapters,
    bookmarkedSections,
    chapterQuizAnswers,
    isReadingMode,
    paperTheme,
    setPaperTheme,
    setCurrentChapter,
    toggleBookmark,
    toggleSectionBookmark,
    toggleChapterComplete,
    recordChapterQuizAnswer,
    toggleReadingMode,
    startCinematic,
  } = useStoryStore();

  const explainPassageInCompanion = useCompanionStore(
    (s) => s.explainPassageInCompanion
  );

  const [scrollProgress, setScrollProgress] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [highlightedPassage, setHighlightedPassage] =
    useState<SelectedPassageContext | null>(null);

  const chapter =
    CHAPTERS.find(
      (c) => c.id === chapterId || `chapter-${c.number}` === chapterId
    ) ?? CHAPTERS[0];

  const chapterCinematic =
    CINEMATIC_EVENTS.find((ev) => ev.chapterNumber === chapter.number) ?? null;

  useEffect(() => {
    setCurrentChapter(chapter.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [chapter.id, setCurrentChapter]);

  // Stop speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Track reading scroll progress
  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setScrollProgress(Math.round(pct));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [chapter.id]);

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const fullText = [
      `Chapter ${chapter.number}: ${chapter.title}. ${chapter.subtitle}.`,
      chapter.contextualIntro,
      ...chapter.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
    ].join(' ');

    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.rate = 0.96;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const prevChapter = CHAPTERS.find((c) => c.number === chapter.number - 1);
  const nextChapter = CHAPTERS.find((c) => c.number === chapter.number + 1);
  const isCompleted = completedChapters.includes(chapter.number);
  const isBookmarked = bookmarkedChapters.includes(chapter.number);
  const selectedQuizOption = chapterQuizAnswers[chapter.number];

  const appearingCharacters = CHARACTERS_DATA.filter((c) =>
    chapter.characterIds.includes(c.id)
  );

  const isLightPaper = paperTheme === 'parchment';

  return (
    <div className="relative pb-16">
      {/* Sticky Top Reading Progress Bar */}
      <div className="sticky top-[4.5rem] z-30 w-full h-1.5 bg-brown/80 backdrop-blur">
        <div
          className="h-full bg-gold transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div
        className={`mx-auto px-6 py-10 space-y-8 transition-all ${
          isReadingMode ? 'max-w-4xl' : 'max-w-7xl lg:px-12'
        }`}
      >
        {/* Reader Controls Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 editorial-panel rounded-xl p-3.5">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/story"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-parchment/80 hover:text-gold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Chapter Index</span>
            </Link>

            <span className="text-parchment/30">|</span>

            {/* Quick Chapter Switcher */}
            <select
              value={chapter.id}
              onChange={(e) => navigate(`/story/${e.target.value}`)}
              aria-label="Jump to chapter"
              className="bg-brown text-parchment text-xs font-mono rounded px-2.5 py-1.5 border border-parchment/20 focus:outline-none focus:border-gold"
            >
              {CHAPTERS.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  Ch. {ch.number}: {ch.title}
                </option>
              ))}
            </select>

            <span className="text-xs font-mono text-gold hidden sm:inline">
              Read Progress: {scrollProgress}%
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Audio Narration Toggle */}
            <button
              type="button"
              onClick={handleToggleSpeech}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                isSpeaking
                  ? 'bg-barn text-parchment font-semibold'
                  : 'bg-brown text-parchment/80 hover:text-parchment'
              }`}
              title="Listen to chapter audio narration"
            >
              {isSpeaking ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>Stop Narration</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-gold" />
                  <span>Narrate</span>
                </>
              )}
            </button>

            {/* Parchment / Night Theme Toggle */}
            <button
              type="button"
              onClick={() =>
                setPaperTheme(paperTheme === 'dark' ? 'parchment' : 'dark')
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-brown text-parchment/80 hover:text-parchment text-xs font-mono transition-colors"
              title="Toggle Parchment or Dark Reader surface"
            >
              {isLightPaper ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-gold" />
                  <span>Dark Folio</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-gold" />
                  <span>Parchment Folio</span>
                </>
              )}
            </button>

            {/* Distraction-Free Reading Mode */}
            <button
              type="button"
              onClick={toggleReadingMode}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                isReadingMode
                  ? 'bg-gold text-charcoal font-semibold'
                  : 'bg-brown text-parchment/80 hover:text-parchment'
              }`}
              title="Toggle distraction-free focus layout"
            >
              {isReadingMode ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>Standard View</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Focus Mode</span>
                </>
              )}
            </button>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => toggleBookmark(chapter.number)}
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${
                  isBookmarked ? 'text-gold fill-gold' : ''
                }`}
              />
              <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => toggleChapterComplete(chapter.number)}
            >
              <CheckCircle2
                className={`w-3.5 h-3.5 ${isCompleted ? 'text-gold' : ''}`}
              />
              <span>{isCompleted ? 'Completed' : 'Complete'}</span>
            </Button>

            <Button
              variant="parchment"
              size="sm"
              onClick={() => navigate('/explore')}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>3D State</span>
            </Button>

            {chapterCinematic && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  startCinematic(chapterCinematic.id);
                  navigate('/explore');
                }}
              >
                <Film className="w-3.5 h-3.5" />
                <span>Watch 3D Cinematic</span>
              </Button>
            )}
          </div>
        </div>

        {/* Main Grid: Table of Contents Sidebar + Literary Reader Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT SIDEBAR: Table of Contents, Character Cast & Chapter Metadata (Hidden in Focus Mode) */}
          {!isReadingMode && (
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              {/* Table of Contents */}
              <div className="rounded-xl editorial-panel p-5 space-y-4">
                <h2 className="text-xs font-mono uppercase tracking-widest text-gold flex items-center gap-2">
                  <List className="w-4 h-4" />
                  <span>Chapter {chapter.number} Movements</span>
                </h2>
                <nav className="space-y-2">
                  {chapter.sections.map((sec, idx) => {
                    const isSecBookmarked = bookmarkedSections.includes(sec.id);
                    return (
                      <div
                        key={sec.id}
                        className="flex items-center justify-between gap-2 p-2 rounded-lg bg-brown/60 hover:bg-brown border border-parchment/10 transition-colors"
                      >
                        <a
                          href={`#${sec.id}`}
                          className="text-xs font-serif text-parchment/90 hover:text-gold truncate"
                        >
                          <span className="font-mono text-[10px] text-gold mr-2">
                            0{idx + 1}
                          </span>
                          {sec.heading}
                        </a>
                        <button
                          type="button"
                          onClick={() => toggleSectionBookmark(sec.id)}
                          title="Bookmark this section"
                          className={`p-1 rounded transition-colors ${
                            isSecBookmarked
                              ? 'text-gold'
                              : 'text-parchment/40 hover:text-parchment'
                          }`}
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </nav>
              </div>

              {/* Characters Appearing in This Chapter */}
              <div className="rounded-xl editorial-panel p-5 space-y-3">
                <h2 className="text-xs font-mono uppercase tracking-widest text-gold flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>Characters in Chapter {chapter.number}</span>
                </h2>
                <div className="flex flex-wrap gap-2">
                  {appearingCharacters.map((char) => (
                    <Link
                      key={char.id}
                      to={`/characters/${char.id}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brown hover:bg-gold hover:text-charcoal text-parchment text-xs font-mono transition-colors"
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: char.colorAccent }}
                      />
                      <span>{char.name}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Key Events Summary */}
              <div className="rounded-xl editorial-panel p-5 space-y-3">
                <h2 className="text-xs font-mono uppercase tracking-widest text-gold">
                  Key Events in Chapter {chapter.number}
                </h2>
                <ul className="space-y-2 text-xs text-parchment/80">
                  {chapter.keyEvents.map((ev, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-barn font-bold font-mono">
                        0{i + 1}.
                      </span>
                      <span>{ev}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          )}

          {/* MAIN LITERARY READER FOLIO */}
          <article
            className={`${
              isReadingMode ? 'lg:col-span-12' : 'lg:col-span-8'
            } rounded-xl p-8 md:p-12 space-y-10 border shadow-editorial transition-colors ${
              isLightPaper
                ? 'bg-parchment text-charcoal border-charcoal/20'
                : 'editorial-panel text-parchment border-parchment/15'
            }`}
          >
            {/* Chapter Header */}
            <header
              className={`space-y-4 border-b pb-8 ${
                isLightPaper ? 'border-charcoal/20' : 'border-parchment/15'
              }`}
            >
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-widest">
                <span className={isLightPaper ? 'text-barn font-bold' : 'text-gold'}>
                  Chapter {String(chapter.number).padStart(2, '0')}
                </span>
                <span>·</span>
                <span>Farm State: {chapter.farmState}</span>
                <span>·</span>
                <span>{chapter.readingTime} min read</span>
                <span>·</span>
                <span>Equality Index: {chapter.equalityIndex}%</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
                {chapter.title}
              </h1>

              <p
                className={`font-display italic text-lg sm:text-xl ${
                  isLightPaper ? 'text-charcoal/80' : 'text-parchment/80'
                }`}
              >
                {chapter.subtitle}
              </p>

              {/* Contextual Introduction */}
              <div
                className={`p-4 rounded-lg border text-sm leading-relaxed ${
                  isLightPaper
                    ? 'bg-parchment-dark/70 border-charcoal/15 text-charcoal/90'
                    : 'bg-brown/70 border-parchment/15 text-parchment/85'
                }`}
              >
                <span
                  className={`block text-[10px] font-mono uppercase tracking-widest mb-1 ${
                    isLightPaper ? 'text-barn font-bold' : 'text-gold'
                  }`}
                >
                  Contextual Introduction
                </span>
                {chapter.contextualIntro}
              </div>
            </header>

            {/* Woodcut Chapter Illustration Plate */}
            <ChapterIllustration
              chapterNumber={chapter.number}
              title={chapter.title}
            />

            {/* Complete Multi-Section Original Retelling */}
            <div className="space-y-12">
              {chapter.sections.map((section, secIndex) => {
                const isSecBookmarked = bookmarkedSections.includes(section.id);
                return (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-28 space-y-5"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h2 className="font-display text-2xl sm:text-3xl font-bold">
                        <span
                          className={`font-mono text-sm mr-2.5 ${
                            isLightPaper ? 'text-barn' : 'text-gold'
                          }`}
                        >
                          {chapter.number}.{secIndex + 1}
                        </span>
                        {section.heading}
                      </h2>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            void explainPassageInCompanion({
                              text: section.paragraphs.join(' '),
                              chapterNumber: chapter.number,
                              chapterTitle: chapter.title,
                              sectionId: section.id,
                              sectionHeading: section.heading,
                            })
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-mono border transition-colors ${
                            isLightPaper
                              ? 'border-barn/40 bg-barn/10 text-barn hover:bg-barn hover:text-white'
                              : 'border-gold/40 bg-gold/10 text-gold hover:bg-gold hover:text-charcoal'
                          }`}
                          title="Ask The Reading Companion to explain this scene"
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>Explain Scene</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleSectionBookmark(section.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-mono border transition-colors ${
                            isSecBookmarked
                              ? 'bg-gold text-charcoal border-gold font-semibold'
                              : isLightPaper
                              ? 'border-charcoal/25 text-charcoal/70 hover:text-charcoal'
                              : 'border-parchment/20 text-parchment/60 hover:text-parchment'
                          }`}
                        >
                          <Bookmark className="w-3 h-3" />
                          <span>{isSecBookmarked ? 'Saved' : 'Save Section'}</span>
                        </button>
                      </div>
                    </div>

                    {section.epigraph && (
                      <blockquote
                        className={`border-l-4 pl-4 py-1 italic font-serif text-base ${
                          isLightPaper
                            ? 'border-barn text-charcoal/85'
                            : 'border-gold text-gold/95'
                        }`}
                      >
                        {section.epigraph}
                      </blockquote>
                    )}

                    <div
                      className="space-y-4"
                      onMouseUp={() => {
                        const sel = window.getSelection()?.toString().trim();
                        if (sel && sel.length >= 18) {
                          setHighlightedPassage({
                            text: sel.slice(0, 1200),
                            chapterNumber: chapter.number,
                            chapterTitle: chapter.title,
                            sectionId: section.id,
                            sectionHeading: section.heading,
                          });
                        }
                      }}
                    >
                      {section.paragraphs.map((para, pIdx) => (
                        <div key={pIdx} className="group relative">
                          <p
                            className={`text-base sm:text-lg leading-[1.85] font-serif ${
                              isLightPaper ? 'text-charcoal/95' : 'text-parchment/90'
                            } ${
                              secIndex === 0 && pIdx === 0
                                ? 'first-letter:float-left first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:mr-3 first-letter:leading-none first-letter:text-barn'
                                : ''
                            }`}
                          >
                            {para}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              void explainPassageInCompanion({
                                text: para,
                                chapterNumber: chapter.number,
                                chapterTitle: chapter.title,
                                sectionId: section.id,
                                sectionHeading: section.heading,
                                paragraphIndex: pIdx + 1,
                              })
                            }
                            className={`mt-1 inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100 ${
                              isLightPaper
                                ? 'bg-charcoal/10 text-barn hover:bg-charcoal/20'
                                : 'bg-brown text-gold hover:bg-gold hover:text-charcoal'
                            }`}
                          >
                            <Sparkles className="w-2.5 h-2.5" />
                            Explain ¶{pIdx + 1} in Companion
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>

            {/* Themes & Literary Symbolism Analysis */}
            <section
              className={`p-6 rounded-xl border space-y-3 ${
                isLightPaper
                  ? 'bg-parchment-dark border-charcoal/20'
                  : 'bg-barn/20 border-barn/45'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3
                  className={`text-xs font-mono uppercase tracking-widest ${
                    isLightPaper ? 'text-barn font-bold' : 'text-gold'
                  }`}
                >
                  Themes &amp; Literary Symbolism Analysis
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {chapter.themes.map((th) => (
                    <span
                      key={th}
                      className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                        isLightPaper
                          ? 'bg-charcoal text-parchment'
                          : 'bg-charcoal/80 text-gold border border-gold/30'
                      }`}
                    >
                      {th}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-sm sm:text-base leading-relaxed">
                {chapter.symbolismAnalysis}
              </p>
            </section>

            {/* Interactive Comprehension Checkpoint */}
            <section
              className={`p-6 rounded-xl border space-y-4 ${
                isLightPaper
                  ? 'bg-white/70 border-charcoal/20'
                  : 'bg-brown/80 border-gold/30'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest">
                <HelpCircle
                  className={`w-4 h-4 ${
                    isLightPaper ? 'text-barn' : 'text-gold'
                  }`}
                />
                <span className={isLightPaper ? 'text-barn font-bold' : 'text-gold'}>
                  Chapter {chapter.number} Comprehension Checkpoint
                </span>
              </div>

              <p className="font-display text-lg sm:text-xl font-bold">
                {chapter.checkpoint.question}
              </p>

              <div className="space-y-2">
                {chapter.checkpoint.options.map((opt, idx) => {
                  const isChosen = selectedQuizOption === idx;
                  const isCorrect = idx === chapter.checkpoint.correctIndex;
                  const showFeedback = selectedQuizOption !== undefined;

                  let btnStyle = isLightPaper
                    ? 'bg-parchment border-charcoal/20 hover:border-charcoal'
                    : 'bg-charcoal/70 border-parchment/15 hover:border-gold/50';

                  if (showFeedback) {
                    if (isCorrect) {
                      btnStyle =
                        'bg-forest text-parchment border-gold font-semibold';
                    } else if (isChosen && !isCorrect) {
                      btnStyle = 'bg-barn text-parchment border-barn-light';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        recordChapterQuizAnswer(chapter.number, idx)
                      }
                      className={`w-full text-left p-3.5 rounded-lg border text-sm transition-all flex items-center justify-between gap-3 ${btnStyle}`}
                    >
                      <span>
                        <strong className="font-mono mr-2">
                          {String.fromCharCode(65 + idx)}.
                        </strong>
                        {opt}
                      </span>
                      {showFeedback && isCorrect && (
                        <span className="text-xs font-mono uppercase text-gold shrink-0">
                          ✓ Correct
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedQuizOption !== undefined && (
                <div
                  className={`p-4 rounded-lg text-xs sm:text-sm leading-relaxed border ${
                    isLightPaper
                      ? 'bg-parchment border-charcoal/20 text-charcoal'
                      : 'bg-charcoal/90 border-gold/30 text-parchment/90'
                  }`}
                >
                  <strong className="font-mono uppercase text-gold block mb-1">
                    Literary Commentary:
                  </strong>
                  {chapter.checkpoint.explanation}
                </div>
              )}
            </section>
          </article>
        </div>

        {/* Previous / Next Chapter Navigation Footer */}
        <nav className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-parchment/15">
          {prevChapter ? (
            <Link to={`/story/${prevChapter.id}`}>
              <Button variant="secondary">
                <ChevronLeft className="w-4 h-4" />
                <span>
                  Ch. {prevChapter.number}: {prevChapter.title}
                </span>
              </Button>
            </Link>
          ) : (
            <div />
          )}

          {nextChapter ? (
            <Link to={`/story/${nextChapter.id}`}>
              <Button variant="primary">
                <span>
                  Ch. {nextChapter.number}: {nextChapter.title}
                </span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          ) : (
            <Link to="/explore">
              <Button variant="parchment">
                <Compass className="w-4 h-4" />
                <span>Return to 3D Farm Transformation</span>
              </Button>
            </Link>
          )}
        </nav>
      </div>

      {/* Contextual Text Selection Action Popover */}
      <SelectionActionPopover
        passage={highlightedPassage}
        onClear={() => setHighlightedPassage(null)}
      />
    </div>
  );
}
