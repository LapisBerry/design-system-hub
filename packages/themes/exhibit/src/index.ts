import { defineTheme } from "@dsh/core";

/** Exhibit. Museum galleries: matted frames, wall labels, velvet ropes (light only). */
export const exhibit = defineTheme({
  meta: {
    id: "exhibit",
    name: "Exhibit",
    tagline: "Please do not touch.",
    description:
      "A museum-gallery system: raised cards are framed works floating in a wide white mat, filled cards are wall labels with a small-caps title and a thin rule, avatars are framed portrait miniatures, dividers are a velvet rope slung between brass stanchions, headings are a slender display serif with generous space and progress is a hairline with a visitor's dot. Gallery burgundy and charcoal on white wall. Built for museums and galleries, auction houses, portfolios and editorial collections.",
    keywords: ["curated", "minimal", "refined", "cultural"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f4f4f1",
    surface: "#ffffff",
    surfaceAlt: "#e9e9e4",
    text: "#1a1a1f",
    textMuted: "#4d4d55",
    border: "#d6d6cf",
    borderStrong: "#1a1a1f",
    primary: "#7a2048",
    onPrimary: "#ffffff",
    accent: "#2b2d42",
    onAccent: "#ffffff",
    success: "#2e6b45",
    warning: "#8a5900",
    danger: "#a3263b",
    info: "#2f4f8a",
    onStatus: "#ffffff",
    focus: "#7a2048",
    overlay: "rgba(26, 26, 31, 0.6)",
  },
  type: {
    fontDisplay: '"Instrument Serif", Georgia, serif',
    fontBody: '"Inter Tight", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.33,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "-0.01em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "0px",
    radiusLg: "0px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(26,26,31,0.1)",
    shadowMd: "0 14px 30px -16px rgba(26,26,31,0.35)",
    shadowLg: "0 30px 60px -24px rgba(26,26,31,0.4)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "200ms",
    durationBase: "360ms",
    durationSlow: "600ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    pressScale: 0.99,
  },
});

export default exhibit;
