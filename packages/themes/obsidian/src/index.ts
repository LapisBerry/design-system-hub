import { defineTheme } from "@dsh/core";

/** Obsidian. Volcanic glass: oil-slick sheen, knapped shards, glints (dark only). */
export const obsidian = defineTheme({
  meta: {
    id: "obsidian",
    name: "Obsidian",
    tagline: "Forged in fire, cooled in glass.",
    description:
      "A volcanic-glass system: surfaces carry the oily rainbow sheen of conchoidal fractures, raised cards are knapped shards with chamfered corners, avatars are faceted flakes of glass, dividers are a razor edge catching a glint of light, headings are a sharp, rounded-geometric display face and progress shimmers in a violet and cyan oil-slick. Violet sheen and cyan glint on volcanic black. Dark only. Built for crypto and security, gaming, premium tech and dark luxury brands.",
    keywords: ["sleek", "sharp", "dark", "iridescent"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Zen+Dots&family=Manrope:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#0c0c10",
    surface: "#15151b",
    surfaceAlt: "#1d1d25",
    text: "#eeecf5",
    textMuted: "#aaa6bd",
    border: "#2c2b38",
    borderStrong: "#5e5a72",
    primary: "#b39ddb",
    onPrimary: "#0c0c10",
    accent: "#4dd0e1",
    onAccent: "#0c0c10",
    success: "#7fd1a0",
    warning: "#f2cf73",
    danger: "#ff8a8a",
    info: "#8ab8ff",
    onStatus: "#0c0c10",
    focus: "#4dd0e1",
    overlay: "rgba(0, 0, 0, 0.8)",
  },
  type: {
    fontDisplay: '"Zen Dots", "Arial Black", sans-serif',
    fontBody: '"Manrope", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 15,
    scaleRatio: 1.28,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.12em",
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
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 14px 30px -14px rgba(0,0,0,0.9)",
    shadowLg: "0 30px 60px -20px rgba(0,0,0,0.95)",
    shadowControl: "0 0 16px -4px rgba(179,157,219,0.5)",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "120ms",
    durationBase: "240ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.2, 1)",
    pressScale: 0.97,
  },
});

export default obsidian;
