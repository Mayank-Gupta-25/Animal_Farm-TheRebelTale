import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import {
  Compass,
  Users,
  BookOpen,
  Scale,
  ArrowRight,
  Sparkles,
  MapPin,
  Eye,
} from 'lucide-react';
import { CHAPTERS } from '@/data/chapters';
import { FARM_LOCATIONS } from '@/data/farmLocations';
import { CHARACTERS_PREVIEW } from '@/data/charactersPreview';
import { FARM_ENVIRONMENT_PRESETS } from '@/data/farmStates';
import { useStoryStore } from '@/store/useStoryStore';
import { useGsapContext } from '@/hooks/useGsapTimeline';
import { Button } from '@/components/ui/Button';
import { FarmLocationId } from '@/types/story';

export function HomePage() {
  const navigate = useNavigate();
  const {
    currentChapterNumber,
    currentFarmState,
    setChapterByNumber,
    selectLocation,
  } = useStoryStore();

  const activePreset =
    FARM_ENVIRONMENT_PRESETS[currentFarmState] ?? FARM_ENVIRONMENT_PRESETS.hope;

  const pageScope = useGsapContext<HTMLDivElement>(() => {
    gsap.fromTo(
      '.hero-stagger',
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
      }
    );
  }, []);

  const handleInspectLandmark = (locationId: FarmLocationId) => {
    selectLocation(locationId);
    navigate('/explore');
  };

  return (
    <div ref={pageScope} className="w-full">
      {/* =====================================================================
          HERO SECTION — CINEMATIC INTRODUCTION (Section 14)
      ===================================================================== */}
      <section className="relative min-h-[calc(100vh-4.5rem)] flex flex-col justify-between px-6 lg:px-16 py-12 lg:py-20 max-w-7xl mx-auto">
        <div className="my-auto max-w-3xl space-y-6">
          <div className="hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-brown/90 border border-gold/40 text-xs font-mono uppercase tracking-[0.22em] text-gold">
            <Sparkles className="w-3.5 h-3.5 text-barn" />
            <span>George Orwell · Interactive 3D Adaptation</span>
          </div>

          <h1 className="hero-stagger font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-parchment leading-[0.98]">
            ANIMAL FARM
          </h1>

          <p className="hero-stagger font-mono text-xs sm:text-sm uppercase tracking-[0.28em] text-gold font-medium">
            A REVOLUTION. A PROMISE. A BETRAYAL.
          </p>

          <blockquote className="hero-stagger font-display italic text-xl sm:text-2xl text-parchment/90 border-l-2 border-barn pl-5 py-1 max-w-2xl leading-relaxed">
            &ldquo;All animals are equal. But what happens when equality becomes a privilege?&rdquo;
          </blockquote>

          <div className="hero-stagger pt-4 flex flex-wrap items-center gap-4">
            <Button
              variant="primary"
              size="lg"
              onClick={() => {
                selectLocation(null);
                navigate('/explore');
              }}
            >
              <Compass className="w-4 h-4" />
              <span>ENTER THE FARM</span>
            </Button>

            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/characters')}
            >
              <Users className="w-4 h-4 text-gold" />
              <span>EXPLORE THE CHARACTERS</span>
            </Button>
          </div>
        </div>

        {/* Live 3D Atmosphere State Preview Bar */}
        <div className="hero-stagger pt-10 border-t border-parchment/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-widest text-gold block">
              Live 3D Backdrop · {activePreset.label} ({activePreset.season})
            </span>
            <p className="text-xs text-parchment/75">{activePreset.atmosphereNote}</p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setChapterByNumber(ch.number)}
                className={`px-2.5 py-1 rounded text-xs font-mono transition-all ${
                  currentChapterNumber === ch.number
                    ? 'bg-gold text-charcoal font-semibold'
                    : 'bg-brown/75 text-parchment/70 hover:text-parchment border border-parchment/15'
                }`}
                title={`Preview Chapter ${ch.number}: ${ch.title} (${ch.farmState})`}
              >
                Ch.{ch.number}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 1: THE WORLD OF ANIMAL FARM (Interactive 3D Locations)
      ===================================================================== */}
      <section className="py-20 px-6 lg:px-16 border-t border-parchment/15 bg-charcoal/85 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-parchment/15 pb-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.25em] text-gold">
                01 · The World of Animal Farm
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-parchment">
                Six Landmarks of a Changing Pasture
              </h2>
              <p className="text-sm sm:text-base text-parchment/75 leading-relaxed">
                Every building and meadow on the farm witnesses the arc from idealistic liberation to totalitarian control. Select any landmark to fly the 3D camera directly to it.
              </p>
            </div>
            <Button
              variant="parchment"
              onClick={() => {
                selectLocation(null);
                navigate('/explore');
              }}
            >
              <span>Launch Full 3D Farm</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FARM_LOCATIONS.map((loc, idx) => (
              <motion.article
                key={loc.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                onClick={() => handleInspectLandmark(loc.id)}
                className="group cursor-pointer rounded-lg editorial-panel p-6 flex flex-col justify-between gap-6 hover:border-gold/70 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-gold">
                    <span>{loc.badge}</span>
                    <MapPin className="w-4 h-4 text-barn group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-parchment group-hover:text-gold transition-colors">
                    {loc.name}
                  </h3>
                  <p className="text-xs font-mono text-parchment/70">
                    {loc.subtitle}
                  </p>
                  <p className="text-sm text-parchment/80 leading-relaxed pt-1">
                    {loc.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-parchment/15 flex items-center justify-between text-xs font-mono uppercase tracking-wider">
                  <span className="text-parchment/60">
                    Chapters: {loc.associatedChapters.join(', ')}
                  </span>
                  <span className="text-gold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Focus in 3D &rarr;
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: THE PROMISE OF THE REVOLUTION
      ===================================================================== */}
      <section className="py-20 px-6 lg:px-16 border-t border-parchment/15 bg-brown/85 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-gold">
              02 · The Promise of the Revolution
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-parchment leading-tight">
              From the Lantern-Lit Barn to the Green Hoof &amp; Horn
            </h2>
            <p className="text-base text-parchment/85 leading-relaxed">
              When Old Major gathers the animals of Manor Farm in the dead of night, he speaks of a future where no creature is forced to surrender its milk, eggs, or breath to an idle master. Within months of his passing, a spontaneous Midsummer rebellion turns that dream into reality.
            </p>
            <p className="text-base text-parchment/75 leading-relaxed">
              Yet even on the first day of freedom, five buckets of frothy milk vanish while the animals are harvesting in the hayfield—marking the first quiet fracture between revolutionary solidarity and ruling-class privilege.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link to="/story/chapter-1">
                <Button variant="primary">
                  <BookOpen className="w-4 h-4" />
                  <span>Begin Reading Chapter 1</span>
                </Button>
              </Link>
              <Link to="/propaganda">
                <Button variant="secondary">
                  <span>Enter the Propaganda Room</span>
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg parchment-card p-8 space-y-5 shadow-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-barn font-semibold">
              Inscribed Upon the Tarred Gable Wall · Chapter II
            </p>
            <h3 className="font-display text-2xl font-bold text-charcoal">
              The Original Seven Commandments
            </h3>
            <ol className="space-y-2.5 text-sm font-serif-editorial text-charcoal/90 list-decimal list-inside">
              <li>Whatever goes upon two legs is an enemy.</li>
              <li>Whatever goes upon four legs, or has wings, is a friend.</li>
              <li>No animal shall wear clothes.</li>
              <li>No animal shall sleep in a bed.</li>
              <li>No animal shall drink alcohol.</li>
              <li>No animal shall kill any other animal.</li>
              <li className="font-bold text-forest">All animals are equal.</li>
            </ol>
            <div className="pt-3 border-t border-charcoal/20 flex items-center justify-between">
              <span className="text-xs font-mono text-charcoal/70">
                Unalterable Law of Animalism
              </span>
              <Link
                to="/commandments"
                className="text-xs font-mono uppercase tracking-wider font-semibold text-barn hover:underline"
              >
                Track Alterations &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: THE CHARACTERS
      ===================================================================== */}
      <section className="py-20 px-6 lg:px-16 border-t border-parchment/15 bg-charcoal/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-parchment/15 pb-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.25em] text-gold">
                03 · Dramatis Personae
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-parchment">
                Architects, Labourers &amp; Witnesses
              </h2>
              <p className="text-sm sm:text-base text-parchment/75 leading-relaxed">
                Each animal on the farm embodies a distinct human temperament and political role within a revolutionary society.
              </p>
            </div>
            <Link to="/characters">
              <Button variant="secondary">
                <Users className="w-4 h-4 text-gold" />
                <span>View Full Character Gallery</span>
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CHARACTERS_PREVIEW.map((char) => (
              <Link
                key={char.id}
                to={`/characters/${char.id}`}
                className="group rounded-lg editorial-panel p-5 flex flex-col justify-between gap-4 hover:border-gold/70 transition-all"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-gold">
                    <span>{char.species}</span>
                    <span>Ch. {char.keyChapters[0]}+</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-parchment group-hover:text-gold transition-colors">
                    {char.name}
                  </h3>
                  <p className="text-xs font-mono text-barn-light">{char.role}</p>
                  <p className="text-xs text-parchment/80 leading-relaxed">
                    {char.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-parchment/15 flex flex-wrap gap-1.5">
                  {char.traits.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-brown text-[10px] font-mono text-parchment/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: THE TEN CHAPTERS & ENVIRONMENTAL EVOLUTION
      ===================================================================== */}
      <section className="py-20 px-6 lg:px-16 border-t border-parchment/15 bg-brown/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-parchment/15 pb-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.25em] text-gold">
                04 · Ten Chapters · Ten Environmental States
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-parchment">
                The Complete Narrative Arc
              </h2>
              <p className="text-sm sm:text-base text-parchment/75 leading-relaxed">
                Select any chapter to preview its environmental state in the 3D farm or open the chapter reader.
              </p>
            </div>
            <Link to="/story">
              <Button variant="primary">
                <BookOpen className="w-4 h-4" />
                <span>Open Story Reader</span>
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {CHAPTERS.map((chapter) => {
              const isSelected = chapter.number === currentChapterNumber;
              return (
                <div
                  key={chapter.id}
                  onClick={() => setChapterByNumber(chapter.number)}
                  className={`cursor-pointer rounded-lg p-5 transition-all flex flex-col justify-between gap-4 border ${
                    isSelected
                      ? 'bg-charcoal border-gold ring-1 ring-gold'
                      : 'editorial-panel hover:border-parchment/40'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono uppercase">
                      <span className="text-gold">Chapter 0{chapter.number}</span>
                      <span className="px-2 py-0.5 rounded bg-brown text-parchment/80">
                        {chapter.farmState}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-parchment">
                      {chapter.title}
                    </h3>
                    <p className="text-xs text-parchment/75 leading-relaxed line-clamp-3">
                      {chapter.synopsis}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-parchment/15 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-parchment/60">{chapter.readingTime} min read</span>
                    <Link
                      to={`/story/${chapter.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-gold hover:underline uppercase"
                    >
                      Read &rarr;
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: THE FINAL TRANSFORMATION (Closing Call to Action)
      ===================================================================== */}
      <section className="py-24 px-6 lg:px-16 border-t border-parchment/15 bg-charcoal/95 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <p className="text-xs font-mono uppercase tracking-[0.28em] text-barn">
            05 · The Central Irony
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-parchment leading-tight">
            &ldquo;The creatures outside looked from pig to man, and from man to pig...&rdquo;
          </h2>
          <p className="text-base text-parchment/75 leading-relaxed">
            Step onto the pasture yourself. Orbit the 3D farm, inspect every landmark from the Big Barn to Windmill Knoll, and witness how a revolution born in hope transforms before your eyes.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              onClick={() => {
                selectLocation(null);
                navigate('/explore');
              }}
            >
              <Eye className="w-4 h-4" />
              <span>Enter Interactive 3D Farm</span>
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/commandments')}
            >
              <Scale className="w-4 h-4 text-gold" />
              <span>Inspect the Seven Commandments</span>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
