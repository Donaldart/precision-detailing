/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        "primary": "#333333", // Dark Charcoal
        "accent": "#C0C0C0",  // Metallic Silver
        "background-light": "#f7f7f7",
        "background-dark": "#121212",
        "neutral-dark": "#1e1e1e",
        "metallic": "#9ca3af"
      },
      fontFamily: {
        "display": ["Montserrat", "sans-serif"],
        "body": ["Inter", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.5rem",
        "lg": "1rem",
        "xl": "1.5rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
