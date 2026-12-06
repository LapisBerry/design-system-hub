import { defineTheme } from "@dsh/core";

/** Putt. Mini golf: astroturf greens, windmill obstacles, pencil scorecards (light only). */
export const putt = defineTheme({
  meta: {
    id: "putt",
    name: "Putt",
    tagline: "Hole nine has a windmill.",
    description:
      "A mini-golf system: the page is bright astroturf, raised cards are putting holes bordered by rounded brick-red bumpers, filled cards are the fairway with a white cup and flag, avatars are dimpled coloured balls, buttons are painted plywood with chunky edges, badges are tiny scorecard pencils and dividers are a dotted putt path. Turf green, bumper red and sunshine yellow. Light only. Built for family entertainment, casual games, birthday booking and summer camps.",
    keywords: ["playful", "sunny", "family", "casual"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Chicle&family=Parkinsans:wght@400;700&family=Kode+Mono&display=swap",
  },
  color: {
    bg: "#e6f2d8",
    surface: "#fbfff4",
    surfaceAlt: "#edf2e6",
    text: "#152012",
    textMuted: "#5a6356",
    border: "#d6dbd0",
    borderStrong: "#949b8e",
    primary: "#2f7a1f",
    onPrimary: "#ffffff",
    accent: "#d0402a",
    onAccent: "#ffffff",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#d0402a",
    overlay: "rgba(21, 32, 18, 0.5)",
  },
  type: {
    fontDisplay: "\"Chicle\", serif",
    fontBody: "\"Parkinsans\", system-ui, sans-serif",
    fontMono: "\"Kode Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.04em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "16px",
    radiusLg: "28px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "4px",
  },
  elevation: {
    shadowSm: "0 1px 0 rgba(21,32,18,0.14)",
    shadowMd: "0 2px 0 rgba(21,32,18,0.12), 0 6px 14px -6px rgba(21,32,18,0.22)",
    shadowLg: "0 3px 0 rgba(21,32,18,0.12), 0 18px 36px -16px rgba(21,32,18,0.3)",
    shadowControl: "0 1px 0 rgba(21,32,18,0.2)",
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

export default putt;
