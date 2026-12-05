import { defineTheme } from "@dsh/core";

/** Scrimshaw. Scrimshaw: ivory bone, fine black etching, hatching, ship's rope (light only). */
export const scrimshaw = defineTheme({
  meta: {
    id: "scrimshaw",
    name: "Scrimshaw",
    tagline: "Etched by lamplight at sea.",
    description:
      "A scrimshaw system: raised cards are polished bone panels with fine black etched hatching in the corners and a thin incised border, filled cards are dense crosshatching that darkens towards the edges, avatars are etched portrait ovals, buttons are oiled black with an etched-line edge, badges are incised scroll banners, dividers are a twisted ship's rope, progress is a line being etched across and headings are a stout, blackletter-flavoured display face. Bone ivory, etching black and a touch of sealing red. Built for maritime and heritage brands, tattoo studios, whisky and spirits, and literary sites.",
    keywords: ["etched", "maritime", "antique", "monochrome"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Germania+One&family=Crimson+Pro:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#ece0c0",
    surface: "#faf5e8",
    surfaceAlt: "#e2d4ae",
    text: "#1a1714",
    textMuted: "#4c463c",
    border: "#d6cbb0",
    borderStrong: "#6e665a",
    primary: "#1a1714",
    onPrimary: "#f1ead8",
    accent: "#9a2a22",
    onAccent: "#ffffff",
    success: "#3e6436",
    warning: "#8a5a00",
    danger: "#9a2a22",
    info: "#33577a",
    onStatus: "#ffffff",
    focus: "#9a2a22",
    overlay: "rgba(26, 23, 20, 0.5)",
  },
  type: {
    fontDisplay: '"Germania One", system-ui, sans-serif',
    fontBody: '"Crimson Pro", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.28,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "3px",
    borderWidth: "1px",
    borderWidthStrong: "1.5px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(26,23,20,0.12)",
    shadowMd: "0 10px 22px -12px rgba(26,23,20,0.28)",
    shadowLg: "0 24px 48px -22px rgba(26,23,20,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "440ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.35, 1)",
    pressScale: 0.97,
  },
});

export default scrimshaw;
