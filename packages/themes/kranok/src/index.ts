import { defineTheme } from "@dsh/core";

/** Kranok. Thai temple art: gilded kranok flames, lai rot nam gold on black (dark only). */
export const kranok = defineTheme({
  meta: {
    id: "kranok",
    name: "Kranok",
    tagline: "Gold flames on black lacquer.",
    description:
      "A Thai temple-art system: the page is deep black lacquer, raised cards are lacquered panels framed in gilded kranok flame motifs that curl inward at the corners, filled cards are lai rot nam gold-leaf patterning on lacquer, avatars are gilded lotus buds in a pointed frame, buttons are gold leaf with a flame-tip edge, badges are small gilded plaques, dividers are a running chain of kranok flames, progress is gold being laid along a groove and headings are an ornate Thai-Latin display serif with flared terminals. Gold leaf, temple red and lacquer black. Dark only. Built for Thai food and culture, spas and hotels, heritage and festivals, and luxury gifting.",
    keywords: ["ornate", "sacred", "luxurious", "radiant"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Srisakdi:wght@400;700&family=Sarabun:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#0e0c10",
    surface: "#1b1716",
    surfaceAlt: "#241f1d",
    text: "#f4ead4",
    textMuted: "#c9bca4",
    border: "#3a302a",
    borderStrong: "#8a6a3a",
    primary: "#f0cc6a",
    onPrimary: "#0e0c10",
    accent: "#d04a3a",
    onAccent: "#0e0c10",
    success: "#a8d09a",
    warning: "#e8c36a",
    danger: "#ff8a7a",
    info: "#a6c2e6",
    onStatus: "#0e0c10",
    focus: "#f0cc6a",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Srisakdi", Georgia, serif',
    fontBody: '"Sarabun", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 700,
    trackingDisplay: "0.02em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "6px",
    radiusLg: "12px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.5)",
    shadowMd: "0 10px 22px -12px rgba(0,0,0,0.8)",
    shadowLg: "0 24px 48px -22px rgba(0,0,0,0.9)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "200ms",
    durationBase: "380ms",
    durationSlow: "640ms",
    easing: "cubic-bezier(0.45, 0, 0.25, 1)",
    easingEnter: "cubic-bezier(0.22, 0.8, 0.3, 1)",
    pressScale: 0.99,
  },
});

export default kranok;
