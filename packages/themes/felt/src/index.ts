import { defineTheme } from "@dsh/core";

/** Felt. Felt crafts: cut felt shapes, blanket stitch, embroidery floss (light only). */
export const felt = defineTheme({
  meta: {
    id: "felt",
    name: "Felt",
    tagline: "Snip, stitch, stick.",
    description:
      "A felt-craft system: the page is a fuzzy felt sheet, raised cards are layered felt shapes with a blanket stitch around the edge, filled cards are a felt appliqué scene of hills and a sun, avatars are felt circles with a cross-stitch centre, buttons are thick felt with a soft fuzz, badges are pinked-edge labels and dividers are a line of embroidery floss. Tomato red, mustard, teal and oatmeal felt. Light only. Built for craft shops, kids' activities, handmade marketplaces and cosy community apps.",
    keywords: ["crafty", "soft", "handmade", "warm"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Snippet&family=Asap:wght@400;700&family=Anonymous+Pro&display=swap",
  },
  color: {
    bg: "#ece4d6",
    surface: "#f8f3ea",
    surfaceAlt: "#ebe6de",
    text: "#26201a",
    textMuted: "#544a3e",
    border: "#d6d1c9",
    borderStrong: "#9a948c",
    primary: "#b25d26",
    onPrimary: "#ffffff",
    accent: "#2a8080",
    onAccent: "#ffffff",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#2a8080",
    overlay: "rgba(38, 32, 26, 0.5)",
  },
  type: {
    fontDisplay: "\"Snippet\", system-ui, sans-serif",
    fontBody: "\"Asap\", system-ui, sans-serif",
    fontMono: "\"Anonymous Pro\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.06em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "12px",
    radiusLg: "18px",
    radiusControl: "10px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(38,32,26,0.12)",
    shadowMd: "0 8px 20px -10px rgba(38,32,26,0.28)",
    shadowLg: "0 22px 44px -20px rgba(38,32,26,0.34)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "440ms",
    easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    easingEnter: "cubic-bezier(0.34, 1.7, 0.5, 1)",
    pressScale: 0.94,
  },
});

export default felt;
