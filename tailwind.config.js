/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./*.html', './products/*.html', './js/**/*.js', './tools/build.mjs'],
  theme: {
    extend: {
      colors: {
        ink: '#121417',
        'secondary-dark': '#1B1F24',
        'brand-gold': '#C18A3E',
        'brand-gold-hover': '#D39B4E',
        'brand-gold-text': '#8A5D22',
        'brand-gold-light': '#FBF6EE',
        muted: '#5D636B',
        'border-subtle': '#E3E0DA',
        'warm-bg': '#F6F4F0',
        'pure-white': '#FFFFFF',
        'button-text-on-gold': '#16120C',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 10px 30px rgba(18, 20, 23, 0.08)',
        'luxury-lg': '0 20px 45px rgba(18, 20, 23, 0.12)',
      },
      borderRadius: {
        card: '14px',
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/container-queries')],
};
