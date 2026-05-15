module.exports = {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6366f1",
        secondary: "#ec4899",
        success: "#10b981",
        warning: "#f59e0b",
        danger: "#ef4444",
        dark: "#1f2937",
      },
      boxShadow: {
        card: "0 10px 25px rgba(0, 0, 0, 0.1)",
        md: "0 4px 6px rgba(0, 0, 0, 0.1)",
      },
      backgroundImage: {
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      },
    },
  },
  plugins: [],
}
