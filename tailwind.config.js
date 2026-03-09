/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        white: "#FFFFFF",
        gray: {
          100: "#FAFAFA",
          200: "#E1E1E6",
          300: "#92929A",
          400: "#585860",
          500: "#2A2A2D",
          600: "#1C1C22",
          700: "#121216",
          800: "#0B0B0E",
        },
        danger: {
          light: "#E77482",
          low: "#360F14",
        },
        alert: {
          light: "#DEB55E",
          low: "#281F0B",
        },
        success: {
          light: "#41D0D8",
          low: "#0A2324",
        },
        green: {
          light: "#71D697",
          base: "#30A65D",
        },
      },
      fontFamily: {
        "inter-regular": ["Inter_400Regular"],
        "inter-semibold": ["Inter_600SemiBold"],
        "sora-bold": ["Sora_700Bold"],
      },
    },
  },
  plugins: [],
};
