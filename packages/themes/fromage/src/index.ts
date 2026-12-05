import { defineTheme } from "@dsh/core";

/** Fromage. Cheese shop: rind and paste, wax-paper wraps, chalk price tags (light only). */
export const fromage = defineTheme({
  meta: {
    id: "fromage",
    name: "Fromage",
    tagline: "Aged to perfection, sliced to order.",
    description:
      "A fromagerie system: raised cards are wedges of cheese with a darker rind band along the top and a few holes scooped from the paste, filled cards are wax-paper wraps with a soft crinkle, avatars are wheels with a wax seal on the face, buttons are wheel-red wax with a soft sheen, badges are little slate price tags on a pick, dividers are a cheese-wire cut, progress ages from fresh to mature and headings are a rounded, generous display face. Paste cream, rind ochre and wax red. Built for food shops and delis, wine bars, farm brands and recipe sites.",
    keywords: ["appetising", "warm", "artisanal", "playful"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Galindo&family=Mukta:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fbf3df",
    surface: "#fffaee",
    surfaceAlt: "#f4e7c6",
    text: "#2c2212",
    textMuted: "#5c4c32",
    border: "#e8d6a8",
    borderStrong: "#9a8458",
    primary: "#8a6410",
    onPrimary: "#ffffff",
    accent: "#b3261e",
    onAccent: "#ffffff",
    success: "#4a6e30",
    warning: "#8a5a00",
    danger: "#a3261e",
    info: "#3a5f84",
    onStatus: "#ffffff",
    focus: "#b3261e",
    overlay: "rgba(44, 34, 18, 0.5)",
  },
  type: {
    fontDisplay: '"Galindo", system-ui, sans-serif',
    fontBody: '"Mukta", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "10px",
    radiusLg: "16px",
    radiusControl: "10px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(44,34,18,0.12)",
    shadowMd: "0 10px 22px -12px rgba(44,34,18,0.28)",
    shadowLg: "0 24px 48px -22px rgba(44,34,18,0.32)",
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

export default fromage;
