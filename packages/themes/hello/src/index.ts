import { defineTheme } from "@dsh/core";

/** Hello. Name-tag stickers: HELLO bands, sticker dots, felt-tip (light only). */
export const hello = defineTheme({
  meta: {
    id: "hello",
    name: "Hello",
    tagline: "Hello, my name is…",
    description:
      "A name-tag-sticker system: raised cards are adhesive name badges with a coloured HELLO band across the top and a white writing area below, avatars are round sticker dots with hand-written initials, headings are a quick felt-tip handwriting, badges are peel-off labels with a curled corner, dividers are a sticker sheet's die-cut line and progress fills like marker on a label. Badge blue and hello red on pure white. Built for events and meetups, onboarding, community and team directories.",
    keywords: ["friendly", "social", "casual", "handwritten"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Nanum+Pen+Script&family=Inter:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#ffffff",
    surface: "#ffffff",
    surfaceAlt: "#f2f4f8",
    text: "#14161c",
    textMuted: "#474b57",
    border: "#d6d9e0",
    borderStrong: "#14161c",
    primary: "#1f4cc8",
    onPrimary: "#ffffff",
    accent: "#e8413b",
    onAccent: "#ffffff",
    success: "#2e7d32",
    warning: "#8a5900",
    danger: "#c62828",
    info: "#1f4cc8",
    onStatus: "#ffffff",
    focus: "#e8413b",
    overlay: "rgba(20, 22, 28, 0.5)",
  },
  type: {
    fontDisplay: '"Nanum Pen Script", "Comic Sans MS", cursive',
    fontBody: '"Inter", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.38,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "12px",
    radiusLg: "16px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(20,22,28,0.12)",
    shadowMd: "0 8px 18px -8px rgba(20,22,28,0.22)",
    shadowLg: "0 22px 44px -18px rgba(20,22,28,0.3)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "110ms",
    durationBase: "200ms",
    durationSlow: "340ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.4, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default hello;
