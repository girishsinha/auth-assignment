import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F2F5F7',
        ink: '#14202B',
        muted: '#5B6B79',
        line: '#D3DAE0',
        brand: { DEFAULT: '#0F6B6B', dark: '#0A5252' },
        danger: '#B3261E',
      },
      fontFamily: { sans: ['var(--font-plex)', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};
export default config;
