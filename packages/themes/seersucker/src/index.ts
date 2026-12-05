import { defineTheme } from "@dsh/core";

/** Seersucker. Seersucker summer: puckered blue-and-white stripes, straw, bow ties (light only). */
export const seersucker = defineTheme({
  meta: {
    id: "seersucker",
    name: "Seersucker",
    tagline: "Linen jacket weather.",
    description:
      "A seersucker system: filled cards are puckered blue-and-white candy stripes with a slight crinkle, raised cards are crisp white cotton with a seersucker band along the left edge and a pressed collar point at the top, avatars are round straw boaters with a striped band, buttons are pressed and tailored with a stitched hem, badges are bow ties, dividers are a fine woven ribbon, progress is a stripe being pressed and headings are a classic, collegiate small-caps serif. Chambray blue, cotton white and straw with a coral accent. Built for summer fashion, garden parties and weddings, prep brands and resorts.",
    keywords: ["preppy", "breezy", "summery", "tailored"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Alegreya+SC:wght@400;700&family=Alegreya:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f3f6fa",
    surface: "#ffffff",
    surfaceAlt: "#e4ecf5",
    text: "#18233a",
    textMuted: "#46526a",
    border: "#ccd8e8",
    borderStrong: "#7c8aa4",
    primary: "#2c5a9a",
    onPrimary: "#ffffff",
    accent: "#c4503a",
    onAccent: "#ffffff",
    success: "#2e6e3a",
    warning: "#8a5a00",
    danger: "#b0302a",
    info: "#2c5a9a",
    onStatus: "#ffffff",
    focus: "#c4503a",
    overlay: "rgba(24, 35, 58, 0.5)",
  },
  type: {
    fontDisplay: '"Alegreya SC", Georgia, serif',
    fontBody: '"Alegreya", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.25,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "0.04em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "5px",
    radiusLg: "8px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "1.5px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(24,35,58,0.12)",
    shadowMd: "0 10px 22px -12px rgba(24,35,58,0.28)",
    shadowLg: "0 24px 48px -22px rgba(24,35,58,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "440ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.35, 1)",
    pressScale: 0.97,
  },
});

export default seersucker;
