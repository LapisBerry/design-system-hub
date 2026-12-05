import { defineTheme } from "@dsh/core";

/** Coupon. Clip-out coupons: dashed cut lines, scissors, big red savings (light only). */
export const coupon = defineTheme({
  meta: {
    id: "coupon",
    name: "Coupon",
    tagline: "Clip along the dotted line.",
    description:
      "A newspaper-coupon system: raised cards are clip-out coupons with a thick dashed cut line all round and a tiny pair of scissors on the top edge, filled cards are a halftone newsprint tint, avatars are round price stickers with a starburst edge, buttons are chunky and red with a dashed inner line, badges are starbursts reading like a deal, dividers are a dashed cut line, progress counts down to the expiry date and headings are a fat, rounded slab. Bargain red, flyer blue and sunshine yellow on newsprint. Built for retail and promotions, loyalty and rewards apps, local businesses and grocery deals.",
    keywords: ["loud", "thrifty", "friendly", "promotional"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Rammetto+One&family=Libre+Franklin:wght@400;600;800&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fff4d6",
    surface: "#fffdf6",
    surfaceAlt: "#f6e8c0",
    text: "#1e1a14",
    textMuted: "#514a3c",
    border: "#e2d8bc",
    borderStrong: "#8a7f66",
    primary: "#c41e24",
    onPrimary: "#ffffff",
    accent: "#1d4f9c",
    onAccent: "#ffffff",
    success: "#2c6e34",
    warning: "#8a5a00",
    danger: "#a81d22",
    info: "#1d4f9c",
    onStatus: "#ffffff",
    focus: "#1d4f9c",
    overlay: "rgba(30, 26, 20, 0.5)",
  },
  type: {
    fontDisplay: '"Rammetto One", system-ui, sans-serif',
    fontBody: '"Libre Franklin", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 800,
    weightDisplay: 400,
    trackingDisplay: "0",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "6px",
    radiusLg: "8px",
    radiusControl: "6px",
    borderWidth: "2px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "none",
    shadowMd: "none",
    shadowLg: "none",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "cubic-bezier(0.3, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.3, 1)",
    pressScale: 0.96,
  },
});

export default coupon;
