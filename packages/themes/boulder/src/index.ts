import { defineTheme } from "@dsh/core";

/** Boulder. Climbing gym: coloured holds, chalk dust, plywood walls (light only). */
export const boulder = defineTheme({
  meta: {
    id: "boulder",
    name: "Boulder",
    tagline: "Send it.",
    description:
      "A bouldering-gym system: the page is a plywood wall dotted with bolt holes, raised cards carry chunky coloured holds bolted to the corners, filled cards are dusted with chalk handprints, avatars are rounded climbing holds in grade colours, buttons are grippy with a textured face, badges are taped grade tags, dividers are a strip of route tape, progress is a route of holds climbing to the top and headings are a rough, cratered display face. Hold colours of teal, magenta, lemon and orange on birch ply. Built for climbing gyms, fitness and outdoor brands, community sports and youth clubs.",
    keywords: ["sporty", "gritty", "colourful", "communal"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Rubik+Moonrocks&family=Outfit:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f1e6d2",
    surface: "#fbf6ec",
    surfaceAlt: "#e8dabd",
    text: "#262019",
    textMuted: "#58503f",
    border: "#d8c7a4",
    borderStrong: "#1b6f74",
    primary: "#1b6f74",
    onPrimary: "#ffffff",
    accent: "#b51d78",
    onAccent: "#ffffff",
    success: "#3b7a2b",
    warning: "#8a5a00",
    danger: "#b8282b",
    info: "#2c5f9a",
    onStatus: "#ffffff",
    focus: "#b51d78",
    overlay: "rgba(38, 32, 25, 0.5)",
  },
  type: {
    fontDisplay: '"Rubik Moonrocks", system-ui, sans-serif',
    fontBody: '"Outfit", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "14px",
    radiusLg: "22px",
    radiusControl: "12px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(38,32,25,0.12)",
    shadowMd: "0 10px 22px -12px rgba(38,32,25,0.28)",
    shadowLg: "0 24px 48px -22px rgba(38,32,25,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "120ms",
    durationBase: "240ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    easingEnter: "cubic-bezier(0.34, 1.7, 0.5, 1)",
    pressScale: 0.92,
  },
});

export default boulder;
