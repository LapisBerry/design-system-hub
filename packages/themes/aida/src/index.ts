import { defineTheme } from "@dsh/core";

/** Aida. Cross-stitch: aida cloth grid, X stitches, embroidery hoop, DMC floss (light only). */
export const aida = defineTheme({
  meta: {
    id: "aida",
    name: "Aida",
    tagline: "One cross at a time.",
    description:
      "A cross-stitch system: the page is aida cloth with its fine woven grid of holes, raised cards are stretched in a round-cornered hoop frame with a wooden rim, filled cards are a block of tiny X stitches in a single floss colour, avatars are little stitched hearts on a hoop, buttons are a solid block of stitches with a backstitch outline, badges are floss skein bands, dividers are a running stitch, progress fills square by square like a pattern chart and headings are a pixel-grid face that looks stitched. Floss red, sage, kingfisher teal and linen. Built for crafts and hobby shops, pattern stores, cosy lifestyle brands and pixel-art communities.",
    keywords: ["cosy", "handmade", "pixel", "patient"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Handjet:wght@400;600;800&family=Nunito+Sans:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f4f0e6",
    surface: "#fbf9f3",
    surfaceAlt: "#ebe5d6",
    text: "#2a2622",
    textMuted: "#57514a",
    border: "#dcd4c2",
    borderStrong: "#8e8676",
    primary: "#b0283a",
    onPrimary: "#ffffff",
    accent: "#2f6a7a",
    onAccent: "#ffffff",
    success: "#4a7044",
    warning: "#8a5a00",
    danger: "#a8283a",
    info: "#3d6290",
    onStatus: "#ffffff",
    focus: "#2f6a7a",
    overlay: "rgba(42, 38, 34, 0.5)",
  },
  type: {
    fontDisplay: '"Handjet", system-ui, sans-serif',
    fontBody: '"Nunito Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 800,
    trackingDisplay: "0.02em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "18px",
    radiusControl: "4px",
    borderWidth: "1.5px",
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
    durationFast: "90ms",
    durationBase: "180ms",
    durationSlow: "320ms",
    easing: "steps(3, end)",
    easingEnter: "steps(4, end)",
    pressScale: 0.97,
  },
});

export default aida;
