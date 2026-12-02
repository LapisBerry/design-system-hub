import { defineTheme } from "@dsh/core";

/** Crayon. Crayons: waxy strokes, paper wrappers, scribbles (light only). */
export const crayon = defineTheme({
  meta: {
    id: "crayon",
    name: "Crayon",
    tagline: "Colour outside the lines.",
    description:
      "A crayon-box system: solid buttons, badges and progress are filled with waxy diagonal strokes, avatars are crayon tips in their paper wrappers, outlined cards are drawn with a thick waxy edge, dividers and active tabs are scribbled zigzags and headings use a rough crayon-drawn face. Leaf green and tangerine on manila paper. Built for children's learning, art classes, family apps and playful campaigns.",
    keywords: ["childlike", "waxy", "colourful", "scribbled"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Cabin+Sketch:wght@400;700&family=Andika:wght@400;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fbf7ee",
    surface: "#ffffff",
    surfaceAlt: "#f4eddc",
    text: "#262019",
    textMuted: "#5c5447",
    border: "#ddd2bb",
    borderStrong: "#262019",
    primary: "#1f7a3a",
    onPrimary: "#ffffff",
    accent: "#f28c28",
    onAccent: "#262019",
    success: "#2e8b3a",
    warning: "#8a5900",
    danger: "#c62f22",
    info: "#1f78b4",
    onStatus: "#ffffff",
    focus: "#8a2be2",
    overlay: "rgba(38, 32, 25, 0.5)",
  },
  type: {
    fontDisplay: '"Cabin Sketch", "Comic Sans MS", cursive',
    fontBody: '"Andika", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.27,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "0em",
    trackingLabel: "0.02em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "10px",
    radiusLg: "16px",
    radiusControl: "10px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(38,32,25,0.15)",
    shadowMd: "0 8px 18px -10px rgba(38,32,25,0.3)",
    shadowLg: "0 22px 44px -18px rgba(38,32,25,0.4)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "360ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.4, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default crayon;
