import { defineTheme } from "@dsh/core";

/** Otomi. Otomi embroidery: single-colour satin-stitch birds and blooms (light only). */
export const otomi = defineTheme({
  meta: {
    id: "otomi",
    name: "Otomi",
    tagline: "Every creature in one colour.",
    description:
      "An otomi-embroidery system: each surface is a white cotton ground stitched in one bold colour at a time, raised cards carry a satin-stitch border of leaves, filled cards are a field of stitched flowers in a single thread, avatars are round satin-stitch blossoms in rotating colours, dividers are a stitched vine, buttons have the sheen of satin floss and headings are a chunky, friendly slab. Magenta, cobalt, emerald and tangerine on white cloth. Built for craft and homewares, family brands, children's products and colourful retail.",
    keywords: ["vivid", "folk", "handmade", "cheerful"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Ribeye&family=Asap:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fbfaf7",
    surface: "#ffffff",
    surfaceAlt: "#f2efe8",
    text: "#1e1b26",
    textMuted: "#4f4b5c",
    border: "#e6e2d8",
    borderStrong: "#b0136d",
    primary: "#b0136d",
    onPrimary: "#ffffff",
    accent: "#1f54c2",
    onAccent: "#ffffff",
    success: "#127a52",
    warning: "#8a5a00",
    danger: "#c22a2a",
    info: "#1f54c2",
    onStatus: "#ffffff",
    focus: "#1f54c2",
    overlay: "rgba(30, 27, 38, 0.5)",
  },
  type: {
    fontDisplay: '"Ribeye", system-ui, sans-serif',
    fontBody: '"Asap", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "8px",
    radiusLg: "14px",
    radiusControl: "10px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(30,27,38,0.12)",
    shadowMd: "0 10px 22px -12px rgba(30,27,38,0.28)",
    shadowLg: "0 24px 48px -22px rgba(30,27,38,0.32)",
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

export default otomi;
