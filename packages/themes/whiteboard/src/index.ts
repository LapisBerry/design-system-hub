import { defineTheme } from "@dsh/core";

/** Whiteboard. Dry-erase boards: marker strokes, magnets, smudges (light only). */
export const whiteboard = defineTheme({
  meta: {
    id: "whiteboard",
    name: "Whiteboard",
    tagline: "Grab a marker, sketch it out.",
    description:
      "A dry-erase whiteboard system: the page shows ghostly smudges of half-erased ideas, cards are held by round fridge-style magnets, headings are written by hand with a marker, buttons have wobbly hand-drawn outlines, underlines and dividers are marker strokes that thin out at the end, avatars are coloured magnets and progress is filled with quick diagonal hatching. Marker green and marker purple on white enamel. Built for brainstorming tools, classrooms, team retros and planning apps.",
    keywords: ["handwritten", "collaborative", "casual", "sketchy"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&family=Nunito+Sans:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f7f9fa",
    surface: "#ffffff",
    surfaceAlt: "#eceff1",
    text: "#1c2326",
    textMuted: "#4b565b",
    border: "#d2d9dc",
    borderStrong: "#1c2326",
    primary: "#1b7f4f",
    onPrimary: "#ffffff",
    accent: "#8e24aa",
    onAccent: "#ffffff",
    success: "#1b7f4f",
    warning: "#8a5900",
    danger: "#c62828",
    info: "#1565c0",
    onStatus: "#ffffff",
    focus: "#8e24aa",
    overlay: "rgba(28, 35, 38, 0.5)",
  },
  type: {
    fontDisplay: '"Kalam", "Comic Sans MS", cursive',
    fontBody: '"Nunito Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "0em",
    trackingLabel: "0.04em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "12px",
    radiusLg: "18px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(28,35,38,0.12)",
    shadowMd: "0 8px 20px -10px rgba(28,35,38,0.3)",
    shadowLg: "0 24px 44px -18px rgba(28,35,38,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "380ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.3, 0.5, 1)",
    pressScale: 0.97,
  },
});

export default whiteboard;
