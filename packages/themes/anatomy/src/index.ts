import { defineTheme } from "@dsh/core";

/** Anatomy. Engraved textbook plates: hatching, callouts, leader lines (light only). */
export const anatomy = defineTheme({
  meta: {
    id: "anatomy",
    name: "Anatomy",
    tagline: "Fig. 1: a system, labelled.",
    description:
      "An engraved-textbook system: filled cards and avatars are cross-hatched like copper-plate engravings, badges are numbered callout circles, tooltips hang from a leader line ending in a dot, dividers are a leader line with a pin, progress is a ruled scale and focus is marked in arterial red. Arterial red and venous green on cream plate paper with a fine engraved serif. Built for medical education, natural history, reference sites and scientific publishing.",
    keywords: ["engraved", "scholarly", "precise", "labelled"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Linden+Hill:ital@0;1&family=Domine:wght@400;600;700&family=Courier+Prime&display=swap",
  },
  color: {
    bg: "#f5efe2",
    surface: "#fcf9f1",
    surfaceAlt: "#ece3d0",
    text: "#241a14",
    textMuted: "#5c4f44",
    border: "#d7c9b0",
    borderStrong: "#241a14",
    primary: "#6e1423",
    onPrimary: "#ffffff",
    accent: "#2e6b5a",
    onAccent: "#ffffff",
    success: "#3f6a3a",
    warning: "#8a5a00",
    danger: "#a01c28",
    info: "#2e4f8a",
    onStatus: "#ffffff",
    focus: "#a01c28",
    overlay: "rgba(36, 26, 20, 0.5)",
  },
  type: {
    fontDisplay: '"Linden Hill", Georgia, serif',
    fontBody: '"Domine", Georgia, serif',
    fontMono: '"Courier Prime", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "2px",
    radiusLg: "3px",
    radiusControl: "2px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 0 rgba(36,26,20,0.15)",
    shadowMd: "0 2px 0 rgba(36,26,20,0.08), 0 10px 20px -12px rgba(36,26,20,0.3)",
    shadowLg: "0 24px 44px -18px rgba(36,26,20,0.4)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 30, controlMd: 38, controlLg: 46 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "380ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.8, 0.3, 1)",
    pressScale: 0.98,
  },
});

export default anatomy;
