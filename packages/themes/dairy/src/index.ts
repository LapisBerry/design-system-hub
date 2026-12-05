import { defineTheme } from "@dsh/core";

/** Dairy. Creamery: cow spots, glass milk bottles, foil caps (light only). */
export const dairy = defineTheme({
  meta: {
    id: "dairy",
    name: "Dairy",
    tagline: "Delivered fresh at dawn.",
    description:
      "A creamery system: raised cards are glass milk bottles with a rounded shoulder and a coloured foil cap along the top, filled cards are a black-and-white cow-spot hide, avatars are foil bottle caps crimped round the edge, badges are churn-shaped dairy stamps, buttons are glossy enamel white with a cream-top band, dividers are a picket of bottles, progress is milk filling a glass with a cream line and headings are a looping dairy-truck script. Milk white, cap blue and pasture green with cow-spot black. Built for dairies and farm shops, ice-cream and breakfast brands, grocery delivery and family food.",
    keywords: ["wholesome", "fresh", "friendly", "rustic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Sail&family=Nunito+Sans:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f3f6f7",
    surface: "#ffffff",
    surfaceAlt: "#e8eef1",
    text: "#18222b",
    textMuted: "#4a5560",
    border: "#d5dee4",
    borderStrong: "#1d4f8c",
    primary: "#1d4f8c",
    onPrimary: "#ffffff",
    accent: "#2f7a3a",
    onAccent: "#ffffff",
    success: "#2f7a3a",
    warning: "#8a5a00",
    danger: "#b8302c",
    info: "#1d4f8c",
    onStatus: "#ffffff",
    focus: "#2f7a3a",
    overlay: "rgba(24, 34, 43, 0.5)",
  },
  type: {
    fontDisplay: '"Sail", cursive',
    fontBody: '"Nunito Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "16px",
    radiusLg: "28px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(24,34,43,0.12)",
    shadowMd: "0 10px 22px -12px rgba(24,34,43,0.28)",
    shadowLg: "0 24px 48px -22px rgba(24,34,43,0.32)",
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

export default dairy;
