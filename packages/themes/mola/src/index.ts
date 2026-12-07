import { defineTheme } from "@dsh/core";

/** Mola. Mola panels: layered reverse appliqué, cut channels, bright outlines (light only). */
export const mola = defineTheme({
  meta: {
    id: "mola",
    name: "Mola",
    tagline: "Cut down through the layers.",
    description:
      "A mola textile system: raised cards are stacked cloth layers cut away in concentric channels so red, black and orange outline each other, filled cards are maze-like offset bands, avatars are layered rings of colour, buttons carry a cut channel inside their edge, badges are tiny triangle tabs and dividers are zigzag slits. Saturated red, black, orange and leaf green. Light only. Built for craft markets, cultural centres, bold children's brands and festival sites.",
    keywords: ["layered", "bold", "folk", "vivid"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Protest+Riot&family=Krub:wght@400;700&family=Fira+Code&display=swap",
  },
  color: {
    bg: "#fde8d4",
    surface: "#fff8f0",
    surfaceAlt: "#f1eae3",
    text: "#1c1210",
    textMuted: "#605753",
    border: "#dbd3cc",
    borderStrong: "#99918b",
    primary: "#c3161c",
    onPrimary: "#ffffff",
    accent: "#e07a10",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#9a5000",
    danger: "#b3261e",
    info: "#1f4a9a",
    onStatus: "#ffffff",
    focus: "#e07a10",
    overlay: "rgba(28, 18, 16, 0.5)",
  },
  type: {
    fontDisplay: "\"Protest Riot\", system-ui, sans-serif",
    fontBody: "\"Krub\", system-ui, sans-serif",
    fontMono: "\"Fira Code\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.05em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "14px",
    radiusLg: "22px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "4px",
  },
  elevation: {
    shadowSm: "none",
    shadowMd: "none",
    shadowLg: "none",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "90ms",
    durationBase: "160ms",
    durationSlow: "260ms",
    easing: "cubic-bezier(0.2, 0, 0, 1)",
    easingEnter: "cubic-bezier(0.1, 0.9, 0.2, 1)",
    pressScale: 0.97,
  },
});

export default mola;
