import { defineTheme } from "@dsh/core";

/** Macrame. Macramé: square knots, cord fringe, twisted rope (light only). */
export const macrame = defineTheme({
  meta: {
    id: "macrame",
    name: "Macrame",
    tagline: "Knot by knot.",
    description:
      "A macramé system: cards are edged with a row of square knots and hang a fringe of cord along the bottom, avatars are hanging planters cradled in cords, dividers are a twisted rope, progress is a braided cord, headings are a relaxed hand-drawn rounded face and buttons look like wooden beads threaded on string. Terracotta cord and dusty rose on natural cotton. Built for craft workshops, home decor, plant shops and slow-living blogs.",
    keywords: ["boho", "handmade", "earthy", "relaxed"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Itim&family=Karla:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f3eadc",
    surface: "#fbf6ee",
    surfaceAlt: "#e9dcc8",
    text: "#2a2118",
    textMuted: "#5a4b3c",
    border: "#d8c7ae",
    borderStrong: "#2a2118",
    primary: "#8c5a3c",
    onPrimary: "#ffffff",
    accent: "#c0707a",
    onAccent: "#ffffff",
    success: "#4a7a4a",
    warning: "#8a5900",
    danger: "#a3261b",
    info: "#3b5f86",
    onStatus: "#ffffff",
    focus: "#c0707a",
    overlay: "rgba(42, 33, 24, 0.55)",
  },
  type: {
    fontDisplay: '"Itim", "Comic Sans MS", cursive',
    fontBody: '"Karla", system-ui, sans-serif',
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
    shadowSm: "0 1px 2px rgba(42,33,24,0.12)",
    shadowMd: "0 10px 22px -12px rgba(42,33,24,0.3)",
    shadowLg: "0 26px 50px -20px rgba(42,33,24,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "160ms",
    durationBase: "300ms",
    durationSlow: "520ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.1, 0.5, 1)",
    pressScale: 0.97,
  },
});

export default macrame;
