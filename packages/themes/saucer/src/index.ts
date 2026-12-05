import { defineTheme } from "@dsh/core";

/** Saucer. 1950s B-movie: flying saucers, tractor beams, ray-gun chrome (dark only). */
export const saucer = defineTheme({
  meta: {
    id: "saucer",
    name: "Saucer",
    tagline: "They came from the outer rim.",
    description:
      "A 1950s B-movie system: avatars are flying saucers with a glass dome and a ring of lights, raised cards are lobby cards with a tractor beam fanning down from the top, filled cards are a lurid green nebula over a starfield, buttons are ray-gun chrome with a glowing tip, badges are lurid tagline flashes, dividers are a wavy energy beam, the spinner is a spinning saucer and headings are a jet-age atomic display face. Martian green, radioactive orange and chrome on midnight purple. Dark only. Built for sci-fi games and film nights, novelty food and drink, events and playful tech.",
    keywords: ["campy", "retro-futurist", "lurid", "fun"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Atomic+Age&family=Exo+2:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#130f22",
    surface: "#1b1630",
    surfaceAlt: "#241d3e",
    text: "#f0ecff",
    textMuted: "#bfb6da",
    border: "#352c58",
    borderStrong: "#6a5c9a",
    primary: "#8cff6a",
    onPrimary: "#130f22",
    accent: "#ff9a3c",
    onAccent: "#130f22",
    success: "#8cff6a",
    warning: "#ffd23c",
    danger: "#ff6a7a",
    info: "#8ab8ff",
    onStatus: "#130f22",
    focus: "#ff9a3c",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Atomic Age", system-ui, sans-serif',
    fontBody: '"Exo 2", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.04em",
    trackingLabel: "0.16em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "14px",
    radiusLg: "24px",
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

export default saucer;
