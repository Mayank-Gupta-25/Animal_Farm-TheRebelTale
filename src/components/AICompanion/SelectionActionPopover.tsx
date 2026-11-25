import React from 'react';
import { Sparkles, Eye, MessageSquarePlus, X } from 'lucide-react';
import { SelectedPassageContext } from '@/types/companion';
import { useCompanionStore } from '@/store/useCompanionStore';
import { useStoryStore } from '@/store/useStoryStore';

interface SelectionActionPopoverProps {
  passage: SelectedPassageContext | null;
  onClear: () => void;
}

export const SelectionActionPopover: React.FC<SelectionActionPopoverProps> = ({
  passage,
  onClear,
}) => {
  const explainPassageInCompanion = useCompanionStore(
    (s) => s.explainPassageInCompanion
  );
  const openCompanion = useCompanionStore((s) => s.openCompanion);
  const sendMessage = useCompanionStore((s) => s.sendMessage);
  const paperTheme = useStoryStore((s) => s.paperTheme);

  if (!passage) return null;

  const isParchment = paperTheme === 'parchment';

  const handleExplainPassage = () => {
    void explainPassageInCompanion(passage);
    onClear();
  };

  const handleDecodeSymbolism = () => {
    openCompanion({
      featureMode: 'symbolism',
      selectedPassage: passage,
    });
    void sendMessage(
      `What is the literal meaning and deeper historical symbolism of this passage in Chapter ${passage.chapterNumber} ("${passage.sectionHeading}")?`,
      'symbolism'
    );
    onClear();
  };

  const handleAskCustom = () => {
    openCompanion({
      featureMode: 'ask',
      selectedPassage: passage,
    });
    onClear();
  };

  return (
    <div className="fixed bottom-24 left-1/2 z-50 w-[92vw] max-w-xl -translate-x-1/2 animate-fade-in">
      <div
        className={`flex flex-col gap-2.5 rounded-2xl border p-3.5 shadow-2xl backdrop-blur-md ${
          isParchment
            ? 'border-[#b99b6b] bg-[#f5ebd6]/95 text-[#2b2118]'
            : 'border-amber-500/40 bg-stone-900/95 text-stone-100'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <span
              className={`text-[10px] font-bold uppercase tracking-widest ${
                isParchment ? 'text-[#8c3b1b]' : 'text-amber-400'
              }`}
            >
              Selected Passage · Ch. {passage.chapterNumber} ({passage.sectionHeading})
            </span>
            <p
              className={`mt-0.5 line-clamp-2 font-serif text-xs italic ${
                isParchment ? 'text-[#4a3a2a]' : 'text-stone-300'
              }`}
            >
              “{passage.text}”
            </p>
          </div>
          <button
            type="button"
            onClick={onClear}
            aria-label="Dismiss passage selection"
            className={`rounded-lg p-1 transition-colors ${
              isParchment
                ? 'text-[#5c4938] hover:bg-[#e6d5b8]'
                : 'text-stone-400 hover:bg-stone-800 hover:text-stone-200'
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExplainPassage}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-amber-500"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Explain this passage
          </button>

          <button
            type="button"
            onClick={handleDecodeSymbolism}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
              isParchment
                ? 'border-[#b99b6b] bg-[#e6d5b8]/60 text-[#2b2118] hover:bg-[#e6d5b8]'
                : 'border-stone-700 bg-stone-800 text-stone-200 hover:border-amber-500/40 hover:text-amber-300'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            Hidden Symbolism
          </button>

          <button
            type="button"
            onClick={handleAskCustom}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
              isParchment
                ? 'border-[#b99b6b] bg-[#e6d5b8]/60 text-[#2b2118] hover:bg-[#e6d5b8]'
                : 'border-stone-700 bg-stone-800 text-stone-200 hover:border-amber-500/40 hover:text-amber-300'
            }`}
          >
            <MessageSquarePlus className="h-3.5 w-3.5" />
            Ask about selection
          </button>
        </div>
      </div>
    </div>
  );
};
