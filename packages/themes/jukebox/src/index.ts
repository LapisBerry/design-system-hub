import { defineTheme } from "@dsh/core";

/** Jukebox. Diner jukeboxes: neon tubes, 45s, chrome selectors (dark only). */
export const jukebox = defineTheme({
  meta: {
    id: "jukebox",
    name: "Jukebox",
    tagline: "Drop a dime, pick a song.",
    description:
      "A diner-jukebox system: raised cards are arched cabinets with bubbling neon tubes along the edges, avatars are spinning 45 records with a coloured label, the selector list becomes title-strip cards in a chrome frame, dividers are a row of glowing coloured tubes, progress is a bubbling tube of colour, headings are a looping decorative display face and buttons are chunky chrome selector keys. Cherry pink and amber glow on walnut black. Dark only. Built for music and radio, diners and bars, retro events and playlist apps.",
    keywords: ["retro", "neon", "musical", "glowing"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Fascinate&family=Manrope:wght@400;600;800&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#1a0f12",
    surface: "#24161a",
    surfaceAlt: "#2f1d22",
    text: "#fbeef0",
    textMuted: "#c9aeb4",
    border: "#432a31",
    borderStrong: "#7a5a62",
    primary: "#ff6f91",
    onPrimary: "#1a0f12",
    accent: "#ffd166",
    onAccent: "#1a0f12",
    success: "#7fe0a8",
    warning: "#ffd166",
    danger: "#ff7a7a",
    info: "#8ab8ff",
    onStatus: "#1a0f12",
    focus: "#ffd166",
    overlay: "rgba(8, 3, 4, 0.8)",
  },
  type: {
    fontDisplay: '"Fascinate", "Arial Black", sans-serif',
    fontBody: '"Manrope", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 800,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "14px",
    radiusLg: "24px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 12px 28px -12px rgba(0,0,0,0.85)",
    shadowLg: "0 30px 60px -20px rgba(0,0,0,0.95)",
    shadowControl: "0 0 18px -4px rgba(255,111,145,0.55)",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "120ms",
    durationBase: "240ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.3, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default jukebox;
