import { defineTheme } from "@dsh/core";

/** Boba. Bubble tea: tapioca pearls, sealed cup film, fat straws (light only). */
export const boba = defineTheme({
  meta: {
    id: "boba",
    name: "Boba",
    tagline: "Shake it, poke it, sip.",
    description:
      "A bubble-tea system: raised cards are plastic cups with a sealed printed film across the top and a band of dark tapioca pearls settled at the bottom, filled cards are milk tea with jelly cubes, avatars are fat straws poked through a cup seal, buttons are soft and chewy with a pearl dot, badges are sweetness-level chips, dividers are a row of tapioca pearls, progress is milk tea rising through pearls and headings are a soft, rounded Korean display face. Taro purple, brown sugar and matcha on milk-tea beige. Built for bubble-tea and dessert shops, ordering apps, student brands and playful food.",
    keywords: ["sweet", "chewy", "playful", "trendy"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Dongle:wght@400;700&family=Gothic+A1:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f6efe7",
    surface: "#fffbf6",
    surfaceAlt: "#ede1d2",
    text: "#2c2124",
    textMuted: "#5e4e52",
    border: "#e2d2c0",
    borderStrong: "#6a3f8a",
    primary: "#6a3f8a",
    onPrimary: "#ffffff",
    accent: "#7a4a22",
    onAccent: "#ffffff",
    success: "#3f7a3a",
    warning: "#8a5a00",
    danger: "#b8323a",
    info: "#3a64a0",
    onStatus: "#ffffff",
    focus: "#7a4a22",
    overlay: "rgba(44, 33, 36, 0.5)",
  },
  type: {
    fontDisplay: '"Dongle", system-ui, sans-serif',
    fontBody: '"Gothic A1", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "0em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "10px",
    radiusMd: "18px",
    radiusLg: "28px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(44,33,36,0.12)",
    shadowMd: "0 10px 22px -12px rgba(44,33,36,0.28)",
    shadowLg: "0 24px 48px -22px rgba(44,33,36,0.32)",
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

export default boba;
