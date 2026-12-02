import { defineTheme } from "@dsh/core";

/** Crossword. Crossword grid: letter cells, black squares, clue numbers (light only). */
export const crossword = defineTheme({
  meta: {
    id: "crossword",
    name: "Crossword",
    tagline: "7 down: helpful, nine letters.",
    description:
      "A crossword system: inputs are rows of letter cells, raised cards carry a clue number in the corner, dividers are a strip of cells with black squares, checkboxes fill like a solved cell, the active tab and hover state light up in highlighter yellow and avatars are single numbered squares. Black and white newsprint with one highlighter yellow, in a sharp news serif. Light only. Built for puzzles and word games, newsletters, learning apps and quizzes.",
    keywords: ["puzzle", "grid", "newsprint", "clever"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,700;0,6..72,800;1,6..72,400&family=Roboto+Condensed:wght@400;500;700&family=Roboto+Mono:wght@400;500&display=swap",
  },
  color: {
    bg: "#f4f3ef",
    surface: "#ffffff",
    surfaceAlt: "#e9e8e3",
    text: "#111111",
    textMuted: "#4d4d4a",
    border: "#9a9a95",
    borderStrong: "#111111",
    primary: "#111111",
    onPrimary: "#ffffff",
    accent: "#ffd43b",
    onAccent: "#111111",
    success: "#2a7a3c",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5fa8",
    onStatus: "#ffffff",
    focus: "#2b5fa8",
    overlay: "rgba(17, 17, 17, 0.5)",
  },
  type: {
    fontDisplay: '"Newsreader", Georgia, serif',
    fontBody: '"Newsreader", Georgia, serif',
    fontMono: '"Roboto Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.25,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 800,
    trackingDisplay: "-0.01em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "0px",
    radiusLg: "0px",
    radiusControl: "0px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "none",
    shadowMd: "0 0 0 1px #111111",
    shadowLg: "0 0 0 2px #111111",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 50 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    pressScale: 0.98,
  },
});

export default crossword;
