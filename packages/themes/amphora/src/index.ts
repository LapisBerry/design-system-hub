import { defineTheme } from "@dsh/core";

/** Amphora. Black-figure vases: glaze bands, key borders, silhouettes (light only). */
export const amphora = defineTheme({
  meta: {
    id: "amphora",
    name: "Amphora",
    tagline: "Figures in black on fired clay.",
    description:
      "A black-figure pottery system after ancient painted vases: raised cards are terracotta panels banded top and bottom in glossy black with incised lines, filled cards carry a tongue pattern along their top edge, avatars are black silhouette roundels with an incised ring, dividers are a running key border, buttons are black glaze with a fine scratched inner line, badges are black lozenges and headings are a weighty, ink-trap antique serif. Black slip and cream on fired terracotta. Built for museums and heritage, classics and history, wine and olive-oil brands and editorial features.",
    keywords: ["classical", "earthy", "storied", "graphic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Inknut+Antiqua:wght@400;600;700&family=Alegreya+Sans:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#e3a46f",
    surface: "#eebf90",
    surfaceAlt: "#d99460",
    text: "#1a1410",
    textMuted: "#43301f",
    border: "#c07e4c",
    borderStrong: "#1a1410",
    primary: "#1a1410",
    onPrimary: "#f2e1c4",
    accent: "#f2e1c4",
    onAccent: "#1a1410",
    success: "#2f5a2a",
    warning: "#6b4500",
    danger: "#8e1f14",
    info: "#1f3f5a",
    onStatus: "#ffffff",
    focus: "#1a1410",
    overlay: "rgba(26, 20, 16, 0.6)",
  },
  type: {
    fontDisplay: '"Inknut Antiqua", Georgia, serif',
    fontBody: '"Alegreya Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "0.01em",
    trackingLabel: "0.16em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "8px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(26,20,16,0.2)",
    shadowMd: "0 10px 22px -10px rgba(26,20,16,0.4)",
    shadowLg: "0 26px 50px -20px rgba(26,20,16,0.45)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 52 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.35, 1)",
    pressScale: 0.97,
  },
});

export default amphora;
