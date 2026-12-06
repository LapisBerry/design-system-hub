import { defineTheme } from "@dsh/core";

/** Dollhouse. Victorian dollhouses: tiny wallpaper prints, gingerbread trim, miniature rooms (light only). */
export const dollhouse = defineTheme({
  meta: {
    id: "dollhouse",
    name: "Dollhouse",
    tagline: "Everything in its tiny place.",
    description:
      "A dollhouse system: the page is miniature striped wallpaper, raised cards are rooms with a cut-away roof gable and gingerbread trim, filled cards are tiny floral wallpaper behind a chair rail, avatars are framed portrait miniatures, buttons are painted shutters, badges are door plaques and dividers are a skirting board with a dado. Sugar pink, mint, butter yellow and white trim. Light only. Built for toy shops, kids' room design, hobby crafts and charming boutique brands.",
    keywords: ["charming", "miniature", "pastel", "nostalgic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Oregano&family=Lato:wght@400;700&family=Inconsolata&display=swap",
  },
  color: {
    bg: "#fbf0f2",
    surface: "#fffcfc",
    surfaceAlt: "#f2eeef",
    text: "#2c1a20",
    textMuted: "#5a464c",
    border: "#ddd8d9",
    borderStrong: "#a09699",
    primary: "#9a2a5a",
    onPrimary: "#ffffff",
    accent: "#4aa8a1",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#4aa8a1",
    overlay: "rgba(44, 26, 32, 0.5)",
  },
  type: {
    fontDisplay: "\"Oregano\", Georgia, serif",
    fontBody: "\"Lato\", system-ui, sans-serif",
    fontMono: "\"Inconsolata\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0",
    trackingLabel: "0.08em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "6px",
    radiusLg: "12px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(44,26,32,0.12)",
    shadowMd: "0 8px 20px -10px rgba(44,26,32,0.28)",
    shadowLg: "0 22px 44px -20px rgba(44,26,32,0.34)",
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

export default dollhouse;
