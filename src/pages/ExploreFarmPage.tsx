import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  RotateCcw,
  BookOpen,
  ArrowUpRight,
  Layers,
  X,
  Compass,
  Users,
  Play,
  Filter,
  Sparkles,
  Film,
  Sliders,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { FARM_LOCATIONS } from '@/data/farmLocations';
import { FARM_ENVIRONMENT_PRESETS } from '@/data/farmStates';
import { CHAPTERS } from '@/data/chapters';
import { CHARACTERS_DATA } from '@/data/charactersData';
import { CINEMATIC_EVENTS } from '@/data/cinematicEvents';
import { useStoryStore } from '@/store/useStoryStore';
import { CinematicDirectorHUD } from '@/components/CinematicDirector/CinematicDirectorHUD';
import { Button } from '@/components/ui/Button';

export function ExploreFarmPage() {
  const navigate = useNavigate();
  const [dockTab, setDockTab] = useState<
    'landmarks' | 'characters' | 'cinematics'
  >('landmarks');
  const [showStateInspector, setShowStateInspector] = useState(false);

  const {
    currentChapterNumber,
    currentFarmState,
    selectedLocationId,
    selectedCharacterId,
    activeCharacterAnim,
    characterChapterFilter,
    activeCinematicId,
    qualityPreset,
    setChapterByNumber,
    selectLocation,
    selectCharacter,
    setActiveCharacterAnim,
    setCharacterChapterFilter,
    startCinematic,
    setQualityPreset,
  } = useStoryStore();

  const activePreset =
    FARM_ENVIRONMENT_PRESETS[currentFarmState] ?? FARM_ENVIRONMENT_PRESETS.hope;

  const selectedLocation =
    FARM_LOCATIONS.find((loc) => loc.id === selectedLocationId) ?? null;

  const selectedCharacter =
    CHARACTERS_DATA.find((ch) => ch.id === selectedCharacterId) ?? null;

  const filteredCharacters =
    characterChapterFilter !== null
      ? CHARACTERS_DATA.filter((c) =>
          c.chaptersAppearing.includes(characterChapterFilter)
        )
      : CHARACTERS_DATA;

  // When a 3D Cinematic Sequence is active, display the Cinematic Director HUD
  if (activeCinematicId) {
    return <CinematicDirectorHUD />;
  }

  return (
    <div className="relative flex-1 flex flex-col justify-between p-4 lg:p-6 pointer-events-none select-none min-h-[calc(100vh-4.5rem)]">
      {/* TOP BAR: Chapter Environmental State Selector & Render Controls */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        {/* Environmental State Switcher (10 Chapter States) */}
        <div className="pointer-events-auto editorial-panel rounded-lg p-3 max-w-2xl space-y-2">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gold">
              <Compass className="w-3.5 h-3.5 text-barn" />
              <span>{activePreset.label}</span>
              <span className="text-parchment/50">·</span>
              <span className="text-parchment/80">{activePreset.season}</span>
            </div>
            <button
              type="button"
              onClick={() => setShowStateInspector((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono transition-colors ${
                showStateInspector
                  ? 'bg-gold text-charcoal font-bold'
                  : 'bg-barn/35 text-gold border border-barn/50 hover:bg-barn/50'
              }`}
            >
              <Sliders className="w-3 h-3" />
              <span>
                {showStateInspector ? 'Hide State Log' : 'Inspect 3D Changes'}
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {CHAPTERS.map((ch) => {
              const isActive = ch.number === currentChapterNumber;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setChapterByNumber(ch.number)}
                  className={`px-2 py-1 rounded text-[11px] font-mono transition-colors ${
                    isActive
                      ? 'bg-gold text-charcoal font-semibold'
                      : 'bg-brown/80 text-parchment/75 hover:text-parchment hover:bg-brown'
                  }`}
                  title={`Chapter ${ch.number}: ${ch.title} (${ch.farmState})`}
                >
                  {ch.number}. {ch.farmState}
                </button>
              );
            })}
          </div>
        </div>

        {/* Camera Reset, Character Chapter Filter & Render Quality Controls */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          {(selectedLocation || selectedCharacter) && (
            <Button
              variant="parchment"
              size="sm"
              onClick={() => {
                selectLocation(null);
                selectCharacter(null);
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Overview Camera</span>
            </Button>
          )}

          {/* Filter 3D Characters by Chapter */}
          <div className="editorial-panel rounded-lg px-3 py-1.5 flex items-center gap-2 text-xs font-mono">
            <Filter className="w-3.5 h-3.5 text-gold" />
            <span className="text-parchment/70 hidden sm:inline">Cast Filter:</span>
            <select
              value={characterChapterFilter ?? 'all'}
              onChange={(e) => {
                const val = e.target.value;
                setCharacterChapterFilter(val === 'all' ? null : Number(val));
              }}
              aria-label="Filter 3D characters by chapter"
              className="bg-brown text-parchment text-xs font-mono rounded px-2 py-0.5 border border-parchment/20 focus:outline-none focus:border-gold"
            >
              <option value="all">All 16 Characters</option>
              {CHAPTERS.map((ch) => (
                <option key={ch.number} value={ch.number}>
                  Ch. {ch.number}: {ch.title}
                </option>
              ))}
            </select>
          </div>

          <div className="editorial-panel rounded-lg px-3 py-1.5 flex items-center gap-1.5 text-xs font-mono">
            <Layers className="w-3.5 h-3.5 text-gold" />
            <span className="text-parchment/70 hidden sm:inline">Quality:</span>
            {(['low', 'medium', 'high'] as const).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setQualityPreset(q)}
                className={`px-2 py-0.5 rounded uppercase text-[10px] transition-colors ${
                  qualityPreset === q
                    ? 'bg-barn text-parchment font-semibold'
                    : 'text-parchment/60 hover:text-parchment'
                }`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* LEFT / FLOATING PANEL: Story-Driven Farm Transformation Inspector (Phase 5) */}
      <AnimatePresence>
        {showStateInspector && !selectedLocation && !selectedCharacter && (
          <motion.aside
            key={`state-inspector-${activePreset.chapter}`}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="pointer-events-auto self-start my-auto w-full max-w-md rounded-xl editorial-panel p-5 space-y-4 border border-gold/35"
          >
            <div className="flex items-start justify-between gap-3 border-b border-parchment/15 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold block">
                  Story-Driven Farm Transformation · Chapter {activePreset.chapter}
                </span>
                <h2 className="font-display text-2xl font-bold text-parchment">
                  {activePreset.label}
                </h2>
                <p className="text-xs font-mono text-parchment/70">
                  {activePreset.season} · Weather: {activePreset.weather}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowStateInspector(false)}
                className="p-1.5 rounded bg-brown text-parchment/70 hover:text-parchment"
                aria-label="Close transformation inspector"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Key Regime Indicators */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded bg-brown/80 border border-parchment/10">
                <span className="block text-[10px] font-mono text-parchment/60 uppercase">
                  Gate Sign
                </span>
                <span className="font-mono text-xs font-bold text-gold">
                  {activePreset.gateSignText}
                </span>
              </div>
              <div className="p-2 rounded bg-brown/80 border border-parchment/10">
                <span className="block text-[10px] font-mono text-parchment/60 uppercase">
                  Barn Wall
                </span>
                <span className="font-mono text-xs font-bold text-parchment">
                  {activePreset.commandmentsCount === 0
                    ? 'Pre-Law'
                    : activePreset.commandmentsCount === 1
                    ? '1 Maxim'
                    : `${activePreset.commandmentsCount} Laws`}
                </span>
              </div>
              <div className="p-2 rounded bg-brown/80 border border-parchment/10">
                <span className="block text-[10px] font-mono text-parchment/60 uppercase">
                  Equality
                </span>
                <span className="font-mono text-xs font-bold text-gold">
                  {activePreset.equalityIndex}%
                </span>
              </div>
            </div>

            <p className="text-xs text-parchment/85 leading-relaxed">
              {activePreset.politicalSummary}
            </p>

            <div className="space-y-1.5">
              <p className="text-[10px] font-mono uppercase tracking-widest text-gold">
                Active 3D Environmental &amp; Architectural Changes
              </p>
              <ul className="space-y-1.5 text-xs text-parchment/80">
                {activePreset.visualChanges.map((change, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-gold font-bold">&bull;</span>
                    <span>{change}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stepper Controls Across Chapters 1–10 */}
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-parchment/15">
              <button
                type="button"
                disabled={currentChapterNumber <= 1}
                onClick={() => setChapterByNumber(currentChapterNumber - 1)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-brown text-parchment text-xs font-mono disabled:opacity-40 hover:bg-gold hover:text-charcoal transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev State</span>
              </button>

              <Button
                variant="primary"
                size="sm"
                onClick={() =>
                  navigate(`/story/chapter-${activePreset.chapter}`)
                }
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read Ch. {activePreset.chapter}</span>
              </Button>

              <button
                type="button"
                disabled={currentChapterNumber >= 10}
                onClick={() => setChapterByNumber(currentChapterNumber + 1)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-brown text-parchment text-xs font-mono disabled:opacity-40 hover:bg-gold hover:text-charcoal transition-colors"
              >
                <span>Next State</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* RIGHT SLIDE-IN PANEL: Selected Location OR Selected Character */}
      <AnimatePresence mode="wait">
        {selectedLocation && (
          <motion.aside
            key={`loc-${selectedLocation.id}`}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto self-end my-auto w-full max-w-md rounded-xl editorial-panel p-6 space-y-5 max-h-[74vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 border-b border-parchment/15 pb-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-gold block">
                  {selectedLocation.badge}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-parchment mt-0.5">
                  {selectedLocation.name}
                </h2>
                <p className="text-xs font-mono text-parchment/70 mt-1">
                  {selectedLocation.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => selectLocation(null)}
                className="p-1.5 rounded bg-brown text-parchment/70 hover:text-parchment"
                aria-label="Close location panel and return to farm overview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-parchment/85 leading-relaxed">
              {selectedLocation.summary}
            </p>

            <div className="p-3.5 rounded bg-brown/70 border border-parchment/15 space-y-1">
              <p className="text-[10px] font-mono uppercase tracking-widest text-gold">
                Narrative &amp; Symbolic Role
              </p>
              <p className="text-xs text-parchment/80 leading-relaxed">
                {selectedLocation.narrativeRole}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-widest text-gold">
                Key Events at This Landmark
              </p>
              <ul className="space-y-1.5 text-xs text-parchment/80">
                {selectedLocation.keyEvents.map((ev, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-barn font-bold">&bull;</span>
                    <span>{ev}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 pt-2 border-t border-parchment/15">
              <p className="text-[10px] font-mono uppercase tracking-widest text-parchment/60">
                Associated Chapters: {selectedLocation.associatedChapters.join(', ')}
              </p>
              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <Button
                  variant="primary"
                  size="sm"
                  className="flex-1"
                  onClick={() => navigate(selectedLocation.primaryRoute)}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{selectedLocation.primaryRouteLabel}</span>
                </Button>

                {selectedLocation.secondaryRoute && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => navigate(selectedLocation.secondaryRoute!)}
                  >
                    <span>{selectedLocation.secondaryRouteLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Button>
                )}
              </div>

              <button
                type="button"
                onClick={() => selectLocation(null)}
                className="w-full pt-2 text-center text-xs font-mono uppercase tracking-wider text-parchment/60 hover:text-gold transition-colors"
              >
                &larr; Return to Main Farm Overview
              </button>
            </div>
          </motion.aside>
        )}

        {selectedCharacter && (
          <motion.aside
            key={`char-${selectedCharacter.id}`}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto self-end my-auto w-full max-w-lg rounded-xl editorial-panel p-6 space-y-5 max-h-[74vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-parchment/15 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded bg-barn/30 text-gold border border-barn/40">
                    {selectedCharacter.category === 'main'
                      ? 'Main Character'
                      : 'Supporting Cast'}
                  </span>
                  <span className="text-[11px] font-mono text-parchment/70">
                    {selectedCharacter.species}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-parchment mt-1">
                  {selectedCharacter.name}
                </h2>
                <p className="text-xs font-mono text-gold mt-0.5">
                  {selectedCharacter.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => selectCharacter(null)}
                className="p-1.5 rounded bg-brown text-parchment/70 hover:text-parchment"
                aria-label="Close character panel and return to farm overview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Live 3D Animation Controls */}
            <div className="p-3.5 rounded-lg bg-brown/80 border border-gold/25 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Live 3D Character Animation
                </span>
                <span className="text-[10px] font-mono text-parchment/60">
                  Turned toward camera
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {selectedCharacter.animations.map((anim) => {
                  const isActive = activeCharacterAnim === anim.id;
                  return (
                    <button
                      key={anim.id}
                      type="button"
                      onClick={() => setActiveCharacterAnim(anim.id)}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-left text-xs font-mono transition-colors ${
                        isActive
                          ? 'bg-gold text-charcoal font-bold'
                          : 'bg-charcoal/70 text-parchment/80 hover:text-parchment hover:bg-charcoal'
                      }`}
                      title={anim.description}
                    >
                      <Play className="w-3 h-3 shrink-0" />
                      <span className="truncate">{anim.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Signature Quote */}
            <blockquote className="border-l-2 border-gold pl-3.5 italic font-serif text-sm text-parchment/90">
              {selectedCharacter.signatureQuote}
            </blockquote>

            {/* 1. Character Introduction */}
            <div className="space-y-1">
              <h3 className="text-[11px] font-mono uppercase tracking-widest text-gold">
                1. Character Introduction
              </h3>
              <p className="text-xs text-parchment/85 leading-relaxed">
                {selectedCharacter.introduction}
              </p>
            </div>

            {/* 2. Personality Traits */}
            <div className="space-y-1.5">
              <h3 className="text-[11px] font-mono uppercase tracking-widest text-gold">
                2. Personality Traits
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {selectedCharacter.personality.map((trait) => (
                  <span
                    key={trait}
                    className="px-2.5 py-0.5 rounded-full bg-brown border border-parchment/15 text-[11px] font-mono text-parchment/85"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            {/* 3. Role in the Novel */}
            <div className="space-y-1">
              <h3 className="text-[11px] font-mono uppercase tracking-widest text-gold">
                3. Role in the Novel
              </h3>
              <p className="text-xs text-parchment/85 leading-relaxed">
                {selectedCharacter.roleInNovel}
              </p>
            </div>

            {/* 4. Important Events */}
            <div className="space-y-1.5">
              <h3 className="text-[11px] font-mono uppercase tracking-widest text-gold">
                4. Important Events
              </h3>
              <ul className="space-y-1 text-xs text-parchment/80">
                {selectedCharacter.importantEvents.map((ev, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-barn font-bold">&bull;</span>
                    <span>{ev}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 5. Relationships (Clickable to focus related character in 3D!) */}
            <div className="space-y-1.5">
              <h3 className="text-[11px] font-mono uppercase tracking-widest text-gold">
                5. Key Relationships (Click to Focus in 3D)
              </h3>
              <div className="space-y-1.5">
                {selectedCharacter.relationships.map((rel) => (
                  <button
                    key={rel.targetId}
                    type="button"
                    onClick={() => selectCharacter(rel.targetId)}
                    className="w-full text-left p-2.5 rounded bg-brown/70 hover:bg-brown border border-parchment/15 hover:border-gold/40 transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-serif font-bold text-parchment">
                        {rel.targetName}
                      </span>
                      <span className="text-[10px] font-mono text-gold uppercase">
                        {rel.relation} &rarr;
                      </span>
                    </div>
                    <p className="text-[11px] text-parchment/75 mt-0.5">
                      {rel.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* 6. Character Development */}
            <div className="space-y-1">
              <h3 className="text-[11px] font-mono uppercase tracking-widest text-gold">
                6. Character Development
              </h3>
              <p className="text-xs text-parchment/85 leading-relaxed">
                {selectedCharacter.characterDevelopment}
              </p>
            </div>

            {/* 7. Symbolism / Allegorical Meaning */}
            <div className="p-3.5 rounded bg-barn/20 border border-barn/40 space-y-1">
              <h3 className="text-[11px] font-mono uppercase tracking-widest text-gold">
                7. Historical &amp; Political Symbolism
              </h3>
              <p className="text-xs text-parchment/90 leading-relaxed">
                {selectedCharacter.symbolism}
              </p>
            </div>

            {/* 8. Chapters Where the Character Appears */}
            <div className="space-y-2 pt-2 border-t border-parchment/15">
              <h3 className="text-[11px] font-mono uppercase tracking-widest text-gold">
                8. Chapters Appearing (Click to Read Chapter)
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {selectedCharacter.chaptersAppearing.map((chNum) => (
                  <button
                    key={chNum}
                    type="button"
                    onClick={() => navigate(`/story/chapter-${chNum}`)}
                    className="px-2.5 py-1 rounded bg-brown hover:bg-gold hover:text-charcoal text-parchment text-xs font-mono transition-colors"
                  >
                    Ch. {chNum}
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <Button
                  variant="primary"
                  size="sm"
                  className="flex-1"
                  onClick={() => navigate(`/characters/${selectedCharacter.id}`)}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Open Full 3D Studio Dossier</span>
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => navigate('/characters')}
                >
                  <span>All 16 Profiles</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* BOTTOM DOCK: Switchable Landmarks, 16 Characters & 6 Cinematic Events */}
      <div className="pointer-events-auto mx-auto w-full max-w-5xl editorial-panel rounded-xl p-2.5 space-y-2">
        <div className="flex items-center justify-between gap-2 px-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setDockTab('landmarks')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono uppercase tracking-wider transition-colors ${
                dockTab === 'landmarks'
                  ? 'bg-barn text-parchment font-semibold'
                  : 'text-parchment/70 hover:text-parchment'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>6 Landmarks</span>
            </button>
            <button
              type="button"
              onClick={() => setDockTab('characters')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono uppercase tracking-wider transition-colors ${
                dockTab === 'characters'
                  ? 'bg-barn text-parchment font-semibold'
                  : 'text-parchment/70 hover:text-parchment'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>3D Characters ({filteredCharacters.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setDockTab('cinematics')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono uppercase tracking-wider transition-colors ${
                dockTab === 'cinematics'
                  ? 'bg-gold text-charcoal font-bold'
                  : 'text-gold/85 hover:text-gold bg-brown/60'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>6 Cinematic Events</span>
            </button>
          </div>

          <span className="text-[11px] font-mono text-parchment/60 hidden md:inline">
            {dockTab === 'landmarks'
              ? 'Select a landmark to fly the camera and inspect its history'
              : dockTab === 'characters'
              ? 'Select a character to focus the camera and trigger 3D animations'
              : 'Launch any skippable 3D choreographed story sequence'}
          </span>
        </div>

        {dockTab === 'landmarks' && (
          <div className="flex items-center justify-between gap-2 overflow-x-auto pb-0.5">
            {FARM_LOCATIONS.map((loc) => {
              const isSelected = selectedLocationId === loc.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => selectLocation(isSelected ? null : loc.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-sans font-medium whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-gold text-charcoal font-semibold shadow'
                      : 'bg-brown/75 text-parchment/85 hover:text-parchment hover:bg-brown'
                  }`}
                >
                  <MapPin
                    className={`w-3.5 h-3.5 ${
                      isSelected ? 'text-charcoal' : 'text-barn'
                    }`}
                  />
                  <span>{loc.name}</span>
                </button>
              );
            })}
          </div>
        )}

        {dockTab === 'characters' && (
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
            {filteredCharacters.map((char) => {
              const isSelected = selectedCharacterId === char.id;
              return (
                <button
                  key={char.id}
                  type="button"
                  onClick={() => selectCharacter(isSelected ? null : char.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-sans font-medium whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-gold text-charcoal font-semibold shadow'
                      : 'bg-brown/75 text-parchment/85 hover:text-parchment hover:bg-brown'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: char.colorAccent }}
                  />
                  <span>{char.name}</span>
                </button>
              );
            })}
          </div>
        )}

        {dockTab === 'cinematics' && (
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
            {CINEMATIC_EVENTS.map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => startCinematic(ev.id)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-sans font-medium whitespace-nowrap bg-brown/85 text-parchment hover:bg-gold hover:text-charcoal border border-gold/25 transition-all"
              >
                <Play className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>
                  0{ev.number}. {ev.title} (Ch. {ev.chapterNumber})
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
