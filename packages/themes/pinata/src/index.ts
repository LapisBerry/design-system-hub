import { defineTheme } from "@dsh/core";

/** Piñata. Party piñatas: fringed tissue paper in rainbow bands, crepe streamers (light only). */
export const pinata = defineTheme({
  meta: {
    id: "pinata",
    name: "Piñata",
    tagline: "Swing until it bursts.",
    description:
      "A piñata system: raised cards are wrapped in rows of fringed tissue paper in rainbow bands along the bottom, filled cards are the full fringed body in hot pink, orange and turquoise, avatars are little star piñatas, buttons are crepe-paper bright with a frayed edge, badges are candy wrappers and dividers are a ruffled tissue fringe. Hot pink, tangerine, lime, turquoise and violet. Light only. Built for party supplies, kids' entertainment, Latin food brands and festive campaigns.",
    keywords: ["festive", "colourful", "playful", "loud"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Agbalumo&family=Baloo+2:wght@400;700&family=Anonymous+Pro&display=swap",
  },
  color: {
    bg: "#fff6f0",
    surface: "#fffdfb",
    surfaceAlt: "#f2efee",
    text: "#2a1022",
    textMuted: "#6a5763",
    border: "#ddd7d8",
    borderStrong: "#9f9299",
    primary: "#c0136a",
    onPrimary: "#ffffff",
    accent: "#188ab0",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#188ab0",
    overlay: "rgba(42, 16, 34, 0.5)",
  },
  type: {
    fontDisplay: "\"Agbalumo\", system-ui, sans-serif",
    fontBody: "\"Baloo 2\", system-ui, sans-serif",
    fontMono: "\"Anonymous Pro\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.33,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.04em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "14px",
    radiusLg: "20px",
    radiusControl: "12px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "2px 2px 0 #2a1022",
    shadowMd: "4px 4px 0 #2a1022",
    shadowLg: "8px 8px 0 #2a1022",
    shadowControl: "2px 2px 0 #2a1022",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "440ms",
    easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    easingEnter: "cubic-bezier(0.34, 1.7, 0.5, 1)",
    pressScale: 0.94,
  },
});

export default pinata;
