import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Scale,
  Compass,
  BookOpen,
  Paintbrush,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { COMMANDMENTS_WALL_DATA } from '@/data/literaryExperiencesData';
import { CHAPTERS } from '@/data/chapters';
import { useStoryStore } from '@/store/useStoryStore';
import { Button } from '@/components/ui/Button';

export function CommandmentsPage() {
  const navigate = useNavigate();
  const { currentChapterNumber, setChapterByNumber, selectLocation } =
    useStoryStore();
  const [selectedChapter, setSelectedChapter] = useState<number>(
    Math.max(2, currentChapterNumber)
  );

  const handleSelectChapter = (ch: number) => {
    setSelectedChapter(ch);
    setChapterByNumber(ch);
  };

  const handleInspectBarnIn3D = () => {
    setChapterByNumber(selectedChapter);
    selectLocation('barn');
    navigate('/explore');
  };

  return (
    <div className="max-w-6xl w-full mx-auto px-6 lg:px-12 py-12 space-y-10">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-parchment/15 pb-8">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gold">
            <Scale className="w-4 h-4 text-barn" />
            <span>The Tarred Barn Wall · Interactive Constitutional Tracker</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-parchment">
            The Seven Commandments
          </h1>
          <p className="text-sm sm:text-base text-parchment/75 leading-relaxed">
            Scrub across Chapters 1–10 below to witness how the “unalterable laws”
            inscribed by Snowball on the tarred end wall of the Big Barn are
            quietly rewritten at night by Squealer’s paint-brush.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="primary" size="sm" onClick={handleInspectBarnIn3D}>
            <Compass className="w-4 h-4" />
            <span>Inspect Ch. {selectedChapter} Barn Wall in 3D</span>
          </Button>
          <Link to={`/story/chapter-${selectedChapter}`}>
            <Button variant="secondary" size="sm">
              <BookOpen className="w-4 h-4 text-gold" />
              <span>Read Chapter {selectedChapter}</span>
            </Button>
          </Link>
        </div>
      </header>

      {/* Chapter 1–10 Timeline Selector */}
      <div className="editorial-panel rounded-xl p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <span className="uppercase tracking-wider text-gold">
            Select Chapter to Inspect the Tarred Barn Wall (Synced with 3D Farm):
          </span>
          <span className="text-parchment/70">
            Viewing Chapter {selectedChapter}:{' '}
            {CHAPTERS.find((c) => c.number === selectedChapter)?.title}
          </span>
        </div>

        <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
          {CHAPTERS.map((ch) => {
            const isActive = selectedChapter === ch.number;
            const hasWallEdit = [2, 6, 7, 8, 10].includes(ch.number);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleSelectChapter(ch.number)}
                className={`relative px-2.5 py-2 rounded-lg text-xs font-mono transition-all flex flex-col items-center gap-0.5 border ${
                  isActive
                    ? 'bg-gold text-charcoal font-bold border-gold shadow'
                    : 'bg-brown/85 text-parchment/80 border-parchment/15 hover:border-gold/50 hover:text-parchment'
                }`}
              >
                <span>Ch. {ch.number}</span>
                <span className="text-[9px] uppercase opacity-75 truncate max-w-full">
                  {ch.farmState}
                </span>
                {hasWallEdit && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isActive ? 'bg-barn' : 'bg-gold'
                    }`}
                    title="Constitutional change in this chapter"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* VISUAL TARRED BARN WALL REPLICA */}
      <section className="rounded-2xl border-2 border-charcoal bg-[#181A18] p-8 md:p-12 shadow-2xl space-y-6 relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-parchment/15 pb-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gold">
            <Paintbrush className="w-4 h-4 text-barn" />
            <span>Big Barn End Wall · Chapter {selectedChapter} Inscription</span>
          </div>
          <span className="text-xs font-mono text-parchment/60">
            {selectedChapter === 1
              ? 'Wall is blank tar prior to the Midsummer Rebellion'
              : selectedChapter === 10
              ? 'All 7 laws erased — replaced by a single two-line maxim'
              : 'White letters painted thirty feet above the ground'}
          </span>
        </div>

        {selectedChapter === 1 ? (
          <div className="py-12 text-center space-y-3">
            <p className="font-display text-2xl text-parchment/60 italic">
              [ Unpainted Black Tarred Wall — Pre-Rebellion ]
            </p>
            <p className="text-xs font-mono text-parchment/50 max-w-lg mx-auto">
              In Chapter 1, Old Major delivers his midnight speech inside the Big
              Barn. Snowball and Napoleon do not paint the Seven Commandments onto
              the tarred end wall until after Mr. Jones is expelled in Chapter 2.
            </p>
          </div>
        ) : selectedChapter === 10 ? (
          <div className="py-12 text-center space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-parchment/50">
              There was nothing there now except a single Commandment:
            </p>
            <blockquote className="font-display text-2xl sm:text-4xl font-bold tracking-wide text-parchment leading-snug max-w-2xl mx-auto">
              ALL ANIMALS ARE EQUAL
              <span className="block mt-2 text-barn-light">
                BUT SOME ANIMALS ARE MORE EQUAL THAN OTHERS
              </span>
            </blockquote>
          </div>
        ) : (
          <div className="space-y-4">
            {selectedChapter >= 3 && (
              <div className="p-3 rounded bg-brown/50 border border-gold/30 text-center">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold block">
                  Snowball’s Maxim Painted Above the Seven Commandments (Ch. 3+):
                </span>
                <p className="font-display text-lg font-bold text-parchment tracking-wider">
                  “FOUR LEGS GOOD, TWO LEGS BAD”
                </p>
              </div>
            )}

            <ol className="space-y-3 font-serif text-lg sm:text-xl">
              {COMMANDMENTS_WALL_DATA.map((cmd) => {
                const isModifiedOnWall =
                  selectedChapter >= cmd.chapterAltered &&
                  cmd.chapterAltered < 10;

                return (
                  <li
                    key={cmd.number}
                    className={`p-3.5 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-all ${
                      isModifiedOnWall
                        ? 'bg-barn/20 border-barn text-parchment'
                        : 'bg-charcoal/60 border-parchment/10 text-parchment/90'
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-sm text-gold font-bold">
                        {cmd.number}.
                      </span>
                      {isModifiedOnWall ? (
                        <span className="font-bold text-gold">
                          {cmd.alteredText}
                        </span>
                      ) : (
                        <span>{cmd.originalText}</span>
                      )}
                    </div>

                    {isModifiedOnWall && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-barn text-parchment text-[10px] font-mono uppercase tracking-wider shrink-0">
                        <Paintbrush className="w-3 h-3" />
                        Added Ch. {cmd.chapterAltered}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </section>

      {/* DETAILED 7-COMMANDMENT CONSTITUTIONAL DOSSIER */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-parchment">
          Constitutional Breakdown &amp; Historical Revisionism Log
        </h2>

        <div className="grid grid-cols-1 gap-4">
          {COMMANDMENTS_WALL_DATA.map((cmd) => {
            const isAltered = selectedChapter >= cmd.chapterAltered;
            const isViolated = selectedChapter >= cmd.violatedInChapter;

            return (
              <article
                key={cmd.number}
                className={`rounded-xl editorial-panel p-6 space-y-4 border transition-all ${
                  isAltered
                    ? 'border-barn'
                    : isViolated
                    ? 'border-gold/50'
                    : 'border-parchment/15'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-parchment/15 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-1 rounded bg-brown font-mono text-xs font-bold text-gold">
                      COMMANDMENT 0{cmd.number}
                    </span>
                    <span className="text-xs font-mono text-parchment/70">
                      First Violated: Ch. {cmd.violatedInChapter} · Wall Altered: Ch.{' '}
                      {cmd.chapterAltered}
                    </span>
                  </div>

                  {isAltered ? (
                    <span className="inline-flex items-center gap-1 text-xs font-mono uppercase text-barn-light font-semibold">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Rewritten on Wall (Ch. {cmd.chapterAltered})
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-mono uppercase text-gold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Original Text on Wall in Ch. {selectedChapter}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-lg bg-charcoal/70 border border-parchment/10 space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-parchment/60">
                      Original Chapter 2 Inscription
                    </span>
                    <p
                      className={`font-serif text-base ${
                        isAltered
                          ? 'line-through text-parchment/50'
                          : 'text-parchment font-semibold'
                      }`}
                    >
                      “{cmd.originalText}”
                    </p>
                  </div>

                  <div className="p-3.5 rounded-lg bg-barn/15 border border-barn/40 space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gold">
                      Revised Text (Chapter {cmd.chapterAltered})
                    </span>
                    <p className="font-serif text-base font-bold text-gold">
                      “{cmd.alteredText}”
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-parchment/85 pt-1">
                  <div>
                    <strong className="font-mono uppercase text-gold block mb-1">
                      How the Animals Reacted ({cmd.paintedBy}):
                    </strong>
                    <p className="leading-relaxed">{cmd.animalReaction}</p>
                  </div>
                  <div>
                    <strong className="font-mono uppercase text-gold block mb-1">
                      Political &amp; Literary Significance:
                    </strong>
                    <p className="leading-relaxed">{cmd.historicalMeaning}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
