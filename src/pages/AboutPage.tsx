import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  BookOpen,
  Layers,
  Feather,
  Scale,
  Megaphone,
  Save,
} from 'lucide-react';
import { ASSET_MANIFEST } from '@/data/assetManifest';
import { Button } from '@/components/ui/Button';

const FINAL_REFLECTION_THEMES = [
  {
    title: '1. The Corruption of Revolutionary Idealism',
    body: 'Old Major’s dream of a world without human masters begins as a genuine call for dignity and shared abundance. Yet because the pigs monopolize literacy, planning, and technical administration from the very first day, a new bureaucratic caste forms before the first hay harvest is even gathered.',
  },
  {
    title: '2. Language as an Instrument of Control',
    body: 'Through Squealer, Orwell demonstrates that totalitarianism depends on making language elastic. When ration cuts become "readjustments," when the abolition of voting becomes "discipline," and when "All animals are equal" is amended with "but some animals are more equal than others," citizens lose the conceptual vocabulary needed to name their oppression.',
  },
  {
    title: '3. The Erasure of Collective Memory',
    body: 'Each nocturnal alteration of the Seven Commandments succeeds because the animals have no independent archive against which to check the tarred wall. Without historical memory and universal literacy, eyewitness truth is effortlessly overwritten by state fabrication.',
  },
  {
    title: '4. The Tragedy of Blind Devotion',
    body: 'Boxer is the moral heart of the novel, yet his two maxims—"I will work harder" and "Napoleon is always right"—illustrate how uncritical civic virtue can be weaponized by a ruthless regime right up to the doors of the knacker’s van.',
  },
];

export function AboutPage() {
  const assets = Object.values(ASSET_MANIFEST);
  const [reflectionNote, setReflectionNote] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('animal-farm-reader-reflection');
      if (stored) setReflectionNote(stored);
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSaveReflection = () => {
    try {
      localStorage.setItem('animal-farm-reader-reflection', reflectionNote);
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 2500);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="max-w-6xl w-full mx-auto px-6 lg:px-12 py-12 space-y-12">
      <header className="space-y-4 border-b border-parchment/15 pb-8">
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-gold">
          Literary Context, Final Reflection &amp; Architecture
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-parchment">
          George Orwell&apos;s Animal Farm (1945)
        </h1>
        <p className="text-base text-parchment/80 leading-relaxed max-w-3xl">
          Written between November 1943 and February 1944 and published in
          England on 17 August 1945, George Orwell&apos;s *Animal Farm: A Fairy
          Story* fuses the simplicity of the beast fable with a razor-sharp
          anatomization of how revolutions are betrayed from within.
        </p>
      </header>

      {/* FINAL LITERARY REFLECTION SECTION */}
      <section className="rounded-xl editorial-panel p-8 space-y-6 border border-gold/35">
        <div className="space-y-2 border-b border-parchment/15 pb-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gold">
            <Feather className="w-4 h-4 text-barn" />
            <span>Final Literary Reflection · The Enduring Warning</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-parchment">
            From Pig to Man, and from Man to Pig
          </h2>
          <p className="text-sm text-parchment/80 leading-relaxed">
            Why does the final scene at the Farmhouse window remain one of the
            most haunting endings in twentieth-century literature?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FINAL_REFLECTION_THEMES.map((item) => (
            <div
              key={item.title}
              className="p-5 rounded-xl bg-brown/75 border border-parchment/15 space-y-2"
            >
              <h3 className="font-display text-lg font-bold text-gold">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-parchment/85 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        {/* Reader's Personal Reflection Journal (Persisted in LocalStorage) */}
        <div className="p-5 rounded-xl bg-charcoal/80 border border-parchment/15 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="reader-reflection-input"
              className="text-xs font-mono uppercase tracking-wider text-gold"
            >
              Reader’s Reflection Notebook (Saved to Browser Storage):
            </label>
            {savedNotice && (
              <span className="text-xs font-mono text-gold">
                ✓ Saved to LocalStorage
              </span>
            )}
          </div>
          <textarea
            id="reader-reflection-input"
            rows={3}
            value={reflectionNote}
            onChange={(e) => setReflectionNote(e.target.value)}
            placeholder="Record your thoughts on the novel’s turning point: At what exact moment could the animals still have stopped Napoleon’s consolidation of power?"
            className="w-full rounded-lg bg-brown/90 border border-parchment/20 p-3 text-sm text-parchment placeholder:text-parchment/40 focus:outline-none focus:border-gold"
          />
          <div className="flex justify-end">
            <Button variant="secondary" size="sm" onClick={handleSaveReflection}>
              <Save className="w-3.5 h-3.5 text-gold" />
              <span>Save Reflection Note</span>
            </Button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl editorial-panel p-6 space-y-3">
          <h2 className="font-display text-2xl font-bold text-gold">
            Interactive Design Philosophy
          </h2>
          <p className="text-sm text-parchment/80 leading-relaxed">
            This application combines a real-time stylized low-poly Three.js farm
            environment with an editorial literary layout. Rather than static
            summaries, the 3D pasture visually evolves across ten distinct
            environmental states—from the warm lantern light of Chapter 1 to the
            bleak, upright transformation of Chapter 10—accompanied by 16
            articulated 3D character rigs and 6 choreographed 3D story events.
          </p>
        </div>

        <div className="rounded-xl editorial-panel p-6 space-y-3">
          <h2 className="font-display text-2xl font-bold text-gold">
            Technical Stack &amp; Architecture
          </h2>
          <ul className="space-y-1.5 text-xs font-mono text-parchment/80">
            <li>&bull; React 18 + TypeScript + Vite 5 (Code-Split Bundles)</li>
            <li>&bull; Three.js + React Three Fiber + @react-three/drei</li>
            <li>&bull; GSAP (Camera choreography &amp; timeline reveals)</li>
            <li>&bull; Framer Motion (Editorial UI &amp; drawer transitions)</li>
            <li>&bull; Zustand + LocalStorage Persistence</li>
            <li>&bull; Web Audio API Synthesizer + Web Speech API Narration</li>
          </ul>
        </div>
      </section>

      {/* Centralized 3D Asset Manifest Table */}
      <section className="rounded-xl editorial-panel p-6 md:p-8 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gold">
          <Layers className="w-4 h-4 text-barn" />
          <span>Centralized 3D Asset &amp; Procedural Geometry Manifest</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-parchment/20 text-gold uppercase">
                <th className="py-2.5 pr-4">Asset ID</th>
                <th className="py-2.5 pr-4">Landmark / Rig</th>
                <th className="py-2.5 pr-4">Builder / Source</th>
                <th className="py-2.5">License</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-parchment/10 text-parchment/80">
              {assets.map((entry) => (
                <tr key={entry.id}>
                  <td className="py-2.5 pr-4 text-gold">{entry.id}</td>
                  <td className="py-2.5 pr-4">{entry.name}</td>
                  <td className="py-2.5 pr-4">{entry.proceduralFallback}</td>
                  <td className="py-2.5 text-parchment/60">{entry.license}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="flex flex-wrap gap-4">
        <Link to="/explore">
          <Button variant="primary">
            <Compass className="w-4 h-4" />
            <span>Explore the 3D Farm</span>
          </Button>
        </Link>
        <Link to="/story">
          <Button variant="secondary">
            <BookOpen className="w-4 h-4 text-gold" />
            <span>Read All 10 Chapters</span>
          </Button>
        </Link>
        <Link to="/commandments">
          <Button variant="secondary">
            <Scale className="w-4 h-4 text-gold" />
            <span>Seven Commandments Wall</span>
          </Button>
        </Link>
        <Link to="/propaganda">
          <Button variant="secondary">
            <Megaphone className="w-4 h-4 text-gold" />
            <span>The Propaganda Room</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
