import { defineTheme } from "@dsh/core";

/** Sequin. Sequin gown: overlapping scales of shimmer, champagne and midnight (dark only). */
export const sequin = defineTheme({
  meta: {
    id: "sequin",
    name: "Sequin",
    tagline: "Catch the light, all night.",
    description:
      "A sequin system: raised cards are midnight velvet trimmed with a band of overlapping round sequins along the top that catch the light, filled cards are a full field of sequin scales with a shimmering highlight, avatars are a single big paillette with a bright glint, buttons are champagne with a sweeping sheen, badges are rhinestone pills, dividers are a strand of tiny sequins, progress shimmers as it grows and headings are a thin, elegant geometric display face. Midnight, champagne gold and blush shimmer. Dark only. Built for nightlife and events, fashion and beauty, awards and galas, and New Year campaigns.",
    keywords: ["glamorous", "shimmering", "elegant", "night"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Megrim&family=Josefin+Sans:wght@300;400;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#0f0e17",
    surface: "#18162a",
    surfaceAlt: "#211e36",
    text: "#f4efe6",
    textMuted: "#c4bdb4",
    border: "#302c48",
    borderStrong: "#6e6888",
    primary: "#e8c98a",
    onPrimary: "#0f0e17",
    accent: "#f2a8c0",
    onAccent: "#0f0e17",
    success: "#9fd8b0",
    warning: "#f0cc70",
    danger: "#ff8e9a",
    info: "#9cbcf2",
    onStatus: "#0f0e17",
    focus: "#f2a8c0",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Megrim", system-ui, sans-serif',
    fontBody: '"Josefin Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 300,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.06em",
    trackingLabel: "0.2em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "8px",
    radiusLg: "14px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "1px",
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

export default sequin;
