import { defineTheme } from "@dsh/core";

/** Agit. Constructivist posters: diagonals, red wedges, slabs (light only). */
export const agit = defineTheme({
  meta: {
    id: "agit",
    name: "Agit",
    tagline: "Forward, on the diagonal.",
    description:
      "A constructivist poster system: everything leans on a dynamic diagonal, raised cards are cut by a red wedge, big headings are condensed slabs of black and red, buttons are skewed blocks, avatars sit in a red circle crossed by a black bar, dividers are a bold stripe that breaks into a wedge and progress charges forward in a slanted bar. Poster red and ink black on aged newsprint. Built for campaigns and activism, editorial features, events and bold cultural brands.",
    keywords: ["constructivist", "diagonal", "bold", "graphic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Russo+One&family=Archivo+Narrow:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#ece0c8",
    surface: "#f7efdd",
    surfaceAlt: "#e2d3b6",
    text: "#161414",
    textMuted: "#4d4640",
    border: "#cbbb9b",
    borderStrong: "#161414",
    primary: "#a5161a",
    onPrimary: "#ffffff",
    accent: "#2c2c54",
    onAccent: "#ffffff",
    success: "#2d6a3a",
    warning: "#8a5900",
    danger: "#a5161a",
    info: "#2c2c54",
    onStatus: "#ffffff",
    focus: "#2c2c54",
    overlay: "rgba(22, 20, 20, 0.6)",
  },
  type: {
    fontDisplay: '"Russo One", "Arial Black", sans-serif',
    fontBody: '"Archivo Narrow", "Arial Narrow", sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.33,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "0px",
    radiusLg: "0px",
    radiusControl: "0px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "2px 2px 0 rgba(22,20,20,0.3)",
    shadowMd: "6px 6px 0 rgba(22,20,20,0.85)",
    shadowLg: "10px 10px 0 #a5161a",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 50 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "cubic-bezier(0.7, 0, 0.3, 1)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.2, 1)",
    pressScale: 0.97,
  },
});

export default agit;
