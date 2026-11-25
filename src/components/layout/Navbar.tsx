import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Volume2,
  VolumeX,
  Sparkles,
  ChevronDown,
  Menu,
  X,
  Compass,
} from 'lucide-react';
import { useStoryStore } from '@/store/useStoryStore';
import { useCompanionStore } from '@/store/useCompanionStore';
import { FARM_ENVIRONMENT_PRESETS } from '@/data/farmStates';

const MAIN_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Explore Farm', path: '/explore' },
  { label: 'The Story', path: '/story' },
  { label: 'Characters', path: '/characters' },
  { label: 'Commandments', path: '/commandments' },
];

const EXPERIENCE_LINKS = [
  { label: 'The Propaganda Room', path: '/propaganda', tag: 'Analysis' },
  { label: 'Windmill Simulator', path: '/windmill', tag: '3D Sim' },
  { label: 'Character Relationships', path: '/relationships', tag: 'Graph' },
  { label: 'Story Timeline', path: '/timeline', tag: '10 Chapters' },
  { label: 'Quiz Arena', path: '/quiz', tag: 'Checkpoint' },
];

export function Navbar() {
  const location = useLocation();
  const [experiencesOpen, setExperiencesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const {
    currentChapterNumber,
    currentFarmState,
    isAudioMuted,
    isReducedMotion,
    toggleAudioMute,
    toggleReducedMotion,
  } = useStoryStore();
  const toggleCompanion = useCompanionStore((s) => s.toggleCompanion);

  const activePreset =
    FARM_ENVIRONMENT_PRESETS[currentFarmState] ?? FARM_ENVIRONMENT_PRESETS.hope;

  const isActive = (path: string) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-40 h-[4.5rem] bg-charcoal/90 backdrop-blur-md border-b border-parchment/15 px-4 lg:px-8 flex items-center justify-between">
      {/* Brand Identity */}
      <div className="flex items-center gap-5">
        <Link
          to="/"
          className="flex items-center gap-3 text-parchment hover:text-gold transition-colors"
        >
          <span className="w-8 h-8 rounded-full bg-barn flex items-center justify-center border border-gold/50">
            <Compass className="w-4 h-4 text-parchment" />
          </span>
          <div className="flex flex-col">
            <span className="font-display font-bold tracking-[0.16em] text-sm uppercase leading-none">
              Animal Farm
            </span>
            <span className="font-mono text-[10px] text-parchment/60 tracking-widest uppercase mt-1">
              Ch. {currentChapterNumber} · {activePreset.state}
            </span>
          </div>
        </Link>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
        {MAIN_LINKS.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`px-3.5 py-2 rounded text-xs font-sans font-medium tracking-wider uppercase transition-colors ${
              isActive(item.path)
                ? 'bg-brown text-gold border border-parchment/20'
                : 'text-parchment/80 hover:text-parchment hover:bg-brown/50'
            }`}
          >
            {item.label}
          </Link>
        ))}

        {/* Experiences Dropdown */}
        <div
          className="relative"
          onMouseEnter={() => setExperiencesOpen(true)}
          onMouseLeave={() => setExperiencesOpen(false)}
        >
          <button
            type="button"
            onClick={() => setExperiencesOpen((o) => !o)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-sans font-medium tracking-wider uppercase transition-colors ${
              EXPERIENCE_LINKS.some((e) => location.pathname.startsWith(e.path))
                ? 'bg-brown text-gold border border-parchment/20'
                : 'text-parchment/80 hover:text-parchment hover:bg-brown/50'
            }`}
          >
            <span>Experiences</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>

          {experiencesOpen && (
            <div className="absolute right-0 mt-1 w-64 rounded-lg editorial-panel p-2 space-y-1 z-50">
              {EXPERIENCE_LINKS.map((exp) => (
                <Link
                  key={exp.path}
                  to={exp.path}
                  onClick={() => setExperiencesOpen(false)}
                  className="flex items-center justify-between px-3 py-2 rounded text-xs text-parchment hover:bg-brown hover:text-gold transition-colors"
                >
                  <span>{exp.label}</span>
                  <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 rounded bg-charcoal text-parchment/60">
                    {exp.tag}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link
          to="/about"
          className={`px-3.5 py-2 rounded text-xs font-sans font-medium tracking-wider uppercase transition-colors ${
            isActive('/about')
              ? 'bg-brown text-gold border border-parchment/20'
              : 'text-parchment/80 hover:text-parchment hover:bg-brown/50'
          }`}
        >
          About
        </Link>
      </nav>

      {/* Utility Controls (Companion, Motion, Audio, Mobile Menu) */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggleCompanion}
          title="Open The Reading Companion"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-gold/45 bg-brown text-gold hover:bg-gold hover:text-charcoal text-xs font-mono uppercase tracking-wider transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Companion</span>
        </button>

        <button
          type="button"
          onClick={toggleReducedMotion}
          title={isReducedMotion ? 'Enable 3D animations' : 'Reduce motion'}
          className={`p-2 rounded border text-xs transition-colors ${
            !isReducedMotion
              ? 'border-parchment/20 bg-brown text-gold'
              : 'border-transparent text-parchment/50 hover:text-parchment'
          }`}
          aria-label="Toggle reduced motion"
        >
          <Sparkles className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={toggleAudioMute}
          title={isAudioMuted ? 'Unmute pastoral atmosphere' : 'Mute audio'}
          className={`p-2 rounded border transition-colors ${
            !isAudioMuted
              ? 'border-gold/50 bg-brown text-gold'
              : 'border-parchment/20 bg-brown/60 text-parchment/70 hover:text-parchment'
          }`}
          aria-label="Toggle audio mute"
        >
          {isAudioMuted ? (
            <VolumeX className="w-4 h-4" />
          ) : (
            <Volume2 className="w-4 h-4" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((m) => !m)}
          className="lg:hidden p-2 rounded border border-parchment/20 bg-brown text-parchment"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[4.5rem] bg-charcoal border-b border-parchment/20 p-6 space-y-4 z-50">
          <div className="grid grid-cols-2 gap-2">
            {[...MAIN_LINKS, { label: 'About', path: '/about' }].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded bg-brown/70 text-xs font-mono uppercase tracking-wider text-parchment hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="pt-2 border-t border-parchment/15 space-y-1.5">
            <p className="text-[10px] font-mono uppercase tracking-widest text-gold">
              Interactive Experiences
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {EXPERIENCE_LINKS.map((exp) => (
                <Link
                  key={exp.path}
                  to={exp.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-1.5 rounded bg-brown/40 text-xs text-parchment/90 flex items-center justify-between"
                >
                  <span>{exp.label}</span>
                  <span className="font-mono text-[10px] text-gold">{exp.tag}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
