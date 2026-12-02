import { defineTheme } from "@dsh/core";

/** Karaoke. Karaoke bars: lyric wipes, neon screens, microphones (dark only). */
export const karaoke = defineTheme({
  meta: {
    id: "karaoke",
    name: "Karaoke",
    tagline: "Sing it like you mean it.",
    description:
      "A karaoke-bar system: headings fill with colour left to right like lyrics being sung, raised cards are screens framed by a neon outline with a pulsing glow, avatars are microphones seen head-on with a mesh grille, dividers are a bouncing level meter, progress is the lyric wipe, badges are score pop-ups and the page glows with spotlight cones. Hot pink and electric cyan on midnight violet. Dark only. Built for nightlife and entertainment, music games, parties and streaming.",
    keywords: ["neon", "musical", "playful", "nightlife"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Kumar+One&family=Outfit:wght@400;600;800&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#12081f",
    surface: "#1b0f2e",
    surfaceAlt: "#24153d",
    text: "#f8f0ff",
    textMuted: "#bcaed6",
    border: "#352455",
    borderStrong: "#6a5a8a",
    primary: "#ff3cac",
    onPrimary: "#12081f",
    accent: "#2bd2ff",
    onAccent: "#12081f",
    success: "#5ef0a0",
    warning: "#ffd166",
    danger: "#ff6b8b",
    info: "#2bd2ff",
    onStatus: "#12081f",
    focus: "#2bd2ff",
    overlay: "rgba(4, 0, 10, 0.8)",
  },
  type: {
    fontDisplay: '"Kumar One", "Arial Black", sans-serif',
    fontBody: '"Outfit", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 800,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "14px",
    radiusLg: "22px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 12px 28px -12px rgba(0,0,0,0.85)",
    shadowLg: "0 30px 60px -20px rgba(0,0,0,0.95)",
    shadowControl: "0 0 18px -4px rgba(255,60,172,0.6)",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 50 },
  motion: {
    durationFast: "110ms",
    durationBase: "220ms",
    durationSlow: "400ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.4, 0.5, 1)",
    pressScale: 0.95,
  },
});

export default karaoke;
