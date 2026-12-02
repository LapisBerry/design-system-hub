import { defineTheme } from "@dsh/core";

/** Quilling. Paper quilling: rolled coils, standing strips, curls (light only). */
export const quilling = defineTheme({
  meta: {
    id: "quilling",
    name: "Quilling",
    tagline: "Rolled, pinched and glued.",
    description:
      "A paper-quilling system: avatars are tight coils of rolled paper strip, raised cards are edged with strips standing on their side so they cast a fine double line, dividers are a row of loose scroll curls, headings are set in a swashed hand-drawn capital face, filled cards hold teardrop-shaped petals and progress is a strip of paper rolling up. Violet and teal strips on white card. Built for paper crafts, stationery, kids' activities and handmade gift brands.",
    keywords: ["crafty", "delicate", "whimsical", "papery"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Delius+Swash+Caps&family=Mulish:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f6f4fb",
    surface: "#ffffff",
    surfaceAlt: "#ebe7f5",
    text: "#1e1a2b",
    textMuted: "#4d4760",
    border: "#d6d0e6",
    borderStrong: "#1e1a2b",
    primary: "#7a3e9d",
    onPrimary: "#ffffff",
    accent: "#26a69a",
    onAccent: "#1e1a2b",
    success: "#2e7d4f",
    warning: "#8a5900",
    danger: "#b3263b",
    info: "#2f5aa8",
    onStatus: "#ffffff",
    focus: "#26a69a",
    overlay: "rgba(30, 26, 43, 0.5)",
  },
  type: {
    fontDisplay: '"Delius Swash Caps", "Comic Sans MS", cursive',
    fontBody: '"Mulish", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.26,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.06em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "12px",
    radiusLg: "18px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(30,26,43,0.12)",
    shadowMd: "0 2px 0 rgba(30,26,43,0.08), 0 10px 22px -12px rgba(30,26,43,0.3)",
    shadowLg: "0 26px 50px -20px rgba(30,26,43,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "460ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.2, 0.5, 1)",
    pressScale: 0.97,
  },
});

export default quilling;
