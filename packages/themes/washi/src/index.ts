import { defineTheme } from "@dsh/core";

/** Washi. Dot-grid journal: patterned washi tape, stickers, soft pastel ink (light only). */
export const washi = defineTheme({
  meta: {
    id: "washi",
    name: "Washi",
    tagline: "Tape it in, write it down.",
    description:
      "A planner-journal system: the page is dot-grid paper, raised cards are held on by strips of patterned washi tape, badges are torn tape pieces, dividers are a strip of striped tape, checkboxes tick in pastel ink and avatars wear a little tape corner. Dusty teal, sakura pink and lavender on cream, with a gentle handwritten-style Japanese face. Light only. Built for planners and journaling, habit trackers, study apps and stationery shops.",
    keywords: ["journal", "pastel", "cute", "paper"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Klee+One:wght@400;600&family=Kiwi+Maru:wght@300;400;500&family=Courier+Prime:wght@400;700&display=swap",
  },
  color: {
    bg: "#faf7f0",
    surface: "#fffefa",
    surfaceAlt: "#f1ece0",
    text: "#2b2a2e",
    textMuted: "#5e5a62",
    border: "#e0d9ca",
    borderStrong: "#2b2a2e",
    primary: "#3f6f8a",
    onPrimary: "#ffffff",
    accent: "#d0708a",
    onAccent: "#1f1a1c",
    success: "#4c7a46",
    warning: "#946000",
    danger: "#b23a48",
    info: "#3f6f8a",
    onStatus: "#ffffff",
    focus: "#8a5fb0",
    overlay: "rgba(43, 42, 46, 0.5)",
  },
  type: {
    fontDisplay: '"Klee One", "Segoe Print", cursive',
    fontBody: '"Kiwi Maru", system-ui, sans-serif',
    fontMono: '"Courier Prime", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.22,
    lineHeight: 1.7,
    weightBody: 400,
    weightStrong: 500,
    weightDisplay: 600,
    trackingDisplay: "0",
    trackingLabel: "0.04em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "8px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(94, 90, 98, 0.07)",
    shadowMd: "0 10px 24px -12px rgba(94, 90, 98, 0.15)",
    shadowLg: "0 26px 50px -20px rgba(94, 90, 98, 0.21)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 50 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "400ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    pressScale: 0.97,
  },
});

export default washi;
