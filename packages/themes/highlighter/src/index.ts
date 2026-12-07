import { defineTheme } from "@dsh/core";

/** Highlighter. Study notes: fluorescent highlighter swipes, ruled margins, sticky tabs (light only). */
export const highlighter = defineTheme({
  meta: {
    id: "highlighter",
    name: "Highlighter",
    tagline: "Mark what matters.",
    description:
      "A study-notes system: the page is crisp white printer paper with a pale red margin rule, raised cards are notes with a sticky index tab on top, filled cards carry a broad fluorescent highlighter swipe, avatars are pen caps, buttons are chisel-tip strokes with a slightly uneven edge, badges are coloured page flags and dividers are a quick highlighter dash. Ink navy with fluoro yellow, pink and green. Light only. Built for study tools, note-taking apps, edtech and productivity products.",
    keywords: ["studious", "bright", "clear", "energetic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Delicious+Handrawn&family=Lexend:wght@400;700&family=Martian+Mono&display=swap",
  },
  color: {
    bg: "#fdfdf8",
    surface: "#ffffff",
    surfaceAlt: "#f1f1f3",
    text: "#141a3a",
    textMuted: "#5b5f75",
    border: "#d9dadf",
    borderStrong: "#9598a6",
    primary: "#2234a8",
    onPrimary: "#ffffff",
    accent: "#f5e624",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#f5e624",
    overlay: "rgba(20, 26, 58, 0.5)",
  },
  type: {
    fontDisplay: "\"Delicious Handrawn\", cursive",
    fontBody: "\"Lexend\", system-ui, sans-serif",
    fontMono: "\"Martian Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.04em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 0 rgba(20,26,58,0.14)",
    shadowMd: "0 2px 0 rgba(20,26,58,0.12), 0 6px 14px -6px rgba(20,26,58,0.22)",
    shadowLg: "0 3px 0 rgba(20,26,58,0.12), 0 18px 36px -16px rgba(20,26,58,0.3)",
    shadowControl: "0 1px 0 rgba(20,26,58,0.2)",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "90ms",
    durationBase: "160ms",
    durationSlow: "260ms",
    easing: "cubic-bezier(0.2, 0, 0, 1)",
    easingEnter: "cubic-bezier(0.1, 0.9, 0.2, 1)",
    pressScale: 0.97,
  },
});

export default highlighter;
