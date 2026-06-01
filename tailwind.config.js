/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1A73E8", // Engeprocessos Brand Blue
        secondary: "#0B1E36", // Premium Deep Navy Blue
        accent: "#25D366", // WhatsApp Green
        coral: "#E63B2E", // Coral Red Accent
        bgLight: "#F8FAFC", // Off-white
        darkText: "#0F172A", // Slate 900
      },
      fontFamily: {
        sans: ["Sora", "sans-serif"],
        drama: ["Instrument Serif", "serif"],
        mono: ["Fira Code", "monospace"],
      },
      borderRadius: {
        '2rem': '2rem',
        '3rem': '3rem',
        '4rem': '4rem',
      },
    },
  },
  plugins: [],
}

