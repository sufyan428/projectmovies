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
        carbon: '#060608',
        deck: '#0d0e12',
        stage: '#14161c',
        hairline: '#22242d',
        'hairline-strong': '#343746',
        silver: '#f4f2ec',
        paper: '#f2efe9',
        mist: '#989aa3',
        ash: '#616470',
        scarlet: {
          DEFAULT: '#e6323a',
          hover: '#d1262e',
          deep: '#991b22',
        },
        lens: '#9cc2ff',
        // Backwards-compat tokens for admin pages
        obsidian: '#060608',
        charcoal: '#0d0e12',
        panel: '#14161c',
        ivory: '#f4f2ec',
        stone: '#989aa3',
        dim: '#616470',
        primary: '#060608',
        secondary: '#0d0e12',
        surface: '#14161c',
        'surface-light': '#1d2029',
        accent: '#e6323a',
        'accent-hover': '#d1262e',
        text: '#f4f2ec',
        muted: '#989aa3',
      },
      fontFamily: {
        display: ['Oswald', '"DM Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
