/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#861cf9",
          light: "#a855f7",
          dark: "#6d15cc",
        },
        ink: "#101727",
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 40px -12px rgba(16, 23, 39, 0.12)",
        glow: "0 0 60px -10px rgba(134, 28, 249, 0.45)",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        digitools: {
          primary: "#861cf9",
          "primary-content": "#ffffff",
          secondary: "#101727",
          accent: "#a855f7",
          neutral: "#101727",
          "base-100": "#ffffff",
          "base-200": "#f9fafc",
          "base-300": "#eef0f5",
          info: "#3b82f6",
          success: "#16a34a",
          warning: "#f59e0b",
          error: "#ef4444",
        },
      },
    ],
  },
};
