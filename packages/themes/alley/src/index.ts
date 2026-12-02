import { defineTheme } from "@dsh/core";

/** Alley. Neon bowling: lane arrows, swirled balls, neon script (dark only). */
export const alley = defineTheme({
  meta: {
    id: "alley",
    name: "Alley",
    tagline: "Strike night, shoes included.",
    description:
      "A neon bowling-alley system: the page is a polished maple lane under blacklight with aiming arrows, avatars are swirled bowling balls with three finger holes, raised cards glow with a neon rim, headings are a looping neon script, dividers are the lane arrows in a row, badges show strike and spare marks and progress rolls a ball down a lane between gutters. Lane-light coral and neon teal on midnight. Dark only. Built for bowling and arcades, bars and nightlife, sports leagues and casual games.",
    keywords: ["neon", "retro", "playful", "nightlife"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Kaushan+Script&family=Manrope:wght@400;600;800&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#151320",
    surface: "#1e1b2e",
    surfaceAlt: "#28243b",
    text: "#f5f0ff",
    textMuted: "#b4aed0",
    border: "#3a3456",
    borderStrong: "#8a83a8",
    primary: "#ff4f6d",
    onPrimary: "#151320",
    accent: "#33d6c8",
    onAccent: "#151320",
    success: "#6fe39a",
    warning: "#ffd166",
    danger: "#ff6b6b",
    info: "#6fb8ff",
    onStatus: "#151320",
    focus: "#33d6c8",
    overlay: "rgba(6, 4, 14, 0.78)",
  },
  type: {
    fontDisplay: '"Kaushan Script", "Brush Script MT", cursive',
    fontBody: '"Manrope", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 800,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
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
    shadowControl: "0 0 16px -4px rgba(51,214,200,0.6)",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 50 },
  motion: {
    durationFast: "120ms",
    durationBase: "240ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.3, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default alley;
