import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  X,
  Film,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CINEMATIC_EVENTS } from '@/data/cinematicEvents';
import { useStoryStore } from '@/store/useStoryStore';
import {
  cinematicPlayback,
  resetCinematicPlayback,
} from '@/utils/cinematicPlayback';
import { Button } from '@/components/ui/Button';

export const CinematicDirectorHUD: React.FC = () => {
  const navigate = useNavigate();
  const activeCinematicId = useStoryStore((s) => s.activeCinematicId);
  const startCinematic = useStoryStore((s) => s.startCinematic);
  const stopCinematic = useStoryStore((s) => s.stopCinematic);

  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const event =
    CINEMATIC_EVENTS.find((e) => e.id === activeCinematicId) ?? null;

  // Poll lightweight shared playback ref at 20Hz for UI progress bar & captions
  useEffect(() => {
    if (!event) return;
    const interval = window.setInterval(() => {
      setProgress(cinematicPlayback.progress);
      setIsPlaying(cinematicPlayback.isPlaying);
    }, 50);
    return () => window.clearInterval(interval);
  }, [event]);

  // Allow Escape key to skip sequence
  useEffect(() => {
    if (!event) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        stopCinematic();
      } else if (e.key === ' ') {
        e.preventDefault();
        cinematicPlayback.isPlaying = !cinematicPlayback.isPlaying;
        setIsPlaying(cinematicPlayback.isPlaying);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [event, stopCinematic]);

  if (!event) return null;

  const activeBeatIndex = event.beats.findIndex(
    (b) => progress >= b.progressStart && progress <= b.progressEnd
  );
  const activeBeat =
    event.beats[activeBeatIndex >= 0 ? activeBeatIndex : event.beats.length - 1];

  const currentIdx = CINEMATIC_EVENTS.findIndex((e) => e.id === event.id);
  const prevEvent = CINEMATIC_EVENTS[currentIdx - 1] ?? null;
  const nextEvent = CINEMATIC_EVENTS[currentIdx + 1] ?? null;

  const handleTogglePlay = () => {
    if (cinematicPlayback.progress >= 1) {
      resetCinematicPlayback();
      setProgress(0);
      setIsPlaying(true);
      return;
    }
    cinematicPlayback.isPlaying = !cinematicPlayback.isPlaying;
    setIsPlaying(cinematicPlayback.isPlaying);
  };

  const handleRestart = () => {
    resetCinematicPlayback();
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <AnimatePresence>
      <motion.div
        key={event.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-x-0 top-[4.5rem] bottom-0 z-30 pointer-events-none flex flex-col justify-between p-4 sm:p-6"
      >
        {/* TOP CINEMATIC LETTERBOX BAR */}
        <div className="pointer-events-auto mx-auto w-full max-w-5xl rounded-xl editorial-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-gold/40 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-barn flex items-center justify-center text-parchment shrink-0">
              <Film className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-gold">
                <span>Cinematic Event 0{event.number} / 06</span>
                <span>·</span>
                <span>Chapter {event.chapterNumber}</span>
                <span>·</span>
                <span>State: {event.farmState}</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-parchment">
                {event.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                stopCinematic();
                navigate(`/story/chapter-${event.chapterNumber}`);
              }}
            >
              <BookOpen className="w-3.5 h-3.5 text-gold" />
              <span>Read Ch. {event.chapterNumber}</span>
            </Button>

            <Button
              variant="primary"
              size="sm"
              onClick={stopCinematic}
              title="Skip cinematic and return to interactive 3D farm (Esc)"
            >
              <SkipForward className="w-3.5 h-3.5" />
              <span>Skip Sequence</span>
            </Button>

            <button
              type="button"
              onClick={stopCinematic}
              className="p-2 rounded-lg bg-brown text-parchment/75 hover:text-parchment"
              aria-label="Close cinematic sequence"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* BOTTOM SUBTITLES & PLAYBACK SCRUBBER DOCK */}
        <div className="pointer-events-auto mx-auto w-full max-w-4xl rounded-xl editorial-panel p-5 space-y-4 border border-gold/40 shadow-2xl">
          {/* Active Beat Caption */}
          <div className="text-center space-y-1.5 px-2">
            <span className="inline-block px-2.5 py-0.5 rounded bg-barn/35 border border-barn/60 text-[11px] font-mono uppercase tracking-widest text-gold">
              {activeBeat.speaker}
            </span>
            <p className="font-serif text-base sm:text-lg text-parchment leading-relaxed">
              {activeBeat.caption}
            </p>
          </div>

          {/* Interactive Scrubber Bar with Beat Markers */}
          <div className="space-y-1.5">
            <div
              className="relative h-2.5 w-full rounded-full bg-brown cursor-pointer overflow-hidden border border-parchment/15"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const nextP = Math.max(
                  0,
                  Math.min(1, (e.clientX - rect.left) / rect.width)
                );
                cinematicPlayback.progress = nextP;
                setProgress(nextP);
              }}
            >
              <div
                className="h-full bg-gold transition-all duration-75"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
              {event.beats.map((b, idx) =>
                idx > 0 ? (
                  <div
                    key={idx}
                    className="absolute top-0 bottom-0 w-0.5 bg-charcoal/80"
                    style={{ left: `${b.progressStart * 100}%` }}
                  />
                ) : null
              )}
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-parchment/60">
              <span>
                Beat {Math.max(1, activeBeatIndex + 1)} of {event.beats.length}
              </span>
              <span className="truncate max-w-md hidden sm:inline text-parchment/70">
                Allegory: {event.historicalParallel}
              </span>
              <span>
                {Math.round(progress * event.durationSeconds)}s /{' '}
                {event.durationSeconds}s
              </span>
            </div>
          </div>

          {/* Transport Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-parchment/15">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gold text-charcoal font-mono text-xs font-bold hover:bg-gold-light transition-colors"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>{progress >= 1 ? 'Replay' : 'Resume'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brown text-parchment/85 hover:text-parchment font-mono text-xs transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restart</span>
              </button>
            </div>

            {/* Jump Between the 6 Cinematic Events */}
            <div className="flex items-center gap-1.5">
              {prevEvent && (
                <button
                  type="button"
                  onClick={() => startCinematic(prevEvent.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-brown text-parchment/80 hover:text-gold text-xs font-mono transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev Event</span>
                </button>
              )}
              {nextEvent && (
                <button
                  type="button"
                  onClick={() => startCinematic(nextEvent.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-brown text-parchment/80 hover:text-gold text-xs font-mono transition-colors"
                >
                  <span>Next Event</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

