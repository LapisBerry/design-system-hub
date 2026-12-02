import { defineTheme } from "@dsh/core";

/** Vend. Vending machines: glass fronts, spiral coils, LED codes, keypads (light only). */
export const vend = defineTheme({
  meta: {
    id: "vend",
    name: "Vend",
    tagline: "Make your selection.",
    description:
      "A vending-machine system: raised cards are lit glass fronts with chrome trim and a row of spiral coils along the bottom, filled cards are the machine's painted side panel, avatars are round coin-return buttons, badges are red LED selection codes on black, buttons are square keypad keys with a hard pressed state, dividers are a chrome rail and headings are a chunky, tilted signage face. Navy and cherry red on cool white. Built for snacks and drinks, retail kiosks, self-service ordering and convenience stores.",
    keywords: ["retro", "mechanical", "snappy", "bright"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Tilt+Warp&family=Rubik:wght@400;500;700&family=Share+Tech+Mono&display=swap",
  },
  color: {
    bg: "#e8eef4",
    surface: "#f7f9fb",
    surfaceAlt: "#dbe3ec",
    text: "#121c2b",
    textMuted: "#47546a",
    border: "#c3cedb",
    borderStrong: "#1b3a6b",
    primary: "#1b3a6b",
    onPrimary: "#ffffff",
    accent: "#ff3d57",
    onAccent: "#121c2b",
    success: "#1f7a46",
    warning: "#8a5900",
    danger: "#c4162e",
    info: "#1b3a6b",
    onStatus: "#ffffff",
    focus: "#ff3d57",
    overlay: "rgba(18, 28, 43, 0.55)",
  },
  type: {
    fontDisplay: '"Tilt Warp", "Arial Black", sans-serif',
    fontBody: '"Rubik", system-ui, sans-serif',
    fontMono: '"Share Tech Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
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
    shadowSm: "0 1px 2px rgba(18,28,43,0.15)",
    shadowMd: "0 10px 22px -10px rgba(18,28,43,0.35)",
    shadowLg: "0 26px 50px -20px rgba(18,28,43,0.4)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "70ms",
    durationBase: "150ms",
    durationSlow: "260ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.4, 0.5, 1)",
    pressScale: 0.95,
  },
});

export default vend;
