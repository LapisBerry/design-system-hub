import { defineTheme } from "@dsh/core";

/** Typebar. Manual typewriters: round glass keys, two-tone ribbon, carriage return (light only). */
export const typebar = defineTheme({
  meta: {
    id: "typebar",
    name: "Typebar",
    tagline: "Ding. New line.",
    description:
      "A manual-typewriter system: buttons are round glass-topped keys in chrome rings that press deep with a clack, raised cards are paper rolled into the platen with a guide scale along the top, filled cards are the onion-skin carbon sheet, badges are two-tone black-and-red ribbon strikes, avatars are typebar slugs, dividers are a margin bell scale, progress is the carriage sliding along with a tab stop and headings are a typed, slightly uneven slab face. Ribbon black and red on bond paper with a mint-green machine body. Built for writers and journals, newsletters, editorial tools and literary events.",
    keywords: ["literary", "mechanical", "deliberate", "vintage"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Cutive&family=Libre+Baskerville:wght@400;700&family=Courier+Prime&display=swap",
  },
  color: {
    bg: "#e5ebe4",
    surface: "#fbfaf6",
    surfaceAlt: "#dfe5dc",
    text: "#1b1d1b",
    textMuted: "#4d514c",
    border: "#cdd3c9",
    borderStrong: "#2f4a3c",
    primary: "#1b1d1b",
    onPrimary: "#fbfaf6",
    accent: "#2a6f62",
    onAccent: "#ffffff",
    success: "#2f6e3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2f5b85",
    onStatus: "#ffffff",
    focus: "#2a6f62",
    overlay: "rgba(27, 29, 27, 0.5)",
  },
  type: {
    fontDisplay: '"Cutive", Georgia, serif',
    fontBody: '"Libre Baskerville", Georgia, serif',
    fontMono: '"Courier Prime", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.22,
    lineHeight: 1.7,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "3px",
    radiusLg: "4px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(27,29,27,0.12)",
    shadowMd: "0 10px 22px -12px rgba(27,29,27,0.28)",
    shadowLg: "0 24px 48px -22px rgba(27,29,27,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "100ms",
    durationBase: "200ms",
    durationSlow: "340ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.1, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default typebar;
