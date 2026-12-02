import { defineTheme } from "@dsh/core";

/** Hopscotch. Playground chalk: asphalt grit, chalk boxes, smudges (light only). */
export const hopscotch = defineTheme({
  meta: {
    id: "hopscotch",
    name: "Hopscotch",
    tagline: "One foot, two feet, turn around.",
    description:
      "A playground-chalk system: the page is grey asphalt speckled with grit, raised cards are chalk-drawn squares with a scrawled number in the corner, headings are written in a loose chalk hand, avatars are chalk circles filled with smudgy colour, dividers are a hopscotch row of boxes, progress is a dashed chalk line and buttons have chalky, powdery edges. Chalk blue and chalk pink on asphalt. Built for kids and schools, playgrounds, family activities and outdoor games.",
    keywords: ["playful", "childlike", "outdoor", "chalky"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Patrick+Hand&family=Nunito:wght@400;600;800&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#dfe3e6",
    surface: "#f2f4f5",
    surfaceAlt: "#d2d7db",
    text: "#1a2026",
    textMuted: "#474f57",
    border: "#bcc4ca",
    borderStrong: "#1a2026",
    primary: "#1d6fa5",
    onPrimary: "#ffffff",
    accent: "#ff5d8f",
    onAccent: "#1a2026",
    success: "#2e7d4f",
    warning: "#7a5400",
    danger: "#b3261e",
    info: "#1d6fa5",
    onStatus: "#ffffff",
    focus: "#ff5d8f",
    overlay: "rgba(26, 32, 38, 0.5)",
  },
  type: {
    fontDisplay: '"Patrick Hand", "Comic Sans MS", cursive',
    fontBody: '"Nunito", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.27,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.06em",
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
    shadowSm: "0 1px 2px rgba(26,32,38,0.12)",
    shadowMd: "0 8px 18px -10px rgba(26,32,38,0.28)",
    shadowLg: "0 24px 44px -18px rgba(26,32,38,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "380ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.4, 0.5, 1)",
    pressScale: 0.95,
  },
});

export default hopscotch;
