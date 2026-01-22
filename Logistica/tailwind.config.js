module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      colors: {
        neon: {
          DEFAULT: "#42ff55",
          soft: "rgba(66, 255, 85, 0.18)",
        },
        ink: {
          DEFAULT: "#050705",
          soft: "#0b120b",
        },
      },
      boxShadow: {
        glow: "0 0 30px rgba(66, 255, 85, 0.25)",
      },
    },
  },
  plugins: [],
};
