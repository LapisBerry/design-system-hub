import { defineTheme } from "@dsh/core";

/** Waffle. Breakfast waffle: golden grid pockets, butter pats, maple drizzle (light only). */
export const waffle = defineTheme({
  meta: {
    id: "waffle",
    name: "Waffle",
    tagline: "Syrup in every square.",
    description:
      "A breakfast-waffle system: filled cards are a golden waffle grid of deep square pockets, raised cards have a waffle-grid band along the top with a pat of butter melting in one corner, avatars are round waffles with a crisscross grid, buttons are glossy maple syrup with a drip from the bottom edge, badges are butter pats, dividers are a syrup drizzle, progress is the plate filling with a stack and headings are a fat, toasty retro display face. Golden batter, maple amber and butter yellow on diner white. Built for breakfast spots and caf\u00e9s, food delivery and recipes, playful brands and kids' apps.",
    keywords: ["toasty", "playful", "appetising", "warm"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Rum+Raisin&family=Varela+Round:wght@400&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fdf7ec",
    surface: "#fffcf6",
    surfaceAlt: "#f7ead0",
    text: "#2c1e0e",
    textMuted: "#5e4a2e",
    border: "#ecdcb8",
    borderStrong: "#a68858",
    primary: "#8a4a10",
    onPrimary: "#ffffff",
    accent: "#c48a12",
    onAccent: "#2c1e0e",
    success: "#3f6e30",
    warning: "#8a5a00",
    danger: "#a8301e",
    info: "#33598a",
    onStatus: "#ffffff",
    focus: "#8a4a10",
    overlay: "rgba(44, 30, 14, 0.5)",
  },
  type: {
    fontDisplay: '"Rum Raisin", system-ui, sans-serif',
    fontBody: '"Varela Round", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 400,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "10px",
    radiusLg: "16px",
    radiusControl: "10px",
    borderWidth: "1.5px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(44,30,14,0.12)",
    shadowMd: "0 10px 22px -12px rgba(44,30,14,0.28)",
    shadowLg: "0 24px 48px -22px rgba(44,30,14,0.32)",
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

export default waffle;
