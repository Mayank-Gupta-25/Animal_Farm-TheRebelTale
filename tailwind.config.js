/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          DEFAULT: '#F2E9D8',
          dim: '#D8CEBC',
          dark: '#B8AC96',
        },
        forest: {
          DEFAULT: '#294B35',
          light: '#366145',
          dark: '#1C3424',
        },
        barn: {
          DEFAULT: '#9D4437',
          light: '#B55345',
          dark: '#7A3227',
        },
        gold: {
          DEFAULT: '#D5AA55',
          light: '#E2BE74',
          dark: '#B08838',
        },
        charcoal: {
          DEFAULT: '#202421',
          light: '#2B302C',
          dark: '#161917',
        },
        brown: {
          DEFAULT: '#302C27',
          light: '#403B34',
          dark: '#221F1B',
        },
        manor: {
          bg: 'var(--color-bg-primary)',
          surface: 'var(--color-bg-surface)',
          elevated: 'var(--color-bg-elevated)',
          text: 'var(--color-text-primary)',
          muted: 'var(--color-text-muted)',
          crimson: 'var(--color-accent-crimson)',
          amber: 'var(--color-accent-amber)',
          hay: 'var(--color-accent-hay)',
          slate: 'var(--color-accent-slate)',
          border: 'var(--color-border)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      transitionTimingFunction: {
        dramatic: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
