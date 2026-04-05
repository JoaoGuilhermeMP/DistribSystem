/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#fdf6ee",
          100: "#f9e8d0",
          200: "#f2cfa0",
          300: "#e9ae66",
          400: "#e2913a",
          500: "#d4751f",
          600: "#bc5c17",
          700: "#9c4416",
          800: "#7e3719",
          900: "#682f18",
        },
        stone: {
          850: "#1c1917",
          950: "#0c0a09",
        },
      },
    },
  },
  plugins: [],
};
