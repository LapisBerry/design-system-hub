import { defineTheme } from "@dsh/core";

/** Greetings. Large-letter postcards: 'Greetings from' with scenes inside the letters (light only). */
export const greetings = defineTheme({
  meta: {
    id: "greetings",
    name: "Greetings",
    tagline: "Wish you were here.",
    description:
      "A vintage-postcard system: the page is a linen-texture card, raised cards are postcards with a perforated stamp in the corner and an airmail border, filled cards are a sunset scene in saturated linen colours, avatars are postmarks, buttons are chunky shadowed letters, badges are cancelled stamps and dividers are a wavy postmark line. Sunset orange, sky turquoise, linen cream and postcard red. Light only. Built for tourism boards, travel apps, souvenir shops and nostalgic campaigns.",
    keywords: ["nostalgic", "travel", "saturated", "cheerful"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Seymour+One&family=Work+Sans:wght@400;600&family=Courier+Prime&display=swap",
  },
  color: {
    bg: "#f6eedc",
    surface: "#fffaf0",
    surfaceAlt: "#f2ece3",
    text: "#1e1410",
    textMuted: "#504234",
    border: "#dbd5cc",
    borderStrong: "#9a938b",
    primary: "#c0301a",
    onPrimary: "#ffffff",
    accent: "#18a0b0",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#18a0b0",
    overlay: "rgba(30, 20, 16, 0.5)",
  },
  type: {
    fontDisplay: "\"Seymour One\", Impact, sans-serif",
    fontBody: "\"Work Sans\", system-ui, sans-serif",
    fontMono: "\"Courier Prime\", ui-monospace, monospace",
    baseSize: 15,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "8px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "2px 2px 0 #1e1410",
    shadowMd: "4px 4px 0 #1e1410",
    shadowLg: "8px 8px 0 #1e1410",
    shadowControl: "2px 2px 0 #1e1410",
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

export default greetings;
