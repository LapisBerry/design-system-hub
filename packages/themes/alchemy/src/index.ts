import { defineTheme } from "@dsh/core";

/** Alchemy. Alchemy: squared-circle sigils, astrolabes, gilt, flasks (dark only). */
export const alchemy = defineTheme({
  meta: {
    id: "alchemy",
    name: "Alchemy",
    tagline: "As above, so below.",
    description:
      "An alchemist's-workshop system: avatars are sigils of a circle squared inside a triangle, raised cards bear an astrolabe ring in the corner, headings are gilded in a wandering hand-lettered face, dividers carry the sun and moon glyphs between gold rules, progress bubbles like a liquid in a flask and the spinner is a turning ring of runes. Gold leaf and verdigris on soot. Dark only. Built for fantasy and occult games, tarot and astrology, mystery brands and craft spirits.",
    keywords: ["arcane", "mystical", "gilded", "esoteric"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Macondo&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#15130f",
    surface: "#1e1b15",
    surfaceAlt: "#28241c",
    text: "#f2ead8",
    textMuted: "#b8ad94",
    border: "#3a3426",
    borderStrong: "#7a6f58",
    primary: "#c9a227",
    onPrimary: "#15130f",
    accent: "#7fb069",
    onAccent: "#15130f",
    success: "#8fd1a6",
    warning: "#f2cf73",
    danger: "#ff8f7a",
    info: "#9cc4e6",
    onStatus: "#15130f",
    focus: "#c9a227",
    overlay: "rgba(6, 5, 3, 0.8)",
  },
  type: {
    fontDisplay: '"Macondo", "Papyrus", fantasy',
    fontBody: '"Cormorant Garamond", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.28,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 12px 28px -12px rgba(0,0,0,0.85)",
    shadowLg: "0 30px 60px -20px rgba(0,0,0,0.95)",
    shadowControl: "0 0 16px -4px rgba(201,162,39,0.5)",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "180ms",
    durationBase: "340ms",
    durationSlow: "600ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default alchemy;
