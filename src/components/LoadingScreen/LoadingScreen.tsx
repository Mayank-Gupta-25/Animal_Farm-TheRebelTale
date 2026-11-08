import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStoryStore } from '@/store/useStoryStore';

export function LoadingScreen() {
  const { hasSeenLoadingScreen, markLoadingComplete } = useStoryStore();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (hasSeenLoadingScreen) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => markLoadingComplete(), 320);
          return 100;
        }
        return prev + 25;
      });
    }, 140);

    return () => clearInterval(interval);
  }, [hasSeenLoadingScreen, markLoadingComplete]);

  return (
    <AnimatePresence>
      {!hasSeenLoadingScreen && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-charcoal text-parchment flex flex-col items-center justify-between p-8 md:p-16"
        >
          <div className="w-full max-w-5xl flex items-center justify-between text-xs font-mono uppercase tracking-widest text-parchment/60">
            <span>George Orwell · 1945</span>
            <span>Interactive 3D Edition</span>
          </div>

          <div className="max-w-xl w-full text-center space-y-6">
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-gold">
              Manor Farm · England
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-parchment">
              ANIMAL FARM
            </h1>
            <p className="font-display italic text-lg text-parchment/80 leading-relaxed">
              &ldquo;All animals are equal. But what happens when equality becomes a privilege?&rdquo;
            </p>

            <div className="pt-4 space-y-2">
              <div className="h-1 w-full bg-brown rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gold"
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.2 }}
                />
              </div>
              <div className="flex items-center justify-between text-xs font-mono text-parchment/60">
                <span>Preparing 3D Pasture &amp; Landmarks...</span>
                <span>{progress}%</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={markLoadingComplete}
            className="text-xs font-mono uppercase tracking-widest text-parchment/70 hover:text-gold transition-colors border-b border-parchment/30 pb-0.5"
          >
            Skip Intro &rarr;
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

