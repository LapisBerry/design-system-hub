import { defineTheme } from "@dsh/core";

/** Starchart. Celestial atlas: constellation lines, star magnitudes, coordinate grids (dark only). */
export const starchart = defineTheme({
  meta: {
    id: "starchart",
    name: "Starchart",
    tagline: "Navigate by the old lights.",
    description:
      "A celestial-atlas system: the page is a midnight star field with a faint right-ascension grid, raised cards are star-chart plates with a degree-ticked rim, filled cards carry dotted constellation figures, avatars are stars drawn to magnitude with spiked glints, badges are catalogue numbers, dividers are a dotted ecliptic line with tiny stars, progress is a dotted constellation filling in point by point and headings are an engraved unicase serif. Starlight cream and old-gold on midnight navy. Dark only. Built for astronomy and science, meditation and sleep, horoscopes and night-time brands.",
    keywords: ["mysterious", "scholarly", "serene", "vast"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Cormorant+Unicase:wght@400;500;600&family=Crimson+Text:wght@400;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#0b1024",
    surface: "#121935",
    surfaceAlt: "#182143",
    text: "#f2ecd8",
    textMuted: "#c0bfd0",
    border: "#26305a",
    borderStrong: "#5a6494",
    primary: "#e8c76a",
    onPrimary: "#0b1024",
    accent: "#9fb8ff",
    onAccent: "#0b1024",
    success: "#9fd8b0",
    warning: "#e8c76a",
    danger: "#ff8f98",
    info: "#9fb8ff",
    onStatus: "#0b1024",
    focus: "#e8c76a",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Cormorant Unicase", Georgia, serif',
    fontBody: '"Crimson Text", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.25,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 500,
    trackingDisplay: "0.08em",
    trackingLabel: "0.2em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "8px",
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

export default starchart;
