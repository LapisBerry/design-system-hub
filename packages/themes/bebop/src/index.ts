import { defineTheme } from "@dsh/core";

/** Bebop. Jazz record sleeves: bold colour blocks, tall condensed type, offset shapes (light only). */
export const bebop = defineTheme({
  meta: {
    id: "bebop",
    name: "Bebop",
    tagline: "Take it from the bridge.",
    description:
      "A jazz-sleeve system: headings are tall, tightly condensed capitals set big and stacked, raised cards are album sleeves with an oversized colour block knocked off-square behind them, filled cards are a duotone photo halftone, avatars are tinted circles cropped off-centre, buttons are flat blocks with a hard edge, badges are catalogue numbers, dividers are a thick and thin rule in a spot colour, progress is a sliding bar of three blocks and headings swing to a slight angle on hover. Spot blue, mustard and tomato on sleeve white. Built for music and venues, editorial and culture, cocktail bars and creative portfolios.",
    keywords: ["cool", "graphic", "confident", "rhythmic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Tulpen+One&family=Work+Sans:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f3f0e8",
    surface: "#ffffff",
    surfaceAlt: "#e8e2d4",
    text: "#111111",
    textMuted: "#474440",
    border: "#d6d0c2",
    borderStrong: "#111111",
    primary: "#1d48a8",
    onPrimary: "#ffffff",
    accent: "#b8401e",
    onAccent: "#ffffff",
    success: "#2f6e3a",
    warning: "#8a5a00",
    danger: "#b8301e",
    info: "#1d48a8",
    onStatus: "#ffffff",
    focus: "#b8401e",
    overlay: "rgba(17, 17, 17, 0.5)",
  },
  type: {
    fontDisplay: '"Tulpen One", system-ui, sans-serif',
    fontBody: '"Work Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.45,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.18em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "0px",
    radiusLg: "0px",
    radiusControl: "0px",
    borderWidth: "2px",
    borderWidthStrong: "4px",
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

export default bebop;
