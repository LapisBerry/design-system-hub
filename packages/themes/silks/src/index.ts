import { defineTheme } from "@dsh/core";

/** Silks. Racecourses: jockey silks, caps, saddlecloths, rails (light only). */
export const silks = defineTheme({
  meta: {
    id: "silks",
    name: "Silks",
    tagline: "And they're off.",
    description:
      "A racecourse system: raised cards carry a band of jockey silks in quarters, hoops and chevrons, avatars are jockey caps with a peak, badges are numbered saddlecloths, dividers are the white running rail with posts, headings are set in a tall racing-form face and progress runs down a furlong-marked track. Owner's teal and racing pink on paddock cream. Built for racing and equestrian events, sports betting info, derby-day parties and fashion.",
    keywords: ["equestrian", "dashing", "sporty", "festive"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Jockey+One&family=Source+Sans+3:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f6f3ee",
    surface: "#ffffff",
    surfaceAlt: "#ebe6dd",
    text: "#1a1f1d",
    textMuted: "#4a504c",
    border: "#d6cfc2",
    borderStrong: "#1a1f1d",
    primary: "#00695c",
    onPrimary: "#ffffff",
    accent: "#e91e63",
    onAccent: "#ffffff",
    success: "#2e7d32",
    warning: "#8a5900",
    danger: "#c62828",
    info: "#1f5f99",
    onStatus: "#ffffff",
    focus: "#e91e63",
    overlay: "rgba(26, 31, 29, 0.55)",
  },
  type: {
    fontDisplay: '"Jockey One", "Arial Narrow", sans-serif',
    fontBody: '"Source Sans 3", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(26,31,29,0.12)",
    shadowMd: "0 10px 22px -12px rgba(26,31,29,0.3)",
    shadowLg: "0 26px 50px -20px rgba(26,31,29,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "100ms",
    durationBase: "200ms",
    durationSlow: "340ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default silks;
