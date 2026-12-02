import { defineTheme } from "@dsh/core";

/** Abacus. Abacuses: sliding beads, rods, lacquered frames (light only). */
export const abacus = defineTheme({
  meta: {
    id: "abacus",
    name: "Abacus",
    tagline: "Slide the beads, carry the one.",
    description:
      "An abacus-and-counting system: progress slides coloured beads along a rod, dividers are a rod strung with beads, avatars are round wooden beads with a drilled hole, raised cards are framed in a lacquered wooden frame with a centre beam, filled cards are a ledger of tally columns, headings are a rounded, friendly sans and badges are bead-shaped pills. Lacquer red and jade on rice paper. Built for maths education, finance and budgeting, kids' learning and counting tools.",
    keywords: ["educational", "tactile", "orderly", "warm"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Kosugi+Maru&family=Nunito:wght@400;600;800&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f5ecdc",
    surface: "#fcf7ee",
    surfaceAlt: "#ebdfc8",
    text: "#231a16",
    textMuted: "#55473e",
    border: "#d8c8ad",
    borderStrong: "#231a16",
    primary: "#8e1c3c",
    onPrimary: "#ffffff",
    accent: "#2e8b57",
    onAccent: "#ffffff",
    success: "#2e7d32",
    warning: "#8a5900",
    danger: "#b3261e",
    info: "#2f5f86",
    onStatus: "#ffffff",
    focus: "#2e8b57",
    overlay: "rgba(35, 26, 22, 0.55)",
  },
  type: {
    fontDisplay: '"Kosugi Maru", "Arial Rounded MT Bold", sans-serif',
    fontBody: '"Nunito", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.26,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "16px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(35,26,22,0.12)",
    shadowMd: "0 10px 22px -12px rgba(35,26,22,0.3)",
    shadowLg: "0 26px 50px -20px rgba(35,26,22,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "460ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.3, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default abacus;
