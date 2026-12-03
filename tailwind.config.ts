import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      screens: {
        xs: '390px',
      },
      colors: {
        bg: {
          deep: 'var(--color-bg-deep)',
          card: 'var(--color-bg-card)',
          'card-light': 'var(--color-bg-card-light)',
        },
        gold: {
          DEFAULT: 'var(--color-gold)',
          soft: 'var(--color-gold-soft)',
          muted: 'var(--color-gold-muted)',
        },
        text: {
          primary: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
          dark: 'var(--color-text-dark)',
        },
        border: {
          subtle: 'var(--color-border-subtle)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        serif: ['var(--font-serif)', 'serif'],
        script: ['var(--font-script)', 'cursive'],
        sans: ['var(--font-sans)', 'sans-serif'],
        'cover-display': ['var(--font-cover-display)', 'cursive'],
        'cover-serif': ['var(--font-cover-serif)', 'serif'],
      },
      backgroundImage: {
        'royal-card':
          'radial-gradient(circle at 75% 20%, var(--color-bg-card-light) 0%, var(--color-bg-card) 55%, var(--color-bg-deep) 100%)',
      },
      boxShadow: {
        glow: '0 0 28px rgba(230, 198, 124, 0.28)',
        card: '0 24px 64px rgba(0, 0, 0, 0.65)',
      },
    },
  },
  plugins: [],
};

export default config;

