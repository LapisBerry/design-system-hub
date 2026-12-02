import { defineTheme } from "@dsh/core";

/** Motel. Roadside motels: arrow signs, key fobs, starbursts (light only). */
export const motel = defineTheme({
  meta: {
    id: "motel",
    name: "Motel",
    tagline: "Vacancy. Pool. Color TV.",
    description:
      "A mid-century roadside-motel system: buttons are arrow-shaped signs ringed with light bulbs, avatars are diamond plastic key fobs with a room number, raised cards wear a sputnik starburst, headings swing in a neon sign-painter script, filled cards are tiled like a kidney-shaped pool, dividers are a row of boomerangs and badges glow like a VACANCY sign. Sunset orange and pool teal on adobe cream. Built for travel and hospitality, retro brands, road-trip guides and diners.",
    keywords: ["googie", "retro", "roadside", "sunny"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Yellowtail&family=Poppins:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f6ede2",
    surface: "#fffaf3",
    surfaceAlt: "#ecdfcd",
    text: "#2a1d17",
    textMuted: "#5e4c40",
    border: "#dccab4",
    borderStrong: "#2a1d17",
    primary: "#e05a2b",
    onPrimary: "#1f1410",
    accent: "#2a9d8f",
    onAccent: "#ffffff",
    success: "#2e7046",
    warning: "#8a5900",
    danger: "#b3261e",
    info: "#2a6a8a",
    onStatus: "#ffffff",
    focus: "#2a9d8f",
    overlay: "rgba(42, 29, 23, 0.55)",
  },
  type: {
    fontDisplay: '"Yellowtail", "Brush Script MT", cursive',
    fontBody: '"Poppins", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "12px",
    radiusLg: "20px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(42,29,23,0.12)",
    shadowMd: "0 10px 22px -10px rgba(42,29,23,0.3)",
    shadowLg: "0 26px 50px -20px rgba(42,29,23,0.35)",
    shadowControl: "0 0 14px -2px rgba(224,90,43,0.55)",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "120ms",
    durationBase: "240ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.3, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default motel;
