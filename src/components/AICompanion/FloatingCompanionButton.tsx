import React from 'react';
import { Sparkles, ShieldCheck, BookOpen } from 'lucide-react';
import { useCompanionStore } from '@/store/useCompanionStore';
import { useStoryStore } from '@/store/useStoryStore';

export const FloatingCompanionButton: React.FC = () => {
  const isOpen = useCompanionStore((s) => s.isOpen);
  const readingMode = useCompanionStore((s) => s.readingMode);
  const openCompanion = useCompanionStore((s) => s.openCompanion);
  const currentChapterNumber = useStoryStore((s) => s.currentChapterNumber);
  const paperTheme = useStoryStore((s) => s.paperTheme);

  if (isOpen) return null;

  const isParchment = paperTheme === 'parchment';

  const badgeLabel =
    readingMode === 'spoiler-free'
      ? `Ch. 1–${currentChapterNumber} Safe`
      : readingMode === 'current-chapter'
      ? `Ch. ${currentChapterNumber} Only`
      : 'Full Book';

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      <button
        type="button"
        onClick={() => openCompanion()}
        aria-label="Open The Reading Companion"
        className={`group flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-2xl backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 ${
          isParchment
            ? 'border-[#b99b6b] bg-[#f5ebd6]/95 text-[#2b2118] shadow-[#2b2118]/20 hover:border-[#8a2be2]/60 hover:bg-[#efe1c6]'
            : 'border-amber-500/35 bg-stone-900/95 text-stone-100 shadow-black/60 hover:border-amber-400/70 hover:bg-stone-800'
        }`}
      >
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
            isParchment
              ? 'border-[#b99b6b] bg-[#e6d5b8] text-[#7c2d12]'
              : 'border-amber-500/30 bg-amber-500/15 text-amber-300'
          }`}
        >
          <Sparkles className="h-5 w-5" />
        </div>

        <div className="text-left">
          <div className="flex items-center gap-2">
            <span className="font-serif text-sm font-bold tracking-wide">
              The Reading Companion
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                readingMode === 'full-book'
                  ? isParchment
                    ? 'bg-red-900/15 text-red-900'
                    : 'bg-rose-500/20 text-rose-300'
                  : isParchment
                  ? 'bg-emerald-900/15 text-emerald-900'
                  : 'bg-emerald-500/20 text-emerald-300'
              }`}
            >
              {readingMode === 'full-book' ? (
                <BookOpen className="h-2.5 w-2.5" />
              ) : (
                <ShieldCheck className="h-2.5 w-2.5" />
              )}
              {badgeLabel}
            </span>
          </div>
          <p
            className={`text-[11px] ${
              isParchment ? 'text-[#5c4938]' : 'text-stone-400'
            }`}
          >
            Ask the book, decode symbolism, or chat with characters
          </p>
        </div>
      </button>
    </div>
  );
};
