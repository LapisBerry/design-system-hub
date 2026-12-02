import { defineTheme } from "@dsh/core";

/** Blocks. Alphabet blocks: bevelled wood, painted letters, end grain (light only). */
export const blocks = defineTheme({
  meta: {
    id: "blocks",
    name: "Blocks",
    tagline: "A is for app.",
    description:
      "A wooden alphabet-block system: raised cards are bevelled hardwood blocks with lighter edges and a carved inset panel, filled cards show the end grain of the wood, avatars are letter blocks with a painted border, buttons are chunky blocks that press down into the table, badges are painted wooden pegs, dividers are a row of little blocks and headings are a wide, round-shouldered display face. Primary red and toy blue on maple. Built for toy shops, nurseries and early learning, family products and kids' apps.",
    keywords: ["toylike", "wholesome", "chunky", "warm"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Chango&family=Nunito:wght@400;600;700;800&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fff6e5",
    surface: "#fffdf7",
    surfaceAlt: "#f6e8cc",
    text: "#2a1d10",
    textMuted: "#5c4a35",
    border: "#e6d2ac",
    borderStrong: "#2a1d10",
    primary: "#d62828",
    onPrimary: "#ffffff",
    accent: "#1d70b8",
    onAccent: "#ffffff",
    success: "#2b7a3d",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#1d70b8",
    onStatus: "#ffffff",
    focus: "#1d70b8",
    overlay: "rgba(42, 29, 16, 0.5)",
  },
  type: {
    fontDisplay: '"Chango", "Arial Black", sans-serif',
    fontBody: '"Nunito", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.22,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 800,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "10px",
    radiusLg: "14px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 2px 0 #d8bf92",
    shadowMd: "0 6px 0 #c9a873, 0 12px 18px -8px rgba(42,29,16,0.35)",
    shadowLg: "0 10px 0 #c9a873, 0 24px 36px -14px rgba(42,29,16,0.4)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "90ms",
    durationBase: "180ms",
    durationSlow: "300ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.5, 0.5, 1)",
    pressScale: 0.95,
  },
});

export default blocks;
