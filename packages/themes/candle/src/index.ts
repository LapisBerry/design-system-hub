import { defineTheme } from "@dsh/core";

/** Candle. Candlelight: tapers, wax drips, warm halos (dark only). */
export const candle = defineTheme({
  meta: {
    id: "candle",
    name: "Candle",
    tagline: "Lit one wick at a time.",
    description:
      "A candlelight system: the page is a dim room with a warm halo low in the centre, raised cards are pillars of cream wax with drips running from the top edge, avatars are flames with a blue base and a soft glow, buttons warm up and flicker on hover, dividers are a smoke-thin line that fades at both ends, the spinner is a flickering flame, progress is a burning wick and headings are a refined, light Garamond. Wax cream and flame amber on soot brown. Dark only. Built for candles and home fragrance, spas, restaurants and quiet evening apps.",
    keywords: ["intimate", "warm", "calm", "glowing"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Cormorant+Infant:wght@400;500;600&family=Gentium+Book+Plus:wght@400;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#17110c",
    surface: "#211912",
    surfaceAlt: "#2b2118",
    text: "#f5ead8",
    textMuted: "#cdbba0",
    border: "#3b2e22",
    borderStrong: "#7a6448",
    primary: "#ffc46b",
    onPrimary: "#17110c",
    accent: "#e8a0a0",
    onAccent: "#17110c",
    success: "#a9d0a0",
    warning: "#ffc46b",
    danger: "#ff8a78",
    info: "#a8c2e0",
    onStatus: "#17110c",
    focus: "#ffc46b",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Cormorant Infant", Georgia, serif',
    fontBody: '"Gentium Book Plus", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.27,
    lineHeight: 1.65,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 500,
    trackingDisplay: "0.01em",
    trackingLabel: "0.18em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "16px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "1.5px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.5)",
    shadowMd: "0 10px 22px -12px rgba(0,0,0,0.8)",
    shadowLg: "0 24px 48px -22px rgba(0,0,0,0.9)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "200ms",
    durationBase: "380ms",
    durationSlow: "640ms",
    easing: "cubic-bezier(0.45, 0, 0.25, 1)",
    easingEnter: "cubic-bezier(0.22, 0.8, 0.3, 1)",
    pressScale: 0.99,
  },
});

export default candle;
