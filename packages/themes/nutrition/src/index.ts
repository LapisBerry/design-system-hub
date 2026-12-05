import { defineTheme } from "@dsh/core";

/** Nutrition. Nutrition facts panels: heavy rules, bold numerals, percent columns (light only). */
export const nutrition = defineTheme({
  meta: {
    id: "nutrition",
    name: "Nutrition",
    tagline: "Per serving, as packed.",
    description:
      "A nutrition-label system: raised cards are facts panels with a heavy black frame, a thick rule under the title and hairlines between rows, filled cards are the plain cardboard of the box, avatars are serving-size roundels, badges are daily-value percentages set flush right, dividers alternate thick and thin rules, progress is a daily-value bar with a 100 percent tick and headings are a tight, heavy grotesque. Ink black on carton white with one healthy green. Built for food and health apps, nutrition tracking, grocery and meal kits, and no-nonsense product pages.",
    keywords: ["factual", "clear", "dense", "honest"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Radio+Canada:wght@500;700&family=Arimo:wght@400;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f5f4ef",
    surface: "#ffffff",
    surfaceAlt: "#ebe8dd",
    text: "#000000",
    textMuted: "#3f3f3f",
    border: "#c9c6bb",
    borderStrong: "#000000",
    primary: "#000000",
    onPrimary: "#ffffff",
    accent: "#1f7a3a",
    onAccent: "#ffffff",
    success: "#1f7a3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#24639a",
    onStatus: "#ffffff",
    focus: "#1f7a3a",
    overlay: "rgba(0, 0, 0, 0.5)",
  },
  type: {
    fontDisplay: '"Radio Canada", system-ui, sans-serif',
    fontBody: '"Arimo", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 15,
    scaleRatio: 1.3,
    lineHeight: 1.4,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "-0.02em",
    trackingLabel: "0.02em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "0px",
    radiusLg: "0px",
    radiusControl: "0px",
    borderWidth: "1px",
    borderWidthStrong: "4px",
  },
  elevation: {
    shadowSm: "none",
    shadowMd: "none",
    shadowLg: "none",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 30, controlMd: 38, controlLg: 46 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "cubic-bezier(0.3, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.3, 1)",
    pressScale: 0.96,
  },
});

export default nutrition;
