import { defineTheme } from "@dsh/core";

/** Stela. Maya stelae: carved glyph blocks, stepped frets, jade and limestone (light only). */
export const stela = defineTheme({
  meta: {
    id: "stela",
    name: "Stela",
    tagline: "Carved in limestone, counted in days.",
    description:
      "A carved-stela system: raised cards are limestone slabs with a recessed panel and a stepped-fret border, filled cards are a grid of square glyph blocks with rounded corners, avatars are rounded glyph cartouches with jade inlay, buttons are chiselled with a deep inset edge, badges are bar-and-dot numerals, dividers are a stepped xicalcoliuhqui fret, progress counts in bars and dots and headings are a heavy, rough-hewn stone face. Jade green, Maya blue and cinnabar on weathered limestone. Built for museums and archaeology, travel and culture, history education and craft chocolate.",
    keywords: ["ancient", "monumental", "earthy", "patterned"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Piedra&family=Rubik:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#e9e4d8",
    surface: "#f6f3eb",
    surfaceAlt: "#ddd6c5",
    text: "#24221d",
    textMuted: "#55514a",
    border: "#cbc3b0",
    borderStrong: "#4f4a3e",
    primary: "#1f6a52",
    onPrimary: "#ffffff",
    accent: "#1f6a8a",
    onAccent: "#ffffff",
    success: "#2f6e3a",
    warning: "#8a5a00",
    danger: "#a8321e",
    info: "#1f6a8a",
    onStatus: "#ffffff",
    focus: "#a8321e",
    overlay: "rgba(36, 34, 29, 0.5)",
  },
  type: {
    fontDisplay: '"Piedra", system-ui, sans-serif',
    fontBody: '"Rubik", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.03em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "8px",
    radiusLg: "14px",
    radiusControl: "6px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(36,34,29,0.12)",
    shadowMd: "0 10px 22px -12px rgba(36,34,29,0.28)",
    shadowLg: "0 24px 48px -22px rgba(36,34,29,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "100ms",
    durationBase: "200ms",
    durationSlow: "340ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.1, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default stela;
