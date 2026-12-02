import { defineTheme } from "@dsh/core";

/** Plasma. Plasma globes: lightning tendrils, charged glow, arcs (dark only). */
export const plasma = defineTheme({
  meta: {
    id: "plasma",
    name: "Plasma",
    tagline: "Touch the glass. Feel the arc.",
    description:
      "A plasma-globe system: avatars are glass spheres with violet lightning tendrils reaching to the rim, raised cards glow along their edges as if charged, dividers are a crackling zigzag arc, progress is a pulsing electric filament, headings are a crisp technical display face and the page hums with a faint violet haze. Plasma violet and arc cyan on void black. Dark only. Built for science centres, energy tech, gaming and electronic music.",
    keywords: ["electric", "glowing", "sci-fi", "energetic"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Aldrich&family=Exo:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#0a0614",
    surface: "#130c22",
    surfaceAlt: "#1b1230",
    text: "#f3eeff",
    textMuted: "#b2a6d0",
    border: "#2c2148",
    borderStrong: "#5e4f86",
    primary: "#c77dff",
    onPrimary: "#0a0614",
    accent: "#4cc9f0",
    onAccent: "#0a0614",
    success: "#7fe0a8",
    warning: "#ffd166",
    danger: "#ff7a9a",
    info: "#8ab8ff",
    onStatus: "#0a0614",
    focus: "#4cc9f0",
    overlay: "rgba(4, 0, 10, 0.8)",
  },
  type: {
    fontDisplay: '"Aldrich", "Arial", sans-serif',
    fontBody: '"Exo", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.03em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "16px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 12px 28px -12px rgba(0,0,0,0.85)",
    shadowLg: "0 30px 60px -20px rgba(0,0,0,0.95)",
    shadowControl: "0 0 18px -4px rgba(199,125,255,0.6)",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "100ms",
    durationBase: "200ms",
    durationSlow: "360ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.2, 0.4, 1)",
    pressScale: 0.96,
  },
});

export default plasma;
