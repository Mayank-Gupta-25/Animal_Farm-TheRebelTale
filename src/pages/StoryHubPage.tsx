import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  Compass,
  Award,
} from 'lucide-react';
import { CHAPTERS } from '@/data/chapters';
import { useStoryStore } from '@/store/useStoryStore';
import { Button } from '@/components/ui/Button';

export function StoryHubPage() {
  const navigate = useNavigate();
  const {
    currentChapterNumber,
    completedChapters,
    bookmarkedChapters,
    bookmarkedSections,
    chapterQuizAnswers,
    setChapterByNumber,
    toggleBookmark,
    toggleChapterComplete,
  } = useStoryStore();

  const completionPct = Math.round((completedChapters.length / 10) * 100);
  const solvedQuizzesCount = Object.keys(chapterQuizAnswers).length;

  return (
    <div className="max-w-7xl w-full mx-auto px-6 lg:px-12 py-12 space-y-10">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-parchment/15 pb-8">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-gold">
            The Complete Ten-Chapter Literary Experience
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-parchment">
            Chronicle of Animal Farm
          </h1>
          <p className="text-sm sm:text-base text-parchment/75 leading-relaxed">
            Read the complete ten-chapter narrative retelling with woodcut plates,
            contextual introductions, audio narration, section bookmarks, and
            comprehension checkpoints—or synchronize any chapter with the 3D farm.
          </p>
        </div>

        {/* Reading Progress & Metrics Dashboard */}
        <div className="rounded-xl editorial-panel p-4 space-y-3 min-w-[290px]">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-gold uppercase tracking-wider">
              Novel Progress
            </span>
            <span className="text-parchment font-bold">
              {completedChapters.length} / 10 Chapters ({completionPct}%)
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-brown overflow-hidden">
            <div
              className="h-full bg-gold transition-all duration-500"
              style={{ width: `${completionPct}%` }}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-parchment/75 pt-1">
            <span>Bookmarks: {bookmarkedChapters.length + bookmarkedSections.length}</span>
            <span className="inline-flex items-center gap-1 text-gold">
              <Award className="w-3.5 h-3.5" />
              Checkpoints: {solvedQuizzesCount}/10
            </span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CHAPTERS.map((chapter) => {
          const isCompleted = completedChapters.includes(chapter.number);
          const isBookmarked = bookmarkedChapters.includes(chapter.number);
          const isCurrent = currentChapterNumber === chapter.number;
          const hasQuizAnswer = chapterQuizAnswers[chapter.number] !== undefined;

          return (
            <article
              key={chapter.id}
              className={`rounded-xl editorial-panel p-6 flex flex-col justify-between gap-6 border transition-all ${
                isCurrent
                  ? 'border-gold ring-1 ring-gold/60'
                  : 'border-parchment/15 hover:border-parchment/35'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="text-gold uppercase font-bold">
                      Chapter {String(chapter.number).padStart(2, '0')}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-brown text-parchment/80 uppercase text-[10px]">
                      3D State: {chapter.farmState}
                    </span>
                    <span className="text-parchment/60 text-[11px]">
                      · {chapter.sections.length} Sections
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleBookmark(chapter.number)}
                      title="Toggle chapter bookmark"
                      className={`p-1.5 rounded border transition-colors ${
                        isBookmarked
                          ? 'bg-gold text-charcoal border-gold'
                          : 'border-parchment/20 text-parchment/60 hover:text-parchment'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleChapterComplete(chapter.number)}
                      title="Mark chapter completed"
                      className={`p-1.5 rounded border transition-colors ${
                        isCompleted
                          ? 'bg-forest text-parchment border-gold/50'
                          : 'border-parchment/20 text-parchment/60 hover:text-parchment'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <Link to={`/story/${chapter.id}`}>
                    <h2 className="font-display text-2xl font-bold text-parchment hover:text-gold transition-colors">
                      {chapter.title}
                    </h2>
                  </Link>
                  <p className="text-xs font-mono text-gold/90 mt-0.5">
                    {chapter.subtitle}
                  </p>
                </div>

                <p className="text-sm text-parchment/85 leading-relaxed">
                  {chapter.synopsis}
                </p>

                {/* Narrative Sections Preview */}
                <div className="p-3 rounded-lg bg-brown/60 border border-parchment/10 space-y-1.5">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-gold">
                    Chapter Narrative Movements
                  </p>
                  <ol className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs font-serif text-parchment/80">
                    {chapter.sections.map((sec, idx) => (
                      <li key={sec.id} className="truncate">
                        <span className="font-mono text-[10px] text-gold mr-1.5">
                          {idx + 1}.
                        </span>
                        {sec.heading}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="pt-1 flex flex-wrap gap-1.5">
                  {chapter.themes.map((theme) => (
                    <span
                      key={theme}
                      className="px-2 py-0.5 rounded bg-charcoal text-[11px] font-mono text-parchment/75 border border-parchment/10"
                    >
                      {theme}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-parchment/15 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5 text-xs font-mono text-parchment/65">
                  <div>
                    Est. {chapter.readingTime} min · Equality Index:{' '}
                    <span className="text-gold">{chapter.equalityIndex}%</span>
                  </div>
                  {hasQuizAnswer && (
                    <div className="text-[10px] text-gold">
                      ✓ Comprehension Checkpoint Answered
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setChapterByNumber(chapter.number);
                      navigate('/explore');
                    }}
                  >
                    <Compass className="w-3.5 h-3.5 text-gold" />
                    <span>View 3D State</span>
                  </Button>

                  <Link to={`/story/${chapter.id}`}>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => setChapterByNumber(chapter.number)}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Read Full Chapter</span>
                    </Button>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
