export const DESIGN_TOKENS = {
  colors: {
    parchment: '#F2E9D8',
    parchmentDim: '#D8CEBC',
    forestGreen: '#294B35',
    barnRed: '#9D4437',
    antiqueGold: '#D5AA55',
    charcoal: '#202421',
    darkBrown: '#302C27',
  },
  motion: {
    springStiff: { type: 'spring' as const, stiffness: 220, damping: 26 },
    fadeSlow: {
      duration: 0.75,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
} as const;
