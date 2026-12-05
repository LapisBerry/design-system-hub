import { defineTheme } from "@dsh/core";

/** Bracelet. Friendship bracelets: knotted chevrons, letter beads, embroidery floss (light only). */
export const bracelet = defineTheme({
  meta: {
    id: "bracelet",
    name: "Bracelet",
    tagline: "Made one for you too.",
    description:
      "A friendship-bracelet system: raised cards carry a knotted chevron band of embroidery floss across the top, filled cards are a woven diagonal-stripe pattern of knots, avatars are round alphabet beads with a printed letter, buttons are pastel pony beads with a hole highlight, badges are lettered bead strings, dividers are a strand of beads on elastic, progress is a bracelet being knotted row by row and headings are a soft, handwritten Korean display face. Bubblegum, mint, butter and lilac floss on summer-camp white. Built for teen and kids' brands, crafts and DIY, camps and clubs, and social apps.",
    keywords: ["sweet", "handmade", "friendly", "colourful"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Single+Day&family=Nunito+Sans:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fcf8f8",
    surface: "#ffffff",
    surfaceAlt: "#f6ecee",
    text: "#2c2230",
    textMuted: "#5f5262",
    border: "#ecdce2",
    borderStrong: "#a8327a",
    primary: "#a8327a",
    onPrimary: "#ffffff",
    accent: "#1e7a68",
    onAccent: "#ffffff",
    success: "#2f7a3a",
    warning: "#8a5a00",
    danger: "#b8302a",
    info: "#4a5ab0",
    onStatus: "#ffffff",
    focus: "#1e7a68",
    overlay: "rgba(44, 34, 48, 0.5)",
  },
  type: {
    fontDisplay: '"Single Day", system-ui, sans-serif',
    fontBody: '"Nunito Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.08em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "16px",
    radiusLg: "24px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(44,34,48,0.12)",
    shadowMd: "0 10px 22px -12px rgba(44,34,48,0.28)",
    shadowLg: "0 24px 48px -22px rgba(44,34,48,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "120ms",
    durationBase: "240ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    easingEnter: "cubic-bezier(0.34, 1.7, 0.5, 1)",
    pressScale: 0.92,
  },
});

export default bracelet;
