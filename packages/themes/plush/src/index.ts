import { defineTheme } from "@dsh/core";

/** Plush. Teddy bears: soft fur, stitched seams, button eyes, ribbon bows (light only). */
export const plush = defineTheme({
  meta: {
    id: "plush",
    name: "Plush",
    tagline: "Hug-tested.",
    description:
      "A plush-toy system: the page is soft fleece, raised cards are plush panels with visible running-stitch seams inset from the edge, filled cards are fluffy fur in honey brown, avatars are teddy faces with button eyes, buttons are pillowy with a stitched border, badges are sewn-on labels and dividers are a running stitch. Honey brown, cream fleece, ribbon red and button black. Light only. Built for toy shops, baby brands, bedtime apps and cosy gift guides.",
    keywords: ["cuddly", "soft", "warm", "childlike"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Marmelad&family=Varela+Round&family=Sometype+Mono&display=swap",
  },
  color: {
    bg: "#f8f0e4",
    surface: "#fffaf2",
    surfaceAlt: "#f2ede4",
    text: "#2c1c10",
    textMuted: "#5a4a3c",
    border: "#ddd6ce",
    borderStrong: "#a0968c",
    primary: "#a8322a",
    onPrimary: "#ffffff",
    accent: "#c06c4a",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#c06c4a",
    overlay: "rgba(44, 28, 16, 0.5)",
  },
  type: {
    fontDisplay: "\"Marmelad\", system-ui, sans-serif",
    fontBody: "\"Varela Round\", system-ui, sans-serif",
    fontMono: "\"Sometype Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0",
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
    shadowSm: "0 1px 2px rgba(44,28,16,0.12)",
    shadowMd: "0 8px 20px -10px rgba(44,28,16,0.28)",
    shadowLg: "0 22px 44px -20px rgba(44,28,16,0.34)",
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

export default plush;
