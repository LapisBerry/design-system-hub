import { defineTheme } from "@dsh/core";

/** Alebrije. Alebrijes: painted fantasy creatures, dotted stripes, electric colour (light only). */
export const alebrije = defineTheme({
  meta: {
    id: "alebrije",
    name: "Alebrije",
    tagline: "Every stripe has a story.",
    description:
      "An alebrije folk-art system: raised cards are painted wood with a border of dotted stripes in clashing colours, filled cards are wild patterns of spots, zigzags and teardrops, avatars are painted creature eyes, buttons are glossy enamel paint with a contrasting dotted rim, badges are little painted scales and dividers are rows of coloured dots. Hot pink, cobalt, lime, tangerine and black. Light only. Built for art and craft markets, festivals, children's creativity and bold brands.",
    keywords: ["vivid", "folk", "fantastical", "joyful"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Kablammo&family=Livvic:wght@400;700&family=Sono&display=swap",
  },
  color: {
    bg: "#fff1e6",
    surface: "#fffaf4",
    surfaceAlt: "#f1ece7",
    text: "#1a1020",
    textMuted: "#5f5660",
    border: "#dad5d2",
    borderStrong: "#989195",
    primary: "#c41a7a",
    onPrimary: "#ffffff",
    accent: "#1a4ad0",
    onAccent: "#ffffff",
    success: "#2a7a1a",
    warning: "#9a5000",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#1a4ad0",
    overlay: "rgba(26, 16, 32, 0.5)",
  },
  type: {
    fontDisplay: "\"Kablammo\", system-ui, sans-serif",
    fontBody: "\"Livvic\", system-ui, sans-serif",
    fontMono: "\"Sono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.33,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.05em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "14px",
    radiusLg: "22px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "2px 2px 0 #1a1020",
    shadowMd: "4px 4px 0 #1a1020",
    shadowLg: "8px 8px 0 #1a1020",
    shadowControl: "2px 2px 0 #1a1020",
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

export default alebrije;
