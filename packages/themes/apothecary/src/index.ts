import { defineTheme } from "@dsh/core";

/** Apothecary. Apothecaries: jar labels, amber bottles, prescriptions (light only). */
export const apothecary = defineTheme({
  meta: {
    id: "apothecary",
    name: "Apothecary",
    tagline: "Take two drops at bedtime.",
    description:
      "An old-apothecary system: raised cards are jar labels with notched corners and a double rule, avatars are amber medicine bottles with a paper label, dividers centre a prescription sign between fine rules, badges are oval drug labels, headings are a classic bookish serif and filled cards are shelf paper behind glass. Bottle green and oxblood on label parchment. Built for natural remedies, skincare, herbalists, tea shops and craft distilleries.",
    keywords: ["vintage", "botanical", "medicinal", "refined"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Lato:wght@400;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#efe6d2",
    surface: "#faf5e9",
    surfaceAlt: "#e4d8bd",
    text: "#1f2420",
    textMuted: "#4d5048",
    border: "#d2c4a2",
    borderStrong: "#1f2420",
    primary: "#2f4f3a",
    onPrimary: "#ffffff",
    accent: "#7a2e2e",
    onAccent: "#ffffff",
    success: "#3d6b3a",
    warning: "#8a5900",
    danger: "#a3261b",
    info: "#2f5f86",
    onStatus: "#ffffff",
    focus: "#7a2e2e",
    overlay: "rgba(31, 36, 32, 0.55)",
  },
  type: {
    fontDisplay: '"Libre Baskerville", Georgia, serif',
    fontBody: '"Lato", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.16em",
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
    shadowSm: "0 1px 2px rgba(31,36,32,0.12)",
    shadowMd: "0 10px 22px -12px rgba(31,36,32,0.3)",
    shadowLg: "0 26px 50px -20px rgba(31,36,32,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "160ms",
    durationBase: "300ms",
    durationSlow: "520ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.3, 1)",
    pressScale: 0.98,
  },
});

export default apothecary;
