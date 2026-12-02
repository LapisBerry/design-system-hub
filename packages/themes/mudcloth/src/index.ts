import { defineTheme } from "@dsh/core";

/** Mudcloth. Mud-dyed cloth: hand-painted dashes, dots, crosses and zigzags (light only). */
export const mudcloth = defineTheme({
  meta: {
    id: "mudcloth",
    name: "Mudcloth",
    tagline: "Marked by hand, line by line.",
    description:
      "A mud-dyed cloth system: panels are edged with hand-painted dash rows, filled cards carry rows of dots, crosses and zigzags, dividers are a band of painted marks, checkboxes fill with a cross and avatars are dotted rings. Dark earth brown and rust on undyed cotton, with a tall condensed display face. Light only. Built for home goods and interiors, craft markets, cafes and lifestyle brands.",
    keywords: ["textile", "earthy", "patterned", "handmade"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Fjalla+One&family=Ubuntu:ital,wght@0,400;0,500;0,700;1,400&family=Ubuntu+Mono:wght@400;700&display=swap",
  },
  color: {
    bg: "#ece2d0",
    surface: "#f6efe2",
    surfaceAlt: "#e0d2b9",
    text: "#2a1d14",
    textMuted: "#5e4b3b",
    border: "#cdbb9c",
    borderStrong: "#2a1d14",
    primary: "#3a2618",
    onPrimary: "#f6efe2",
    accent: "#b0562a",
    onAccent: "#ffffff",
    success: "#4b6a32",
    warning: "#8a5a10",
    danger: "#9e2f22",
    info: "#36506b",
    onStatus: "#ffffff",
    focus: "#b0562a",
    overlay: "rgba(42, 29, 20, 0.5)",
  },
  type: {
    fontDisplay: '"Fjalla One", "Arial Narrow", sans-serif',
    fontBody: '"Ubuntu", system-ui, sans-serif',
    fontMono: '"Ubuntu Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 500,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "3px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(58, 38, 24, 0.08)",
    shadowMd: "0 10px 24px -12px rgba(58, 38, 24, 0.18)",
    shadowLg: "0 26px 50px -20px rgba(58, 38, 24, 0.24)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 50 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "400ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    pressScale: 0.98,
  },
});

export default mudcloth;
