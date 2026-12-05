import { defineTheme } from "@dsh/core";

/** Polka. Polka dots: retro swing-dress dots, cherry red, petticoat frills (light only). */
export const polka = defineTheme({
  meta: {
    id: "polka",
    name: "Polka",
    tagline: "Dots, dots and more dots.",
    description:
      "A polka-dot system: filled cards are a classic field of large white dots on cherry red, raised cards are cream with a scalloped petticoat frill along the bottom edge, avatars are round with a scatter of dots and a ribbon bow, buttons are glossy cherry with white dots on hover, badges are dot-printed pills, dividers are a line of evenly spaced dots, progress fills dot by dot and headings are a bubbly, rounded hand-lettered face. Cherry red, cream and black with a mint accent. Built for vintage fashion, bakeries and diners, pin-up and swing events, and cheerful brands.",
    keywords: ["retro", "cheerful", "flirty", "bold"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Sriracha&family=Quicksand:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fdf6ee",
    surface: "#fffcf7",
    surfaceAlt: "#f8eadc",
    text: "#22161a",
    textMuted: "#574a4c",
    border: "#ecd9c8",
    borderStrong: "#a08680",
    primary: "#c0182c",
    onPrimary: "#ffffff",
    accent: "#1a7a6a",
    onAccent: "#ffffff",
    success: "#2e6e3a",
    warning: "#8a5a00",
    danger: "#b0182a",
    info: "#3a5aa8",
    onStatus: "#ffffff",
    focus: "#1a7a6a",
    overlay: "rgba(34, 22, 26, 0.5)",
  },
  type: {
    fontDisplay: '"Sriracha", cursive',
    fontBody: '"Quicksand", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.08em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "14px",
    radiusLg: "22px",
    radiusControl: "999px",
    borderWidth: "1.5px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(34,22,26,0.12)",
    shadowMd: "0 10px 22px -12px rgba(34,22,26,0.28)",
    shadowLg: "0 24px 48px -22px rgba(34,22,26,0.32)",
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

export default polka;
