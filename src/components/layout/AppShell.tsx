import { Outlet, useLocation, Link } from 'react-router-dom';
import { Navbar } from './Navbar';
import { LoadingScreen } from '@/components/LoadingScreen/LoadingScreen';
import { FarmCanvas } from '@/three/FarmScene/FarmCanvas';
import { FloatingCompanionButton } from '@/components/AICompanion/FloatingCompanionButton';
import { AIReadingCompanionDrawer } from '@/components/AICompanion/AIReadingCompanionDrawer';

export function AppShell() {
  const location = useLocation();
  const isExploreRoute = location.pathname.startsWith('/explore');

  return (
    <div className="relative min-h-screen flex flex-col bg-charcoal text-parchment selection:bg-barn selection:text-parchment">
      <LoadingScreen />

      {/* Single Persistent Three.js 3D Farm Environment */}
      <FarmCanvas />

      {/* Top Editorial Navigation */}
      <Navbar />

      {/* Active Route Content */}
      <main
        className={`relative z-10 flex-1 flex flex-col ${
          isExploreRoute ? 'pointer-events-none' : ''
        }`}
      >
        <Outlet />
      </main>

      {/* AI Reading Companion Trigger & Slide-Over Drawer */}
      <FloatingCompanionButton />
      <AIReadingCompanionDrawer />

      {/* Editorial Footer (Hidden on fullscreen 3D /explore canvas) */}
      {!isExploreRoute && (
        <footer className="relative z-10 border-t border-parchment/15 bg-charcoal/95 py-8 px-6 lg:px-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-parchment/70">
            <div className="space-y-1">
              <p className="font-display font-bold text-sm text-parchment tracking-wider uppercase">
                Animal Farm — An Interactive 3D Literary Experience
              </p>
              <p className="text-parchment/60">
                Adapted from George Orwell&apos;s 1945 allegorical novella. Original interactive retelling &amp; procedural 3D environment.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-wider">
              <Link to="/explore" className="hover:text-gold transition-colors">
                3D Farm
              </Link>
              <Link to="/story" className="hover:text-gold transition-colors">
                10 Chapters
              </Link>
              <Link to="/characters" className="hover:text-gold transition-colors">
                Characters
              </Link>
              <Link to="/commandments" className="hover:text-gold transition-colors">
                Commandments
              </Link>
              <Link to="/about" className="hover:text-gold transition-colors">
                About
              </Link>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
