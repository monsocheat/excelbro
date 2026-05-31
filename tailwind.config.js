/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1A6E3C',
          light: '#e8f5ee',
          hover: '#155c32',
        },
      },
      fontFamily: {
        khmer: ['"Kantumruy Pro"', 'Hanuman', 'sans-serif'],
      },
      fontSize: {
        xs: '0.8rem',   // was 0.75rem
        sm: '0.95rem',  // was 0.875rem
        base: '1.1rem', // was 1rem
        lg: '1.25rem',  // was 1.125rem
        xl: '1.35rem',  // was 1.25rem
      },
    },
  },
  plugins: [],
}
