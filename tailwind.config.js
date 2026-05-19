/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bubblegum: "#ff6fb5",
        cottoncandy: "#ffc1e3",
        sherbet: "#ffe0ef",
        berry: "#c2185b",
        cream: "#fff8fb",
        sunshine: "#fff3a3",
        mint: "#b8f2d8",
      },
      fontFamily: {
        display: ["'Comic Sans MS'", "'Chalkboard SE'", "cursive"],
      },
      boxShadow: {
        pop: "0 8px 0 0 #c2185b",
      },
    },
  },
  plugins: [],
};
