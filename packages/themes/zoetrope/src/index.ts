import { defineTheme } from "@dsh/core";

/** Zoetrope. Victorian zoetrope: slotted drum, frame strips, pre-cinema motion (dark only). */
export const zoetrope = defineTheme({
  meta: {
    id: "zoetrope",
    name: "Zoetrope",
    tagline: "Spin it and watch them run.",
    description:
      "A zoetrope system: raised cards are the inside of a spinning drum with a row of vertical viewing slots along the top edge, filled cards are paper animation strips with repeated frame boxes, avatars are round drum tops seen from above with radiating slots, buttons are lacquered with a small slot at each end, badges are frame numbers, dividers are a slotted band, the spinner is a turning drum, progress steps through frames and headings are a decorative Victorian display face. Lacquer black, drum red and paper cream with brass. Dark only. Built for animation and film, museums and education, motion-design portfolios and storytelling sites.",
    keywords: ["victorian", "kinetic", "theatrical", "curious"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Federant&family=Cabin:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#120e0d",
    surface: "#1d1715",
    surfaceAlt: "#28201d",
    text: "#f3ebe0",
    textMuted: "#c4b8a8",
    border: "#3a2f2a",
    borderStrong: "#7a6c62",
    primary: "#e04a3a",
    onPrimary: "#120e0d",
    accent: "#d8b060",
    onAccent: "#120e0d",
    success: "#9fd2a0",
    warning: "#f0c868",
    danger: "#ff8a7c",
    info: "#96bce6",
    onStatus: "#120e0d",
    focus: "#d8b060",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Federant", system-ui, sans-serif',
    fontBody: '"Cabin", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.03em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "8px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.5)",
    shadowMd: "0 10px 22px -12px rgba(0,0,0,0.8)",
    shadowLg: "0 24px 48px -22px rgba(0,0,0,0.9)",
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

export default zoetrope;
