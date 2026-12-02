import { defineTheme } from "@dsh/core";

/** Fresco. Renaissance frescoes: lime plaster, halos, painted borders (light only). */
export const fresco = defineTheme({
  meta: {
    id: "fresco",
    name: "Fresco",
    tagline: "Painted into wet plaster.",
    description:
      "A Renaissance-fresco system: the page is lime plaster with fine craquelure and patches of each day's giornata, raised cards are faded painted panels framed by a Pompeian red and ochre border, avatars wear a gilded halo, headings are carved in Roman inscriptional capitals, dividers are a painted band of fictive marble, and fills are softly faded as though weathered for centuries. Lapis blue and terracotta on lime plaster. Built for museums and heritage, art history, churches and cultural tourism.",
    keywords: ["classical", "faded", "painterly", "sacred"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Tenor+Sans&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f1e4d0",
    surface: "#f9f1e3",
    surfaceAlt: "#e8d8bf",
    text: "#2a221b",
    textMuted: "#5c5044",
    border: "#d8c6a8",
    borderStrong: "#2a221b",
    primary: "#5a6e9a",
    onPrimary: "#ffffff",
    accent: "#c2703d",
    onAccent: "#ffffff",
    success: "#4f7a4a",
    warning: "#8a5900",
    danger: "#a3352b",
    info: "#4f6e9a",
    onStatus: "#ffffff",
    focus: "#c2703d",
    overlay: "rgba(42, 34, 27, 0.55)",
  },
  type: {
    fontDisplay: '"Tenor Sans", "Optima", sans-serif',
    fontBody: '"EB Garamond", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.26,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 500,
    weightDisplay: 400,
    trackingDisplay: "0.06em",
    trackingLabel: "0.16em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(42,34,27,0.12)",
    shadowMd: "0 10px 22px -12px rgba(42,34,27,0.3)",
    shadowLg: "0 26px 50px -20px rgba(42,34,27,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "180ms",
    durationBase: "320ms",
    durationSlow: "560ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.3, 1)",
    pressScale: 0.98,
  },
});

export default fresco;
