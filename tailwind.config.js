/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Base tokens from .agent/rules/design.md
        canvas: '#0F0E0E',
        surface: '#171717',
        'surface-subtle': 'rgba(23, 23, 23, 0.42)',
        hairline: '#272727',
        body: '#A1A1A1',
        muted: '#737373',
        ink: '#FFFFFF',
        'neutral-1': '#EEEEEE',
        // Interactive accent token
        orangeHover: '#FB6B23', // rgb(251, 107, 35)
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['"Geist Mono"', 'monospace'],
      },
      letterSpacing: {
        display: '-1.82px',
        'code-tight': '0.72px',
        'code-loose': '1px',
      },
      borderRadius: {
        none: '0px',
        xs: '6px',
        sm: '15px',
        md: '20px',
        full: '9999px',
      },
      maxWidth: {
        container: '806px',
      },
      boxShadow: {
        'cta-glow': 'rgba(255, 255, 255, 0.06) 0px 4px 14px 0px',
      },
    },
  },
  plugins: [],
};
