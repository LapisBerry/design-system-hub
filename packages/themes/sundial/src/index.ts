import { defineTheme } from "@dsh/core";

/** Sundial. Garden sundials: bronze gnomons, engraved hour lines, Roman numerals (light only). */
export const sundial = defineTheme({
  meta: {
    id: "sundial",
    name: "Sundial",
    tagline: "I count only the sunny hours.",
    description:
      "A sundial system: the page is warm sandstone in afternoon light, raised cards are engraved dial plates with radiating hour lines from one corner, filled cards are bronze with a long gnomon shadow falling across, avatars are small dial faces, buttons are patinated bronze, badges are engraved numerals and dividers are a scale of hour ticks. Sandstone, bronze, verdigris and shadow grey. Light only. Built for gardens and heritage sites, time and productivity tools, classical brands and education.",
    keywords: ["classical", "warm", "timeless", "engraved"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Mate+SC&family=Gentium+Book+Plus:wght@400;700&family=Cutive+Mono&display=swap",
  },
  color: {
    bg: "#f2e8d4",
    surface: "#fbf6ea",
    surfaceAlt: "#eee9dd",
    text: "#221a10",
    textMuted: "#544636",
    border: "#d8d3c7",
    borderStrong: "#999388",
    primary: "#7a4a1a",
    onPrimary: "#ffffff",
    accent: "#3a8a7a",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#3a8a7a",
    overlay: "rgba(34, 26, 16, 0.5)",
  },
  type: {
    fontDisplay: "\"Mate SC\", Georgia, serif",
    fontBody: "\"Gentium Book Plus\", Georgia, serif",
    fontMono: "\"Cutive Mono\", ui-monospace, monospace",
    baseSize: 17,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.16em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "8px",
    radiusControl: "3px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(34,26,16,0.12)",
    shadowMd: "0 8px 20px -10px rgba(34,26,16,0.28)",
    shadowLg: "0 22px 44px -20px rgba(34,26,16,0.34)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "220ms",
    durationBase: "420ms",
    durationSlow: "720ms",
    easing: "cubic-bezier(0.45, 0, 0.25, 1)",
    easingEnter: "cubic-bezier(0.22, 0.8, 0.3, 1)",
    pressScale: 0.99,
  },
});

export default sundial;
