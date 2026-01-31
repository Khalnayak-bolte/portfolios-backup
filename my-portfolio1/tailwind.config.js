/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          cyan: '#00fff9',
          pink: '#ff00ff',
        },
        dark: {
          bg: '#050510',
          nav: '#0a0a0f',
          card: '#111122',
          text: '#e0e0ff',
        },
        light: {
          bg: '#ffffff',
          nav: '#ffffff',
          card: '#f8fafc',
          text: '#333333',
        }
      },
    },
  },
  plugins: [],
};