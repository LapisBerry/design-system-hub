import { defineTheme } from "@dsh/core";

/** Burrow. Underground burrows: soil layers, arched chambers, roots (dark only). */
export const burrow = defineTheme({
  meta: {
    id: "burrow",
    name: "Burrow",
    tagline: "Warm, deep and well dug.",
    description:
      "An underground-burrow system: the page is a cross-section of earth with layered soil, pebbles and roots, raised cards are round-arched tunnel chambers lit by a warm glow, avatars are round doorways in the earth, dividers are a tangle of roots, headings are an old engraved display face, progress is a tunnel being dug and badges are carved wooden signs. Lantern amber and moss green on dark loam. Dark only. Built for cosy games, storytelling, kids' nature apps and slow-living brands.",
    keywords: ["cosy", "earthy", "subterranean", "storybook"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Fredericka+the+Great&family=Nunito+Sans:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#2a1f17",
    surface: "#34271d",
    surfaceAlt: "#3f3024",
    text: "#f3e8da",
    textMuted: "#c4b29c",
    border: "#54422f",
    borderStrong: "#8a7358",
    primary: "#e0a458",
    onPrimary: "#2a1f17",
    accent: "#8fbf6a",
    onAccent: "#2a1f17",
    success: "#9fd39a",
    warning: "#f2cf73",
    danger: "#ff9a80",
    info: "#9cc4e6",
    onStatus: "#2a1f17",
    focus: "#e0a458",
    overlay: "rgba(10, 6, 3, 0.78)",
  },
  type: {
    fontDisplay: '"Fredericka the Great", Georgia, serif',
    fontBody: '"Nunito Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "14px",
    radiusLg: "22px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.5)",
    shadowMd: "0 12px 26px -12px rgba(0,0,0,0.8)",
    shadowLg: "0 30px 60px -20px rgba(0,0,0,0.9)",
    shadowControl: "0 0 18px -4px rgba(224,164,88,0.45)",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "180ms",
    durationBase: "320ms",
    durationSlow: "560ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.1, 0.5, 1)",
    pressScale: 0.97,
  },
});

export default burrow;
