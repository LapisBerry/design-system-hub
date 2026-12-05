import { defineTheme } from "@dsh/core";

/** Carpet. Arcade carpet: neon squiggles, planets and zigzags glowing on black (dark only). */
export const carpet = defineTheme({
  meta: {
    id: "carpet",
    name: "Carpet",
    tagline: "Cosmic shapes underfoot.",
    description:
      "A cosmic arcade-carpet system: the page is a black carpet strewn with neon planets, squiggles, zigzags and little rings, raised cards are dark panels with a glowing magenta edge and a scatter of shapes in one corner, filled cards are a dense patch of carpet pattern, avatars are ringed planets in rotating neon colours, buttons glow under blacklight, badges are neon outlines, dividers are a zigzag in electric blue, progress is a stripe of neon confetti and headings are a chunky, grooved retro display face. Magenta, cyan, lime and violet on black pile. Dark only. Built for arcades and bowling, cinemas and family fun, game launches and 90s nostalgia.",
    keywords: ["neon", "playful", "nostalgic", "busy"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Rubik+Vinyl&family=Chakra+Petch:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#0b0a12",
    surface: "#14121e",
    surfaceAlt: "#1c1a2a",
    text: "#f6f2ff",
    textMuted: "#c4bcd8",
    border: "#2c2842",
    borderStrong: "#5a5280",
    primary: "#ff4fd8",
    onPrimary: "#0b0a12",
    accent: "#3ae0ff",
    onAccent: "#0b0a12",
    success: "#b6ff3a",
    warning: "#ffd23a",
    danger: "#ff5a7a",
    info: "#3ae0ff",
    onStatus: "#0b0a12",
    focus: "#3ae0ff",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Rubik Vinyl", system-ui, sans-serif',
    fontBody: '"Chakra Petch", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "12px",
    radiusLg: "20px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.5)",
    shadowMd: "0 10px 22px -12px rgba(0,0,0,0.8)",
    shadowLg: "0 24px 48px -22px rgba(0,0,0,0.9)",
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

export default carpet;
