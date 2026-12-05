import { defineTheme } from "@dsh/core";

/** Hanafuda. Hanafuda flower cards: bold flat flora, red backs, poetry ribbons (light only). */
export const hanafuda = defineTheme({
  meta: {
    id: "hanafuda",
    name: "Hanafuda",
    tagline: "Plum blossom, second month.",
    description:
      "A hanafuda system: raised cards are small flower cards with a thin black keyline, a flat bold plant motif in one corner and a cream face, filled cards are the deep red card back, avatars are round full moons on a red sky, buttons are flat and ink-edged like a printed card, badges are red poetry ribbons with a vertical label, dividers are a row of flat pine needles, progress is a line of twelve monthly cards and headings are an outlined, wood-block Japanese display face. Card red, indigo ink, pine green and moon cream. Built for games and play, Japanese food and culture, seasonal campaigns and illustration portfolios.",
    keywords: ["graphic", "playful", "seasonal", "bold"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Train+One&family=M+PLUS+1p:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f3eee2",
    surface: "#fdfaf2",
    surfaceAlt: "#ece4d0",
    text: "#1a1614",
    textMuted: "#4e463e",
    border: "#ddd2ba",
    borderStrong: "#6e6658",
    primary: "#3a2a5a",
    onPrimary: "#ffffff",
    accent: "#b81c22",
    onAccent: "#ffffff",
    success: "#1f5e34",
    warning: "#8a5a00",
    danger: "#a81a20",
    info: "#2c4f86",
    onStatus: "#ffffff",
    focus: "#b81c22",
    overlay: "rgba(26, 22, 20, 0.5)",
  },
  type: {
    fontDisplay: '"Train One", system-ui, sans-serif',
    fontBody: '"M PLUS 1p", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.04em",
    trackingLabel: "0.1em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "6px",
    radiusLg: "8px",
    radiusControl: "4px",
    borderWidth: "1.5px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "2px 2px 0 #6e6658",
    shadowMd: "4px 4px 0 #6e6658",
    shadowLg: "8px 8px 0 #6e6658",
    shadowControl: "2px 2px 0 #6e6658",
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

export default hanafuda;
