import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Compass,
  MessageCircle,
  Play,
  Sparkles,
  Users,
} from 'lucide-react';
import { CHARACTERS_DATA } from '@/data/charactersData';
import { CharacterAnimState } from '@/types/story';
import { CharacterStudioCanvas } from '@/three/Characters/CharacterStudioCanvas';
import { useStoryStore } from '@/store/useStoryStore';
import { useCompanionStore } from '@/store/useCompanionStore';
import { Button } from '@/components/ui/Button';

export function CharacterProfilePage() {
  const { characterId } = useParams<{ characterId: string }>();
  const navigate = useNavigate();
  const selectCharacter = useStoryStore((s) => s.selectCharacter);
  const openCompanion = useCompanionStore((s) => s.openCompanion);

  const character =
    CHARACTERS_DATA.find((c) => c.id === characterId) ?? CHARACTERS_DATA[0];

  const [animState, setAnimState] = useState<CharacterAnimState>('action');
  const [napoleonChapter10, setNapoleonChapter10] = useState<boolean>(false);

  const activeClipInfo =
    character.animations.find((a) => a.id === animState) ??
    character.animations[0];

  const handleViewIn3DFarm = () => {
    selectCharacter(character.id);
    navigate('/explore');
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-6 lg:px-12 py-12 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/characters"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-parchment/70 hover:text-gold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to All 16 Character Profiles</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() =>
              openCompanion({
                featureMode: 'character-chat',
                characterId: character.id,
              })
            }
          >
            <MessageCircle className="w-4 h-4 text-gold" />
            <span>Chat with {character.name}</span>
          </Button>

          <Button variant="primary" size="sm" onClick={handleViewIn3DFarm}>
            <Compass className="w-4 h-4" />
            <span>Focus {character.name} in 3D Farm</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Interactive 3D Character Studio Turntable & Animation Controls */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
          <div className="rounded-xl editorial-panel p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-widest text-gold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                3D Character Turntable Studio
              </span>
              <span className="text-[11px] font-mono text-parchment/60">
                Drag to rotate · Scroll to zoom
              </span>
            </div>

            <div className="h-[360px] w-full rounded-lg overflow-hidden border border-parchment/15">
              <CharacterStudioCanvas
                character={character}
                animState={animState}
                chapterOverride={
                  character.id === 'napoleon' && napoleonChapter10 ? 10 : 1
                }
              />
            </div>

            {/* Animation Clip Controls */}
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-gold uppercase tracking-wider">
                  Trigger 3D Animation Clip
                </span>
                {character.id === 'napoleon' && (
                  <button
                    type="button"
                    onClick={() => setNapoleonChapter10((v) => !v)}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                      napoleonChapter10
                        ? 'bg-barn text-parchment font-semibold'
                        : 'bg-brown text-parchment/75 hover:text-parchment'
                    }`}
                  >
                    {napoleonChapter10
                      ? 'Ch. 10 Bipedal Coat: ON'
                      : 'Toggle Ch. 10 Bipedal Stance'}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {character.animations.map((clip) => {
                  const isActive = animState === clip.id;
                  return (
                    <button
                      key={clip.id}
                      type="button"
                      onClick={() => setAnimState(clip.id)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-left text-xs font-mono transition-all ${
                        isActive
                          ? 'bg-gold text-charcoal font-bold shadow'
                          : 'bg-brown text-parchment/80 hover:text-parchment hover:bg-brown/90'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{clip.label}</span>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-parchment/75 bg-brown/60 rounded p-2.5 border border-parchment/10">
                <strong className="text-gold font-mono">
                  {activeClipInfo.label}:
                </strong>{' '}
                {activeClipInfo.description}
              </p>
            </div>
          </div>

          {/* Quick Jump to Other Characters */}
          <div className="rounded-xl editorial-panel p-5 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-gold flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              <span>Switch Character Dossier</span>
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {CHARACTERS_DATA.map((c) => (
                <Link
                  key={c.id}
                  to={`/characters/${c.id}`}
                  className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
                    c.id === character.id
                      ? 'bg-gold text-charcoal font-bold'
                      : 'bg-brown text-parchment/75 hover:text-parchment'
                  }`}
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Complete 9-Section Literary Character Dossier */}
        <article className="lg:col-span-7 rounded-xl editorial-panel p-8 md:p-10 space-y-8">
          {/* 1. Name, Title, Species & Signature Quote */}
          <div className="space-y-3 border-b border-parchment/15 pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-widest text-gold">
              <span className="px-2.5 py-0.5 rounded bg-barn/30 border border-barn/50">
                {character.category === 'main'
                  ? 'Main Character'
                  : 'Supporting Character'}
              </span>
              <span>·</span>
              <span>{character.species}</span>
              <span>·</span>
              <span className="text-parchment/70">Faction: {character.faction}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-bold text-parchment">
              {character.name}
            </h1>
            <p className="text-base font-mono text-gold">{character.title}</p>

            <blockquote className="mt-4 border-l-4 border-gold pl-4 py-1 italic font-serif text-lg text-parchment/95">
              {character.signatureQuote}
            </blockquote>
          </div>

          {/* 2. Character Introduction */}
          <section className="space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-widest text-gold">
              1. Character Introduction
            </h2>
            <p className="text-base text-parchment/90 leading-relaxed">
              {character.introduction}
            </p>
          </section>

          {/* 3. Personality Traits */}
          <section className="space-y-2.5">
            <h2 className="text-xs font-mono uppercase tracking-widest text-gold">
              2. Personality Traits
            </h2>
            <div className="flex flex-wrap gap-2">
              {character.personality.map((trait) => (
                <span
                  key={trait}
                  className="px-3 py-1 rounded-full bg-brown border border-parchment/15 text-xs font-mono text-parchment"
                >
                  {trait}
                </span>
              ))}
            </div>
          </section>

          {/* 4. Role in the Novel */}
          <section className="space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-widest text-gold">
              3. Role in the Novel
            </h2>
            <p className="text-base text-parchment/90 leading-relaxed">
              {character.roleInNovel}
            </p>
          </section>

          {/* 5. Important Events */}
          <section className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-gold">
              4. Important Events Across the Narrative
            </h2>
            <ul className="space-y-2 text-sm text-parchment/85">
              {character.importantEvents.map((ev, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-lg bg-brown/60 border border-parchment/10"
                >
                  <span className="font-mono text-xs font-bold text-gold mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{ev}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 6. Relationships */}
          <section className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-gold">
              5. Relationships with Other Figures
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {character.relationships.map((rel) => (
                <Link
                  key={rel.targetId}
                  to={`/characters/${rel.targetId}`}
                  className="p-4 rounded-lg bg-brown/75 hover:bg-brown border border-parchment/15 hover:border-gold transition-all space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-base text-parchment">
                      {rel.targetName}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-charcoal text-gold">
                      {rel.relation}
                    </span>
                  </div>
                  <p className="text-xs text-parchment/80 leading-relaxed">
                    {rel.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>

          {/* 7. Character Development */}
          <section className="space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-widest text-gold">
              6. Character Development &amp; Arc
            </h2>
            <p className="text-base text-parchment/90 leading-relaxed">
              {character.characterDevelopment}
            </p>
          </section>

          {/* 8. Historical & Allegorical Symbolism */}
          <section className="p-5 rounded-xl bg-barn/20 border border-barn/45 space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-widest text-gold">
              7. Historical &amp; Political Symbolism
            </h2>
            <p className="text-sm sm:text-base text-parchment/95 leading-relaxed">
              {character.symbolism}
            </p>
          </section>

          {/* 9. Chapters Where Character Appears */}
          <section className="space-y-3 pt-4 border-t border-parchment/15">
            <h2 className="text-xs font-mono uppercase tracking-widest text-gold">
              8. Chapters Where {character.name} Appears
            </h2>
            <div className="flex flex-wrap gap-2">
              {character.chaptersAppearing.map((chNum) => (
                <Link key={chNum} to={`/story/chapter-${chNum}`}>
                  <Button variant="secondary" size="sm">
                    <BookOpen className="w-3.5 h-3.5 text-gold" />
                    <span>Read Chapter {chNum}</span>
                  </Button>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
