import { defineTheme } from "@dsh/core";

/** Spooky. Halloween: jack-o'-lanterns, bat wings, candy-corn stripes, cobwebs (dark only). */
export const spooky = defineTheme({
  meta: {
    id: "spooky",
    name: "Spooky",
    tagline: "Trick or treat?",
    description:
      "A Halloween system: the page is a purple night with a big moon low on the horizon, raised cards have a cobweb strung across one corner, filled cards are candy-corn stripes in orange, yellow and white, avatars are jack-o'-lanterns with carved triangle eyes and a glowing grin, buttons wobble like a jelly ghost on hover, badges are candy wrappers, dividers are a line of flapping bats, progress is a candy bucket filling and headings are a dripping, ghoulish display face. Pumpkin orange, witch purple and slime green on midnight. Dark only. Built for seasonal campaigns, parties and events, costume shops and kids' games.",
    keywords: ["playful", "spooky", "seasonal", "fun"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Creepster&family=Fredoka:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#16101e",
    surface: "#20172a",
    surfaceAlt: "#2a1f36",
    text: "#f6eefa",
    textMuted: "#c8bcd4",
    border: "#3c2e4c",
    borderStrong: "#6a5a80",
    primary: "#ff8a1e",
    onPrimary: "#16101e",
    accent: "#9aea3a",
    onAccent: "#16101e",
    success: "#9aea3a",
    warning: "#ffd23a",
    danger: "#ff6a6a",
    info: "#a8a8ff",
    onStatus: "#16101e",
    focus: "#9aea3a",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Creepster", system-ui, sans-serif',
    fontBody: '"Fredoka", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.03em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "14px",
    radiusLg: "22px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.5)",
    shadowMd: "0 10px 22px -12px rgba(0,0,0,0.8)",
    shadowLg: "0 24px 48px -22px rgba(0,0,0,0.9)",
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

export default spooky;
