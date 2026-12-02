import { defineTheme } from "@dsh/core";

/** Sparkler. Fireworks and sparklers: starbursts, fuses, light script (dark only). */
export const sparkler = defineTheme({
  meta: {
    id: "sparkler",
    name: "Sparkler",
    tagline: "Write your name in light.",
    description:
      "A fireworks-and-sparklers system: the night page is scattered with bursting starbursts, avatars are starburst fireworks radiating from the initials, dividers are a sparkler trail that fades as it cools, progress is a burning fuse with a spitting spark at its tip, headings are a flowing brush script like a name written in light and buttons fizz with tiny sparks. Gold spark and rocket pink on midnight. Dark only. Built for celebrations and New Year, events and ticketing, weddings and party apps.",
    keywords: ["celebratory", "sparkling", "nocturnal", "festive"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Damion&family=Manrope:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#0b0d1e",
    surface: "#131630",
    surfaceAlt: "#1b1f3d",
    text: "#f2f0ff",
    textMuted: "#aeb0d0",
    border: "#2a2e52",
    borderStrong: "#5d6190",
    primary: "#ffd166",
    onPrimary: "#0b0d1e",
    accent: "#ef476f",
    onAccent: "#0b0d1e",
    success: "#06d6a0",
    warning: "#ffd166",
    danger: "#ff7a8a",
    info: "#6fb8ff",
    onStatus: "#0b0d1e",
    focus: "#ffd166",
    overlay: "rgba(2, 3, 12, 0.8)",
  },
  type: {
    fontDisplay: '"Damion", "Brush Script MT", cursive',
    fontBody: '"Manrope", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.32,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "12px",
    radiusLg: "18px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 12px 28px -12px rgba(0,0,0,0.85)",
    shadowLg: "0 30px 60px -20px rgba(0,0,0,0.95)",
    shadowControl: "0 0 16px -4px rgba(255,209,102,0.6)",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 50 },
  motion: {
    durationFast: "120ms",
    durationBase: "240ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.4, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default sparkler;
