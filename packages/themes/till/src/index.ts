import { defineTheme } from "@dsh/core";

/** Till. Antique cash register: brass scrollwork, pop-up number flags, round keys (light only). */
export const till = defineTheme({
  meta: {
    id: "till",
    name: "Till",
    tagline: "Ring it up. Ka-ching.",
    description:
      "An antique-cash-register system: raised cards are ornate brass housings with an embossed scroll border and a marble ledge along the bottom, filled cards are the glass window where the amount flags pop up, avatars are round typewriter-style keys with a chrome rim, buttons are tall key-levers that press down with a satisfying depth, badges are pop-up amount flags, dividers are a brass scroll rail, progress counts up like the drawer opening and headings are a playful, ornamented slab. Brass, marble white and register red. Built for shops and point of sale, finance and budgeting apps, vintage retail and coffee shops.",
    keywords: ["ornate", "mechanical", "vintage", "satisfying"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Oldenburg&family=Libre+Baskerville:wght@400;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f4efe2",
    surface: "#fcf9f0",
    surfaceAlt: "#ece3cc",
    text: "#241c10",
    textMuted: "#57492f",
    border: "#dfd2ae",
    borderStrong: "#9a8650",
    primary: "#6a4a10",
    onPrimary: "#ffffff",
    accent: "#a0201e",
    onAccent: "#ffffff",
    success: "#3d6a30",
    warning: "#8a5a00",
    danger: "#a0201e",
    info: "#315c84",
    onStatus: "#ffffff",
    focus: "#a0201e",
    overlay: "rgba(36, 28, 16, 0.5)",
  },
  type: {
    fontDisplay: '"Oldenburg", system-ui, sans-serif',
    fontBody: '"Libre Baskerville", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "6px",
    borderWidth: "1.5px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(36,28,16,0.12)",
    shadowMd: "0 10px 22px -12px rgba(36,28,16,0.28)",
    shadowLg: "0 24px 48px -22px rgba(36,28,16,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "cubic-bezier(0.3, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.3, 1)",
    pressScale: 0.96,
  },
});

export default till;
