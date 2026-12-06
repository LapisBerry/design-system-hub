import { defineTheme } from "@dsh/core";

/** Dew. Morning dew: water beads on leaves, spider-silk threads, cool dawn light (light only). */
export const dew = defineTheme({
  meta: {
    id: "dew",
    name: "Dew",
    tagline: "Fresh before the sun is up.",
    description:
      "A morning-dew system: the page is cool dawn mist, raised cards are leaf-green panes beaded with clear water droplets along one edge, filled cards are a dew-strung spider-silk web catching the light, avatars are single glassy droplets, buttons are fresh leaf green with a wet gloss, badges are tiny bead labels and dividers are a silk thread hung with drops. Leaf green, dawn blue, mist white and silver. Light only. Built for skincare and wellness, gardening, sustainability brands and calm productivity apps.",
    keywords: ["fresh", "clean", "calm", "natural"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Manjari:wght@700&family=Plus+Jakarta+Sans:wght@400;600&family=Fira+Mono&display=swap",
  },
  color: {
    bg: "#eef4f2",
    surface: "#fbfdfc",
    surfaceAlt: "#edf0ef",
    text: "#12201c",
    textMuted: "#46544e",
    border: "#d6dad8",
    borderStrong: "#929a97",
    primary: "#1f6a46",
    onPrimary: "#ffffff",
    accent: "#5aa8d0",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#5aa8d0",
    overlay: "rgba(18, 32, 28, 0.5)",
  },
  type: {
    fontDisplay: "\"Manjari\", system-ui, sans-serif",
    fontBody: "\"Plus Jakarta Sans\", system-ui, sans-serif",
    fontMono: "\"Fira Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.65,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "-0.01em",
    trackingLabel: "0.08em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "14px",
    radiusLg: "24px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(18,32,28,0.12)",
    shadowMd: "0 8px 20px -10px rgba(18,32,28,0.28)",
    shadowLg: "0 22px 44px -20px rgba(18,32,28,0.34)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "160ms",
    durationBase: "280ms",
    durationSlow: "480ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    pressScale: 0.98,
  },
});

export default dew;
