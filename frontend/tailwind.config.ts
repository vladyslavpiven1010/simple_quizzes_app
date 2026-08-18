import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./pages/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#18201d',
        paper: '#f5f6ef',
        leaf: {
          50: '#eff7f2',
          100: '#dcece2',
          500: '#277557',
          600: '#1e654a',
          700: '#18513d',
        },
        coral: '#ef795f',
      },
      boxShadow: {
        card: '0 18px 50px -28px rgba(24, 32, 29, 0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
