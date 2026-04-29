/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        rv: {
          bg: "#020617",
          panel: "#0F172A",
          card: "#111827",
          elevated: "#1E293B",
          border: "#334155",
          primary: "#38BDF8",
          secondary: "#818CF8",
          real: "#22C55E",
          ai: "#F97316",
          warning: "#FACC15",
          text: "#F8FAFC",
          muted: "#94A3B8",
        },
      },
      boxShadow: {
        glow: "0 0 35px rgba(56, 189, 248, 0.18)",
        card: "0 24px 70px rgba(2, 6, 23, 0.45)",
      },
      fontFamily: {
        sans: ["Fira Sans", "Inter", "system-ui", "sans-serif"],
        mono: ["Fira Code", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
