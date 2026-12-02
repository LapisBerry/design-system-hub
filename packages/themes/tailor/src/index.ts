import { defineTheme } from "@dsh/core";

/** Tailor. Sewing pattern: tissue paper, cut lines, notches, tape-measure progress (light only). */
export const tailor = defineTheme({
  meta: {
    id: "tailor",
    name: "Tailor",
    tagline: "Cut on the fold.",
    description:
      "A sewing-pattern system: the page is thin pattern tissue, raised cards have dashed cut lines with notch marks and a grainline arrow, dividers start with a pair of scissors, progress is a yellow tape measure with inch ticks, avatars are pin heads and checkboxes are stitched. Navy thread and chalk red on tissue tan, with an old-style book serif. Light only. Built for sewing and fashion, craft courses, made-to-measure shops and pattern libraries.",
    keywords: ["sewing", "craft", "paper", "precise"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Sorts+Mill+Goudy:ital@0;1&family=Work+Sans:ital,wght@0,400;0,500;0,600;1,400&family=Courier+Prime:wght@400;700&display=swap",
  },
  color: {
    bg: "#efe6d3",
    surface: "#f8f2e4",
    surfaceAlt: "#e6dbc4",
    text: "#1e1a16",
    textMuted: "#564d42",
    border: "#cbbd9f",
    borderStrong: "#1e1a16",
    primary: "#283b6b",
    onPrimary: "#ffffff",
    accent: "#c03a2b",
    onAccent: "#ffffff",
    success: "#3e6a35",
    warning: "#8a5a00",
    danger: "#a8302a",
    info: "#283b6b",
    onStatus: "#ffffff",
    focus: "#c03a2b",
    overlay: "rgba(30, 26, 22, 0.5)",
  },
  type: {
    fontDisplay: '"Sorts Mill Goudy", Georgia, serif',
    fontBody: '"Work Sans", system-ui, sans-serif',
    fontMono: '"Courier Prime", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0",
    trackingLabel: "0.06em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "3px",
    radiusLg: "4px",
    radiusControl: "3px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(86, 77, 66, 0.08)",
    shadowMd: "0 10px 24px -12px rgba(86, 77, 66, 0.18)",
    shadowLg: "0 26px 50px -20px rgba(86, 77, 66, 0.24)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 50 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "400ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    pressScale: 0.98,
  },
});

export default tailor;
