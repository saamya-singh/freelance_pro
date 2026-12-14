module.exports = {
  content: ["./pages/*.html", "./js/{components,core,pages}/*.js"],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        ledger: {
          50: "#f4f6fa", 100: "#eaf0f6", 200: "#d5dde7", 300: "#c3cedd",
          400: "#a4b3c7", 500: "#62738b", 600: "#526177", 700: "#46566c",
          800: "#364456", 900: "#1b2330", 950: "#10151e",
        },
        brass: {
          50: "#f0f5ff", 100: "#e2ecff", 200: "#cadcff", 300: "#adcaff",
          400: "#93baff", 500: "#487de3", 600: "#235acb", 700: "#1949ad",
          800: "#254683", 900: "#203859", 950: "#192a45",
        },
        sage: {
          50: "#edf5e9",
          100: "#dcebd9",
          200: "#c5dbc0",
          300: "#a9d4ac",
          400: "#a8d4ac",
          500: "#74b389",
          600: "#33714f",
          700: "#26593e",
          800: "#224d38",
          900: "#183c2b",
          950: "#142f22",
        },
      },
      fontFamily: { sans: ["var(--sans)"], mono: ["var(--mono)"] },
      borderRadius: { "3xl": "12px", "2xl": "10px", xl: "8px" },
    },
  },
};
