import { defineTheme } from "@dsh/core";

/** Bingo. Bingo hall: dauber dots, numbered balls, called-number boards (light only). */
export const bingo = defineTheme({
  meta: {
    id: "bingo",
    name: "Bingo",
    tagline: "Eyes down, here we go.",
    description:
      "A bingo-hall system: checked boxes and radios get a translucent dauber blot, avatars and badges are numbered bingo balls, dividers are a row of colored column balls, raised cards carry a five-color header band and the spinner rolls a ball. Dauber magenta, ball blue, green, orange and yellow on warm white, in a fat friendly display face. Light only. Built for community events, games and raffles, classrooms and fundraising pages.",
    keywords: ["game", "playful", "colorful", "community"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Titan+One&family=Nunito:ital,wght@0,400;0,600;0,700;0,800;1,400&family=Space+Mono:wght@400;700&display=swap",
  },
  color: {
    bg: "#fff7e8",
    surface: "#ffffff",
    surfaceAlt: "#fdeccc",
    text: "#231a33",
    textMuted: "#5a4e66",
    border: "#ecd9b6",
    borderStrong: "#231a33",
    primary: "#c41f63",
    onPrimary: "#ffffff",
    accent: "#1e74b8",
    onAccent: "#ffffff",
    success: "#2a7d3f",
    warning: "#8f5c00",
    danger: "#c0262d",
    info: "#1e6fb0",
    onStatus: "#ffffff",
    focus: "#6a2bd6",
    overlay: "rgba(35, 26, 51, 0.5)",
  },
  type: {
    fontDisplay: '"Titan One", "Arial Rounded MT Bold", sans-serif',
    fontBody: '"Nunito", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.04em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "14px",
    radiusLg: "20px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(35, 26, 51, 0.08)",
    shadowMd: "0 10px 24px -12px rgba(35, 26, 51, 0.18)",
    shadowLg: "0 26px 50px -20px rgba(35, 26, 51, 0.24)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 52 },
  motion: {
    durationFast: "110ms",
    durationBase: "220ms",
    durationSlow: "380ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    pressScale: 0.95,
  },
});

export default bingo;
