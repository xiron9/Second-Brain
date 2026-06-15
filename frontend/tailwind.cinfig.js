/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          200: "#d6daed",
          300: "#878bc6",
          400: "#b1b1da",
          500: "#8381cc",
          600: "#665cb6",
        },
      },
    },
  },

  plugins: [],
}
