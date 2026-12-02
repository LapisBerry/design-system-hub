import { defineTheme } from "@dsh/core";

/** Rune. Runestones: granite speckle, carved slabs, amethyst (light only). */
export const rune = defineTheme({
  meta: {
    id: "rune",
    name: "Rune",
    tagline: "Carved to outlast us.",
    description:
      "A runestone system: the page is speckled granite, raised cards are carved stone slabs with a chiselled bevel, headings are incised into the rock with a lit lower edge, avatars are standing runestones with rounded tops, dividers are a chiselled groove, and progress is a channel of glowing amethyst. Moss slate and amethyst on weathered stone. Built for fantasy games, lore wikis, tabletop campaigns and myth-inspired brands.",
    keywords: ["mythic", "carved", "ancient", "stony"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Metamorphous&family=Alegreya+Sans:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#d9dcd6",
    surface: "#e8eae5",
    surfaceAlt: "#cdd1c9",
    text: "#1b211d",
    textMuted: "#454e47",
    border: "#b6bcb3",
    borderStrong: "#1b211d",
    primary: "#3b4a3f",
    onPrimary: "#ffffff",
    accent: "#8a5a9a",
    onAccent: "#ffffff",
    success: "#33693f",
    warning: "#7a5400",
    danger: "#a3263b",
    info: "#345c80",
    onStatus: "#ffffff",
    focus: "#8a5a9a",
    overlay: "rgba(27, 33, 29, 0.6)",
  },
  type: {
    fontDisplay: '"Metamorphous", Georgia, serif',
    fontBody: '"Alegreya Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "8px",
    radiusControl: "6px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(27,33,29,0.25)",
    shadowMd: "0 4px 0 #9aa196, 0 12px 20px -10px rgba(27,33,29,0.45)",
    shadowLg: "0 6px 0 #9aa196, 0 28px 50px -20px rgba(27,33,29,0.5)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "160ms",
    durationBase: "300ms",
    durationSlow: "520ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.8, 0.3, 1)",
    pressScale: 0.98,
  },
});

export default rune;
