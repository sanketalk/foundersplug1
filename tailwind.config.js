/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        lime: {
          plug: '#C6F200',
          bright: '#D2FA14',
          soft: '#ECF7B8',
          deep: '#6FB800',
          band: '#7AC400',
        },
        ink: {
          DEFAULT: '#111210',
          soft: '#222420',
          muted: '#6C706A',
          faint: '#C2C5BF',
        },
        paper: {
          DEFAULT: '#FFFFFF',
          soft: '#F7F8F5',
          warm: '#F2F3EF',
          line: '#E4E6E0',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'Impact', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.025em',
        label: '0.12em',
      },
      borderRadius: {
        card: '18px',
      },
      boxShadow: {
        editorial: '0 20px 60px -20px rgba(17, 18, 16, 0.12)',
        lime: '0 14px 36px -12px rgba(132, 198, 0, 0.45)',
      },
    },
  },
  plugins: [],
};
