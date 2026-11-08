import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Users, Filter, Compass, ArrowUpRight } from 'lucide-react';
import { CHARACTERS_DATA } from '@/data/charactersData';
import { CHAPTERS } from '@/data/chapters';
import { useStoryStore } from '@/store/useStoryStore';

export function CharactersPage() {
  const navigate = useNavigate();
  const selectCharacter = useStoryStore((s) => s.selectCharacter);
  const [chapterFilter, setChapterFilter] = useState<number | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'main' | 'supporting'>('all');

  const filteredCharacters = CHARACTERS_DATA.filter((char) => {
    const matchesChapter =
      chapterFilter === null || char.chaptersAppearing.includes(chapterFilter);
    const matchesCategory =
      categoryFilter === 'all' || char.category === categoryFilter;
    return matchesChapter && matchesCategory;
  });

  const handleLocateIn3DFarm = (characterId: string) => {
    selectCharacter(characterId);
    navigate('/explore');
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-6 lg:px-12 py-12 space-y-10">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-parchment/15 pb-8">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-gold">
            Dramatis Personae · 16 Interactive 3D Profiles
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-parchment">
            Characters of Animal Farm
          </h1>
          <p className="text-sm sm:text-base text-parchment/75 leading-relaxed">
            Explore all 8 main figures and 8 supporting characters/groups. Filter by
            chapter appearance, inspect their 3D animated turntable studio, or jump
            directly to their position in the interactive 3D farm.
          </p>
        </div>

        <div className="space-y-3">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-gold mr-2">
              <Users className="w-3.5 h-3.5" />
              <span>Cast Tier:</span>
            </span>
            {(
              [
                { id: 'all', label: 'All 16 Figures' },
                { id: 'main', label: 'Main Cast (8)' },
                { id: 'supporting', label: 'Supporting Cast (8)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`px-3 py-1 rounded text-xs font-mono transition-colors ${
                  categoryFilter === tab.id
                    ? 'bg-barn text-parchment font-semibold'
                    : 'bg-brown text-parchment/70 hover:text-parchment'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Chapter Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-gold mr-2">
              <Filter className="w-3.5 h-3.5" />
              <span>Chapter Filter:</span>
            </span>
            <button
              type="button"
              onClick={() => setChapterFilter(null)}
              className={`px-2.5 py-1 rounded text-xs font-mono ${
                chapterFilter === null
                  ? 'bg-gold text-charcoal font-semibold'
                  : 'bg-brown text-parchment/70 hover:text-parchment'
              }`}
            >
              All
            </button>
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setChapterFilter(ch.number)}
                className={`px-2 py-1 rounded text-xs font-mono ${
                  chapterFilter === ch.number
                    ? 'bg-gold text-charcoal font-semibold'
                    : 'bg-brown text-parchment/70 hover:text-parchment'
                }`}
                title={`Chapter ${ch.number}: ${ch.title}`}
              >
                {ch.number}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredCharacters.map((char) => (
          <article
            key={char.id}
            className="group rounded-xl editorial-panel p-6 flex flex-col justify-between gap-5 hover:border-gold/60 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 text-gold">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: char.colorAccent }}
                  />
                  <span>{char.species}</span>
                </span>
                <span className="px-2 py-0.5 rounded bg-brown text-[10px] uppercase tracking-wider text-parchment/70">
                  {char.category}
                </span>
              </div>

              <div>
                <Link to={`/characters/${char.id}`}>
                  <h2 className="font-display text-2xl font-bold text-parchment group-hover:text-gold transition-colors">
                    {char.name}
                  </h2>
                </Link>
                <p className="text-xs font-mono text-gold/90 mt-0.5">{char.title}</p>
              </div>

              <blockquote className="border-l-2 border-barn pl-2.5 italic font-serif text-xs text-parchment/80">
                {char.signatureQuote}
              </blockquote>

              <p className="text-xs text-parchment/80 leading-relaxed line-clamp-4">
                {char.introduction}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-parchment/15">
              <div className="flex flex-wrap gap-1.5">
                {char.personality.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded bg-brown text-[10px] font-mono text-parchment/80"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <p className="text-[11px] font-mono text-parchment/60">
                Chapters: {char.chaptersAppearing.join(', ')}
              </p>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  to={`/characters/${char.id}`}
                  className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded bg-barn hover:bg-barn-light text-parchment text-xs font-mono font-medium transition-colors"
                >
                  <span>3D Dossier</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => handleLocateIn3DFarm(char.id)}
                  className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded bg-brown hover:bg-gold hover:text-charcoal text-parchment text-xs font-mono transition-colors"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>In 3D Farm</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
