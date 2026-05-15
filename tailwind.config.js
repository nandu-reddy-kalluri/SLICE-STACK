/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#ff4757",
        ink: "#2f3542",
        cream: "#f8fafc",
      },
      boxShadow: {
        soft: "0 12px 30px rgba(47, 53, 66, 0.12)",
      },
    },
  },
  plugins: [],
};
