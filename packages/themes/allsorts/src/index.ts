import { defineTheme } from "@dsh/core";

/** Allsorts. Liquorice allsorts: layered sweet stacks, coconut wheels, aniseed black (light only). */
export const allsorts = defineTheme({
  meta: {
    id: "allsorts",
    name: "Allsorts",
    tagline: "A little of everything.",
    description:
      "A liquorice-allsorts system: raised cards are layered sweets with stripes of pink, yellow and black liquorice down one side, filled cards are a stacked sandwich of fondant and liquorice, avatars are coconut wheels with a black core, buttons are glossy fondant blocks, badges are aniseed jelly drops and dividers are a striped layer cake band. Liquorice black, fondant pink, lemon, coconut white and orange. Light only. Built for confectioners and sweet shops, playful retail, packaging and quirky brands.",
    keywords: ["graphic", "sweet", "bold", "nostalgic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Combo&family=Rubik:wght@400;600&family=Red+Hat+Mono&display=swap",
  },
  color: {
    bg: "#fff7ec",
    surface: "#ffffff",
    surfaceAlt: "#f1f1f1",
    text: "#141010",
    textMuted: "#5b5858",
    border: "#d9d9d9",
    borderStrong: "#959393",
    primary: "#141010",
    onPrimary: "#ffffff",
    accent: "#ff8fb8",
    onAccent: "#141010",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#ff8fb8",
    overlay: "rgba(20, 16, 16, 0.5)",
  },
  type: {
    fontDisplay: "\"Combo\", system-ui, sans-serif",
    fontBody: "\"Rubik\", system-ui, sans-serif",
    fontMono: "\"Red Hat Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "6px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "2px 2px 0 #141010",
    shadowMd: "4px 4px 0 #141010",
    shadowLg: "8px 8px 0 #141010",
    shadowControl: "2px 2px 0 #141010",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "440ms",
    easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    easingEnter: "cubic-bezier(0.34, 1.7, 0.5, 1)",
    pressScale: 0.94,
  },
});

export default allsorts;
