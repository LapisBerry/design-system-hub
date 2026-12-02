import { defineTheme } from "@dsh/core";

/** Match. Matchbox labels: framed label art, striker strips, match-head avatars (light only). */
export const match = defineTheme({
  meta: {
    id: "match",
    name: "Match",
    tagline: "Strike only on the box.",
    description:
      "A matchbox system: raised cards are framed labels with a thick outer border and a fine inner line, a gritty striker strip runs down the side of cards and outline buttons, the spinner flares a match head, avatars are red match heads and badges are small printed tags. Safety-match red, deep teal and black on card stock, with a fat slab display face. Light only. Built for bars and restaurants, small-batch brands, travel souvenirs and print shops.",
    keywords: ["print", "label", "vintage", "punchy"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Ultra&family=Arimo:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Cutive+Mono&display=swap",
  },
  color: {
    bg: "#efe6d2",
    surface: "#fbf5e6",
    surfaceAlt: "#e9dcc0",
    text: "#1d1714",
    textMuted: "#5a4b40",
    border: "#d1bf9b",
    borderStrong: "#1d1714",
    primary: "#c0281f",
    onPrimary: "#ffffff",
    accent: "#1e4f6e",
    onAccent: "#ffffff",
    success: "#3d6b32",
    warning: "#8f5a00",
    danger: "#a3221a",
    info: "#1e4f6e",
    onStatus: "#ffffff",
    focus: "#1e4f6e",
    overlay: "rgba(29, 23, 20, 0.5)",
  },
  type: {
    fontDisplay: '"Ultra", "Rockwell Extra Bold", serif',
    fontBody: '"Arimo", system-ui, sans-serif',
    fontMono: '"Cutive Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "3px",
    radiusLg: "4px",
    radiusControl: "3px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(29, 23, 20, 0.08)",
    shadowMd: "0 10px 24px -12px rgba(29, 23, 20, 0.18)",
    shadowLg: "0 26px 50px -20px rgba(29, 23, 20, 0.24)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 50 },
  motion: {
    durationFast: "90ms",
    durationBase: "180ms",
    durationSlow: "320ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    pressScale: 0.97,
  },
});

export default match;
