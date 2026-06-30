const { colors } = require("./consts/colors");

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        parchment: "rgb(var(--color-parchment) / <alpha-value>)",
        primary: "rgb(var(--color-primary) / <alpha-value>)",
        secondary: "rgb(var(--color-secondary) / <alpha-value>)",
        tertiary: "rgb(var(--color-tertiary) / <alpha-value>)",
        contrast: "rgb(var(--color-contrast) / <alpha-value>)",
        ripple: "rgb(var(--color-ripple) / <alpha-value>)",
        ink: {
          DEFAULT: "rgb(var(--color-ink) / <alpha-value>)",
          base: "rgb(var(--color-ink-base) / <alpha-value>)",
          contrast: "rgb(var(--color-ink-contrast) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--color-accent) / <alpha-value>)",
          muted: "rgb(var(--color-accent-muted) / <alpha-value>)",
          highlight: "rgb(var(--color-accent-highlight) / <alpha-value>)",
        }
      },
    },
  },
  plugins: [
    function ({ addBase }) {
      addBase({
        ":root": {
          "--color-parchment": colors.light.parchment,
          "--color-primary": colors.light.primary,
          "--color-secondary": colors.light.secondary,
          "--color-tertiary": colors.light.tertiary,
          "--color-contrast": colors.light.contrast,
          "--color-ripple": colors.light.ripple,
          "--color-ink": colors.light.ink.DEFAULT,
          "--color-ink-base": colors.light.ink.base,
          "--color-ink-contrast": colors.light.ink.contrast,
          "--color-accent": colors.light.accent.DEFAULT,
          "--color-accent-muted": colors.light.accent.muted,
          "--color-accent-highlight": colors.light.accent.highlight,
        },
        ".dark": {
          "--color-parchment": colors.dark.parchment,
          "--color-primary": colors.dark.primary,
          "--color-secondary": colors.dark.secondary,
          "--color-tertiary": colors.dark.tertiary,
          "--color-contrast": colors.dark.contrast,
          "--color-ripple": colors.dark.ripple,
          "--color-ink": colors.dark.ink.DEFAULT,
          "--color-ink-base": colors.dark.ink.base,
          "--color-ink-contrast": colors.dark.ink.contrast,
          "--color-accent": colors.dark.accent.DEFAULT,
          "--color-accent-muted": colors.dark.accent.muted,
          "--color-accent-highlight": colors.dark.accent.highlight,
        }
      });
    }
  ],
};