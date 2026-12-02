import { defineTheme } from "@dsh/core";

/** Testcard. Test cards: colour bars, convergence grids, step wedges (dark only). */
export const testcard = defineTheme({
  meta: {
    id: "testcard",
    name: "Testcard",
    tagline: "Please stand by.",
    description:
      "A broadcast test-card system: dividers are rows of colour bars, raised cards carry a convergence grid behind a centre circle, filled cards show a grey step wedge, avatars are crosshair circles from the middle of the pattern, headings are set in a wide technical display face, progress is a colour-bar strip and badges look like on-screen idents. Signal cyan and magenta on off-air black. Dark only. Built for broadcast and streaming, AV and video tools, tech events and retro media brands.",
    keywords: ["broadcast", "technical", "retro", "electric"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Barlow:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#121212",
    surface: "#1b1b1b",
    surfaceAlt: "#242424",
    text: "#f2f2f2",
    textMuted: "#a8a8a8",
    border: "#333333",
    borderStrong: "#6c6c6c",
    primary: "#00c8ff",
    onPrimary: "#121212",
    accent: "#ff2bd6",
    onAccent: "#121212",
    success: "#3ddc84",
    warning: "#ffd60a",
    danger: "#ff5c5c",
    info: "#00c8ff",
    onStatus: "#121212",
    focus: "#ffd60a",
    overlay: "rgba(0, 0, 0, 0.8)",
  },
  type: {
    fontDisplay: '"Orbitron", "Arial Black", sans-serif',
    fontBody: '"Barlow", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 15,
    scaleRatio: 1.27,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 700,
    trackingDisplay: "0.04em",
    trackingLabel: "0.12em",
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
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 12px 26px -12px rgba(0,0,0,0.85)",
    shadowLg: "0 30px 60px -20px rgba(0,0,0,0.95)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 30, controlMd: 38, controlLg: 46 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default testcard;
