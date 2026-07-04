export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6C5CE7",
        secondary: "#00B894",
        dark: "#0F0F1A"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.1)"
      }
    },
  },
  plugins: [],
};