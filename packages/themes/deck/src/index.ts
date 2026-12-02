import { defineTheme } from "@dsh/core";

/** Deck. Skateboards: grip tape decks, wheels, stickers (dark only). */
export const deck = defineTheme({
  meta: {
    id: "deck",
    name: "Deck",
    tagline: "Drop in. Land it.",
    description:
      "A skateboard system: raised cards are decks with rounded nose and tail and a strip of gritty black grip tape on top, avatars are urethane wheels with a bearing hub, dividers are a rail with bolts, buttons are chunky sticker-bombed blocks, badges are slapped-on stickers, progress is a half-pipe ramp filling up and headings are a bold, rounded heavy face. Blaze orange and acid lime on asphalt. Dark only. Built for skate shops, streetwear, action sports and youth brands.",
    keywords: ["street", "energetic", "gritty", "bold"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Bowlby+One&family=Archivo:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#16181c",
    surface: "#1f2228",
    surfaceAlt: "#282c33",
    text: "#f1f2f4",
    textMuted: "#a9adb6",
    border: "#363a43",
    borderStrong: "#6b707b",
    primary: "#ff5a1f",
    onPrimary: "#16181c",
    accent: "#b6f500",
    onAccent: "#16181c",
    success: "#4ade80",
    warning: "#ffd23f",
    danger: "#ff6b6b",
    info: "#5ab0ff",
    onStatus: "#16181c",
    focus: "#b6f500",
    overlay: "rgba(0, 0, 0, 0.8)",
  },
  type: {
    fontDisplay: '"Bowlby One", "Arial Black", sans-serif',
    fontBody: '"Archivo", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "16px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 12px 26px -12px rgba(0,0,0,0.85)",
    shadowLg: "0 30px 60px -20px rgba(0,0,0,0.95)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.5, 0.5, 1)",
    pressScale: 0.94,
  },
});

export default deck;
