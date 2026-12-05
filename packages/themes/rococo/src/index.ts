import { defineTheme } from "@dsh/core";

/** Rococo. Rococo salon: pastel boiserie, gilded shell scrolls, powder-puff froth (light only). */
export const rococo = defineTheme({
  meta: {
    id: "rococo",
    name: "Rococo",
    tagline: "More is more, darling.",
    description:
      "A rococo system: raised cards are pastel wall panels with a gilded scrolled frame that curls into a shell at the top centre, filled cards are a soft toile of trailing garlands, avatars are cameo ovals in a gold scrolled mount, buttons are powder-blue with a gilt hairline and puffed corners, badges are tiny gilt cartouches, dividers are a scrolling C-and-S flourish, progress is a gold ribbon and headings are an extravagant, swirling calligraphic script. Powder blue, rose pink and pistachio with gilt. Built for luxury and fashion, patisseries and tea rooms, weddings and theatrical events.",
    keywords: ["ornate", "frivolous", "luxurious", "pastel"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Mea+Culpa&family=Cormorant:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f3f3f7",
    surface: "#fbfbfd",
    surfaceAlt: "#e9eaf2",
    text: "#2a2638",
    textMuted: "#575168",
    border: "#dcdbe8",
    borderStrong: "#b0905a",
    primary: "#3f5f9a",
    onPrimary: "#ffffff",
    accent: "#b24a6a",
    onAccent: "#ffffff",
    success: "#4a7448",
    warning: "#8a5a00",
    danger: "#a8344a",
    info: "#3f5f9a",
    onStatus: "#ffffff",
    focus: "#b24a6a",
    overlay: "rgba(42, 38, 56, 0.5)",
  },
  type: {
    fontDisplay: '"Mea Culpa", cursive',
    fontBody: '"Cormorant", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 18,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 500,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "12px",
    radiusLg: "20px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "1.5px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(42,38,56,0.12)",
    shadowMd: "0 10px 22px -12px rgba(42,38,56,0.28)",
    shadowLg: "0 24px 48px -22px rgba(42,38,56,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "200ms",
    durationBase: "380ms",
    durationSlow: "640ms",
    easing: "cubic-bezier(0.45, 0, 0.25, 1)",
    easingEnter: "cubic-bezier(0.22, 0.8, 0.3, 1)",
    pressScale: 0.99,
  },
});

export default rococo;
