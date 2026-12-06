import { defineTheme } from "@dsh/core";

/** Candyfloss. Fairground candyfloss: spun sugar clouds, paper cones, pastel puffs (light only). */
export const candyfloss = defineTheme({
  meta: {
    id: "candyfloss",
    name: "Candyfloss",
    tagline: "Light as air, gone in a second.",
    description:
      "A candyfloss system: the page drifts with soft spun-sugar puffs, raised cards are fluffy clouds of floss with a blurred edge, filled cards are a pink-to-blue swirl on a striped paper cone, avatars are puffs on a stick, buttons are pillowy and pastel, badges are fair tickets and dividers are a wisp of floss. Floss pink, sky blue, lilac and white. Light only. Built for sweet shops, fairs and festivals, kids' brands and soft lifestyle apps.",
    keywords: ["soft", "dreamy", "sweet", "pastel"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Cherry+Bomb+One&family=Quicksand:wght@500;700&family=Fira+Mono&display=swap",
  },
  color: {
    bg: "#fbf0fa",
    surface: "#fffbff",
    surfaceAlt: "#f3eef3",
    text: "#341a3a",
    textMuted: "#5e4664",
    border: "#dfd7df",
    borderStrong: "#a496a6",
    primary: "#a02a8a",
    onPrimary: "#ffffff",
    accent: "#7ab8f0",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#7ab8f0",
    overlay: "rgba(52, 26, 58, 0.5)",
  },
  type: {
    fontDisplay: "\"Cherry Bomb One\", system-ui, sans-serif",
    fontBody: "\"Quicksand\", system-ui, sans-serif",
    fontMono: "\"Fira Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.04em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "12px",
    radiusMd: "20px",
    radiusLg: "30px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(52,26,58,0.12)",
    shadowMd: "0 8px 20px -10px rgba(52,26,58,0.28)",
    shadowLg: "0 22px 44px -20px rgba(52,26,58,0.34)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "380ms",
    easing: "cubic-bezier(0.5, 1.4, 0.5, 1)",
    easingEnter: "cubic-bezier(0.3, 1.5, 0.5, 1)",
    pressScale: 0.95,
  },
});

export default candyfloss;
