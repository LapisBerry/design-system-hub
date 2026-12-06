import { defineTheme } from "@dsh/core";

/** Marbles. Glass marbles: cat's-eye swirls, chalk rings, drawstring bags (light only). */
export const marbles = defineTheme({
  meta: {
    id: "marbles",
    name: "Marbles",
    tagline: "Knuckle down. Shoot.",
    description:
      "A glass-marble system: raised cards sit in a chalk ring drawn on the playground, filled cards are a scatter of cat's-eye marbles on blue, avatars are glossy marbles with a twisted coloured vane inside, buttons are big shooter marbles squashed into pills with a bright highlight, badges are cloth bag tags and dividers are rows of tiny marbles. Clear glass, cobalt, tangerine and jade. Light only. Built for children's games, casual mobile apps, toy shops and nostalgic brands.",
    keywords: ["glossy", "playful", "nostalgic", "colourful"],
    fontsHref: "https://fonts.googleapis.com/css2?family=DynaPuff:wght@600&family=Quicksand:wght@400;700&family=Sono&display=swap",
  },
  color: {
    bg: "#eef2f6",
    surface: "#ffffff",
    surfaceAlt: "#f1f1f2",
    text: "#141a2a",
    textMuted: "#5b5f6a",
    border: "#d9dadd",
    borderStrong: "#95989f",
    primary: "#1f4ab8",
    onPrimary: "#ffffff",
    accent: "#ef451a",
    onAccent: "#111111",
    success: "#1a7a5a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#ef451a",
    overlay: "rgba(20, 26, 42, 0.5)",
  },
  type: {
    fontDisplay: "\"DynaPuff\", system-ui, sans-serif",
    fontBody: "\"Quicksand\", system-ui, sans-serif",
    fontMono: "\"Sono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 600,
    trackingDisplay: "0.01em",
    trackingLabel: "0.04em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "10px",
    radiusMd: "18px",
    radiusLg: "28px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(20,26,42,0.12)",
    shadowMd: "0 8px 20px -10px rgba(20,26,42,0.28)",
    shadowLg: "0 22px 44px -20px rgba(20,26,42,0.34)",
    shadowControl: "none",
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

export default marbles;
