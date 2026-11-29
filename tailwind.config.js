/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#09090b',
        charcoal: '#111114',
        panel: '#17171c',
        hairline: '#24242b',
        'hairline-strong': '#34343e',
        ivory: '#f5f2eb',
        stone: '#a3a099',
        dim: '#6e6b65',
        amber: {
          cinema: '#d4a253',
          hover: '#e4b86b',
        },
        crimson: '#c43a47',
        // Backwards-compat tokens for admin pages
        primary: '#09090b',
        secondary: '#111114',
        surface: '#17171c',
        'surface-light': '#202028',
        accent: '#d4a253',
        'accent-hover': '#e4b86b',
        text: '#f5f2eb',
        muted: '#a3a099',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
