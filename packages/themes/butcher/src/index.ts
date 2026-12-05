import { defineTheme } from "@dsh/core";

/** Butcher. Old-school butcher: pink paper, cuts chart, white tile, string (light only). */
export const butcher = defineTheme({
  meta: {
    id: "butcher",
    name: "Butcher",
    tagline: "Cut to order, wrapped in paper.",
    description:
      "A butcher-shop system: raised cards are wrapped in pink butcher paper with a band of red-and-white baker's twine across the top, filled cards are white subway tile with grey grout, avatars are round meat-cut diagrams, buttons are cleaver-steel grey with a hard edge, badges are hand-lettered price cards, dividers are a twisted twine line, progress is the scale needle settling and headings are a heavy, friendly brush display. Paper pink, tile white and cleaver steel with butcher red. Built for restaurants and smokehouses, delis and grocers, recipe and food brands, and local shops.",
    keywords: ["honest", "hearty", "retro", "bold"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Wendy+One&family=Work+Sans:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f7f3f1",
    surface: "#fdfbfa",
    surfaceAlt: "#efe7e3",
    text: "#261b1a",
    textMuted: "#574846",
    border: "#e3d6d1",
    borderStrong: "#8e7e7a",
    primary: "#a11e2a",
    onPrimary: "#ffffff",
    accent: "#44505a",
    onAccent: "#ffffff",
    success: "#3e6a36",
    warning: "#8a5a00",
    danger: "#a11e2a",
    info: "#33597f",
    onStatus: "#ffffff",
    focus: "#a11e2a",
    overlay: "rgba(38, 27, 26, 0.5)",
  },
  type: {
    fontDisplay: '"Wendy One", system-ui, sans-serif',
    fontBody: '"Work Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "3px",
    borderWidth: "1.5px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "2px 2px 0 #8e7e7a",
    shadowMd: "4px 4px 0 #8e7e7a",
    shadowLg: "8px 8px 0 #8e7e7a",
    shadowControl: "2px 2px 0 #8e7e7a",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "100ms",
    durationBase: "200ms",
    durationSlow: "340ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.1, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default butcher;
