import { defineTheme } from "@dsh/core";

/** Copier. Photocopied zines: toner speckle, staples, fluoro pink (light only). */
export const copier = defineTheme({
  meta: {
    id: "copier",
    name: "Copier",
    tagline: "Run off fifty copies and staple them.",
    description:
      "A photocopied-zine system: surfaces carry toner speckle and the grey streaks of a tired drum, cards are pages held on with a staple, big headings are cut-and-paste blocks of black with a fluorescent pink highlight, buttons are bold black boxes that jolt when pressed, dividers are a smear of toner and avatars are high-contrast halftone stamps. Black toner and fluoro pink on copy paper. Built for zines and punk scenes, indie labels, DIY events and activist groups.",
    keywords: ["xerox", "diy", "gritty", "underground"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Rubik+Distressed&family=Courier+Prime:wght@400;700&display=swap",
  },
  color: {
    bg: "#f4f4f2",
    surface: "#ffffff",
    surfaceAlt: "#e6e6e3",
    text: "#141414",
    textMuted: "#474744",
    border: "#c9c9c4",
    borderStrong: "#141414",
    primary: "#141414",
    onPrimary: "#ffffff",
    accent: "#ff4f9a",
    onAccent: "#141414",
    success: "#1e6b35",
    warning: "#7a5a00",
    danger: "#c4102e",
    info: "#1d3d8f",
    onStatus: "#ffffff",
    focus: "#ff4f9a",
    overlay: "rgba(10, 10, 10, 0.6)",
  },
  type: {
    fontDisplay: '"Rubik Distressed", "Impact", sans-serif',
    fontBody: '"Courier Prime", "Courier New", monospace',
    fontMono: '"Courier Prime", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "0px",
    radiusLg: "0px",
    radiusControl: "0px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "1px 1px 0 rgba(0,0,0,0.3)",
    shadowMd: "3px 3px 0 #141414",
    shadowLg: "6px 6px 0 #141414",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "60ms",
    durationBase: "120ms",
    durationSlow: "220ms",
    easing: "steps(2, end)",
    easingEnter: "steps(3, end)",
    pressScale: 1,
  },
});

export default copier;
