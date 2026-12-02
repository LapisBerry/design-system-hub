import { defineTheme } from "@dsh/core";

/** Punch. Punched cards: manila stock, clipped corners, rectangular holes (light only). */
export const punch = defineTheme({
  meta: {
    id: "punch",
    name: "Punch",
    tagline: "Do not fold, spindle or mutilate.",
    description:
      "A punched-card system: cards are manila stock with a clipped top-left corner and faint printed column digits, progress punches a row of rectangular holes, checkboxes are punched when checked, dividers are a strip of column numbers and buttons are stamped key caps. Manila, ink black, a blue printed stripe and a red correction mark, in a technical monospace. Light only. Built for data tools, computing history, schedulers and batch-job consoles.",
    keywords: ["computing", "vintage", "manila", "precise"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Martian+Mono:wght@400;500;600;700&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400;500&display=swap",
  },
  color: {
    bg: "#e8e1cf",
    surface: "#f5efdc",
    surfaceAlt: "#e6dcc2",
    text: "#1d1a14",
    textMuted: "#574e3e",
    border: "#c9bc9c",
    borderStrong: "#1d1a14",
    primary: "#2e4a63",
    onPrimary: "#ffffff",
    accent: "#b5452b",
    onAccent: "#ffffff",
    success: "#3f6a33",
    warning: "#8a5800",
    danger: "#a3301f",
    info: "#2e4a63",
    onStatus: "#ffffff",
    focus: "#b5452b",
    overlay: "rgba(29, 26, 20, 0.5)",
  },
  type: {
    fontDisplay: '"Martian Mono", ui-monospace, monospace',
    fontBody: '"IBM Plex Sans", system-ui, sans-serif',
    fontMono: '"IBM Plex Mono", ui-monospace, monospace',
    baseSize: 15,
    scaleRatio: 1.2,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 600,
    trackingDisplay: "-0.02em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "2px",
    radiusLg: "2px",
    radiusControl: "2px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(87, 78, 62, 0.10)",
    shadowMd: "0 10px 24px -12px rgba(87, 78, 62, 0.22)",
    shadowLg: "0 26px 50px -20px rgba(87, 78, 62, 0.30)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 30, controlMd: 38, controlLg: 48 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "300ms",
    easing: "steps(6, end)",
    easingEnter: "cubic-bezier(0.4, 0, 0.2, 1)",
    pressScale: 0.98,
  },
});

export default punch;
