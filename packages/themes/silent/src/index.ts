import { defineTheme } from "@dsh/core";

/** Silent. Silent film: ornate intertitles, film grain, iris transitions (dark only). */
export const silent = defineTheme({
  meta: {
    id: "silent",
    name: "Silent",
    tagline: "Meanwhile, at the picture house...",
    description:
      "A silent-film system: raised cards are intertitle cards with an ornate double frame and corner flourishes, a faint film grain flickers over the page, dialogs open with an iris-in, avatars sit in a vignette and dividers are a fine flourish rule. Silver white and sepia gold on black, with a geometric Art Deco display face over an old-style serif. Dark only. Built for film archives and festivals, storytelling apps, speakeasies and period games.",
    keywords: ["film", "vintage", "monochrome", "ornate"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Poiret+One&family=Libre+Bodoni:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Courier+Prime:wght@400;700&display=swap",
  },
  color: {
    bg: "#0b0a09",
    surface: "#14120f",
    surfaceAlt: "#1e1b17",
    text: "#f1ece2",
    textMuted: "#bdb5a6",
    border: "#3a352d",
    borderStrong: "#f1ece2",
    primary: "#f1ece2",
    onPrimary: "#0b0a09",
    accent: "#c9a86a",
    onAccent: "#0b0a09",
    success: "#9fcf96",
    warning: "#e9c46a",
    danger: "#ff8c7a",
    info: "#9ec0e6",
    onStatus: "#0b0a09",
    focus: "#c9a86a",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: '"Poiret One", "Josefin Sans", sans-serif',
    fontBody: '"Libre Bodoni", Georgia, serif',
    fontMono: '"Courier Prime", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.25,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.06em",
    trackingLabel: "0.16em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "2px",
    radiusLg: "4px",
    radiusControl: "0px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0, 0, 0, 0.5)",
    shadowMd: "0 10px 24px -12px rgba(0, 0, 0, 0.8)",
    shadowLg: "0 26px 50px -20px rgba(0, 0, 0, 0.9)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 50 },
  motion: {
    durationFast: "140ms",
    durationBase: "320ms",
    durationSlow: "640ms",
    easing: "cubic-bezier(0.45, 0, 0.55, 1)",
    easingEnter: "cubic-bezier(0.2, 0.7, 0.2, 1)",
    pressScale: 0.99,
  },
});

export default silent;
