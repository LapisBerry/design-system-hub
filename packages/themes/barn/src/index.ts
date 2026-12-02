import { defineTheme } from "@dsh/core";

/** Barn. Red barns: Z-braced doors, planks, hay bales, fences (light only). */
export const barn = defineTheme({
  meta: {
    id: "barn",
    name: "Barn",
    tagline: "Up with the rooster.",
    description:
      "A red-barn system: raised cards are barn doors with a white Z-brace across the planks, filled cards are weathered vertical boards, avatars are round hay bales seen end-on, dividers are a split-rail fence, headings are a sturdy slab serif, badges are hand-painted farm-stand signs and progress fills like a grain silo gauge. Barn red and weathered blue on fresh-milk cream. Built for farm shops and markets, agritourism, food producers and rural events.",
    keywords: ["rustic", "farmhouse", "wholesome", "sturdy"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Arbutus+Slab&family=Karla:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#efe5d6",
    surface: "#faf4ea",
    surfaceAlt: "#e4d6c0",
    text: "#231a14",
    textMuted: "#554636",
    border: "#d4c2a6",
    borderStrong: "#231a14",
    primary: "#7d1f1a",
    onPrimary: "#ffffff",
    accent: "#5b7f95",
    onAccent: "#ffffff",
    success: "#4a6b35",
    warning: "#8a5900",
    danger: "#a3261b",
    info: "#2f5f86",
    onStatus: "#ffffff",
    focus: "#5b7f95",
    overlay: "rgba(35, 26, 20, 0.55)",
  },
  type: {
    fontDisplay: '"Arbutus Slab", Rockwell, serif',
    fontBody: '"Karla", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(35,26,20,0.15)",
    shadowMd: "0 10px 22px -12px rgba(35,26,20,0.32)",
    shadowLg: "0 26px 50px -20px rgba(35,26,20,0.38)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "460ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 1, 0.4, 1)",
    pressScale: 0.97,
  },
});

export default barn;
