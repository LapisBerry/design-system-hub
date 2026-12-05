import { defineTheme } from "@dsh/core";

/** Truck Art. Truck art: hand-painted florals, mirror chips, chain fringes (light only). */
export const truckart = defineTheme({
  meta: {
    id: "truckart",
    name: "Truck Art",
    tagline: "Painted for the long road.",
    description:
      "A painted-truck system: raised cards have a fringe of little chain bells hanging from the bottom edge, filled cards are crowded with hand-painted petals and mirror-chip dots, avatars are framed roundels with a mirror rim and a painted eye-flower, dividers are a scalloped painted border in three colours, buttons are glossy enamel with a bright trim line and headings are a bold, flowing Arabic-style display face. Pink, turquoise, marigold and green on cobalt. Built for street food, festivals and music, travel and transport, and loud, joyful brands.",
    keywords: ["exuberant", "decorative", "loud", "joyful"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Rakkas&family=Mukta:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fff6e6",
    surface: "#ffffff",
    surfaceAlt: "#ffe9c2",
    text: "#1d1f4a",
    textMuted: "#4b4c72",
    border: "#f1d9a6",
    borderStrong: "#1d2a8a",
    primary: "#c2185b",
    onPrimary: "#ffffff",
    accent: "#00838f",
    onAccent: "#ffffff",
    success: "#2e7d32",
    warning: "#8a5a00",
    danger: "#c62828",
    info: "#1d2a8a",
    onStatus: "#ffffff",
    focus: "#00838f",
    overlay: "rgba(29, 31, 74, 0.5)",
  },
  type: {
    fontDisplay: '"Rakkas", system-ui, sans-serif',
    fontBody: '"Mukta", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "12px",
    radiusLg: "20px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(29,31,74,0.12)",
    shadowMd: "0 10px 22px -12px rgba(29,31,74,0.28)",
    shadowLg: "0 24px 48px -22px rgba(29,31,74,0.32)",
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

export default truckart;
