import { defineTheme } from "@dsh/core";

/** Scoop. Ice-cream parlour: waffle cones, melting drips, rainbow sprinkles (light only). */
export const scoop = defineTheme({
  meta: {
    id: "scoop",
    name: "Scoop",
    tagline: "Two scoops, extra sprinkles.",
    description:
      "An ice-cream parlour system: raised cards have a scoop of ice cream melting down over the top edge in soft drips, filled cards are a waffle-cone grid, avatars are scoops in flavour colours with a glossy highlight, buttons are rounded like a scoop with a sprinkle-dotted top, badges are flavour labels, dividers are a scatter of rainbow sprinkles, progress is a cone filling scoop by scoop and headings are a fat, melting-round display face. Strawberry, pistachio and mint on vanilla cream. Built for ice-cream and dessert shops, kids' brands, summer campaigns and sweet treats.",
    keywords: ["sweet", "playful", "summery", "fun"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Modak&family=Quicksand:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fff8ef",
    surface: "#ffffff",
    surfaceAlt: "#fdecd8",
    text: "#33231c",
    textMuted: "#644c40",
    border: "#f5dcc2",
    borderStrong: "#b8326a",
    primary: "#b8326a",
    onPrimary: "#ffffff",
    accent: "#2f7a5a",
    onAccent: "#ffffff",
    success: "#2f7a5a",
    warning: "#8a5a00",
    danger: "#c0302f",
    info: "#3466a8",
    onStatus: "#ffffff",
    focus: "#2f7a5a",
    overlay: "rgba(51, 35, 28, 0.5)",
  },
  type: {
    fontDisplay: '"Modak", system-ui, sans-serif',
    fontBody: '"Quicksand", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "12px",
    radiusMd: "22px",
    radiusLg: "34px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(51,35,28,0.12)",
    shadowMd: "0 10px 22px -12px rgba(51,35,28,0.28)",
    shadowLg: "0 24px 48px -22px rgba(51,35,28,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "120ms",
    durationBase: "240ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    easingEnter: "cubic-bezier(0.34, 1.7, 0.5, 1)",
    pressScale: 0.92,
  },
});

export default scoop;
