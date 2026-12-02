import { defineTheme } from "@dsh/core";

/** Ransom. Ransom-note collage: torn magazine scraps, mixed cut-outs (light only). */
export const ransom = defineTheme({
  meta: {
    id: "ransom",
    name: "Ransom",
    tagline: "Cut out, glued down, sent anonymously.",
    description:
      "A cut-and-paste collage system made of magazine scraps: big headings sit on torn paper strips in clashing colours, buttons are snipped scraps set at slightly different angles, cards are glued-down cut-outs with jagged edges, avatars are single letters cut from a magazine, badges are inverted print and a strip of glue-stick shine marks every divider. Navy and hot pink on newsprint grey. Built for zines and music, fashion and editorial campaigns, and loud creative studios.",
    keywords: ["collage", "punk", "editorial", "chaotic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Passion+One:wght@400;700&family=Anonymous+Pro:ital,wght@0,400;0,700;1,400&display=swap",
  },
  color: {
    bg: "#e6e6e0",
    surface: "#ffffff",
    surfaceAlt: "#dcdcd4",
    text: "#141414",
    textMuted: "#4a4a47",
    border: "#c4c4bb",
    borderStrong: "#141414",
    primary: "#1d3557",
    onPrimary: "#ffffff",
    accent: "#f72585",
    onAccent: "#141414",
    success: "#1e7a3c",
    warning: "#8a5900",
    danger: "#c8102e",
    info: "#1d3557",
    onStatus: "#ffffff",
    focus: "#f72585",
    overlay: "rgba(20, 20, 20, 0.55)",
  },
  type: {
    fontDisplay: '"Passion One", "Impact", sans-serif',
    fontBody: '"Anonymous Pro", "Courier New", monospace',
    fontMono: '"Anonymous Pro", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "0px",
    radiusLg: "0px",
    radiusControl: "0px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "1px 1px 0 rgba(0,0,0,0.25)",
    shadowMd: "3px 4px 0 rgba(0,0,0,0.18)",
    shadowLg: "6px 8px 0 rgba(0,0,0,0.2)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "steps(3, end)",
    easingEnter: "cubic-bezier(0.3, 1.4, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default ransom;
