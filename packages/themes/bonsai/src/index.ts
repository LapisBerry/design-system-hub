import { defineTheme } from "@dsh/core";

/** Bonsai. Bonsai: clay pots, raked gravel, moss, wired branches (light only). */
export const bonsai = defineTheme({
  meta: {
    id: "bonsai",
    name: "Bonsai",
    tagline: "Patience, pruned.",
    description:
      "A bonsai system: raised cards are shallow unglazed pots with a clay-brown lip and little feet, filled cards are raked gravel beds of fine parallel lines, avatars are domes of moss, dividers are a branch with copper training wire spiralled round it, progress is moss creeping along a tray and headings are a brushy, unhurried Japanese-style serif. Pine green and fired clay on rice paper. Built for gardening, wellness and slow-living brands, tea houses and mindfulness apps.",
    keywords: ["calm", "patient", "natural", "refined"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Yuji+Syuku&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f1efe6",
    surface: "#fbfaf5",
    surfaceAlt: "#e6e3d6",
    text: "#22261c",
    textMuted: "#535847",
    border: "#d3d0c0",
    borderStrong: "#3e5a2f",
    primary: "#3e5a2f",
    onPrimary: "#ffffff",
    accent: "#9c4a2f",
    onAccent: "#ffffff",
    success: "#3e7a3a",
    warning: "#8a5d00",
    danger: "#a8322a",
    info: "#3a5f7a",
    onStatus: "#ffffff",
    focus: "#9c4a2f",
    overlay: "rgba(34, 38, 28, 0.5)",
  },
  type: {
    fontDisplay: '"Yuji Syuku", "Hiragino Mincho ProN", serif',
    fontBody: '"Zen Kaku Gothic New", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.75,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.14em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 1px rgba(34,38,28,0.1)",
    shadowMd: "0 8px 18px -10px rgba(34,38,28,0.3)",
    shadowLg: "0 22px 44px -20px rgba(34,38,28,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 56 },
  motion: {
    durationFast: "200ms",
    durationBase: "380ms",
    durationSlow: "640ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 0.9, 0.4, 1)",
    pressScale: 0.98,
  },
});

export default bonsai;
