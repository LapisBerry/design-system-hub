import { defineTheme } from "@dsh/core";

/** Almanac. Farmer's almanacs: moon phases, woodcut suns, tables (light only). */
export const almanac = defineTheme({
  meta: {
    id: "almanac",
    name: "Almanac",
    tagline: "Plant by the moon.",
    description:
      "A farmer's-almanac system: dividers are a row of moon phases from new to full, avatars are engraved woodcut suns with radiating rays, raised cards are ruled almanac tables framed by a printer's rule, filled cards carry a faint seed-chart grid, headings are a classic old-style serif, progress is a calendar strip of days and badges are tiny zodiac-style signs. Field green and harvest rust on newsprint. Built for gardening and farming, weather, calendars and rural brands.",
    keywords: ["rural", "seasonal", "printed", "folksy"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Old+Standard+TT:ital,wght@0,400;0,700;1,400&family=Libre+Franklin:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f3ecd8",
    surface: "#fbf7ea",
    surfaceAlt: "#e8dfc4",
    text: "#1f2416",
    textMuted: "#4d5240",
    border: "#d3c9a8",
    borderStrong: "#1f2416",
    primary: "#2f3a1f",
    onPrimary: "#ffffff",
    accent: "#b5651d",
    onAccent: "#ffffff",
    success: "#3e6b35",
    warning: "#8a5900",
    danger: "#a3261b",
    info: "#2f5f86",
    onStatus: "#ffffff",
    focus: "#b5651d",
    overlay: "rgba(31, 36, 22, 0.55)",
  },
  type: {
    fontDisplay: '"Old Standard TT", Georgia, serif',
    fontBody: '"Libre Franklin", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.26,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "0.01em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "3px",
    radiusLg: "4px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 1px rgba(31,36,22,0.15)",
    shadowMd: "0 8px 18px -10px rgba(31,36,22,0.3)",
    shadowLg: "0 22px 40px -16px rgba(31,36,22,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "460ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.3, 1)",
    pressScale: 0.98,
  },
});

export default almanac;
