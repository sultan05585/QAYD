/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gold-primary': '#D4AF37',
        'gold-light': '#F5F5DC',
        'gold-dark': '#B8960F',
        'blue-soft': '#E3F2FD',
        'blue-accent': '#1E88E5',
        'dark-bg': '#0F0F0F',
        'gray-light': '#F8F9FA',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      fontSize: {
        'display': '3.5rem',
        'title': '2.25rem',
      },
      boxShadow: {
        'premium': '0 10px 40px rgba(0, 0, 0, 0.08)',
        'premium-lg': '0 20px 60px rgba(0, 0, 0, 0.12)',
        'premium-sm': '0 4px 12px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
}