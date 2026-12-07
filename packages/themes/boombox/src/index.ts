import { defineTheme } from "@dsh/core";

/** Boombox. Eighties boomboxes: speaker grilles, chrome dials, cassette decks, VU lights (dark only). */
export const boombox = defineTheme({
  meta: {
    id: "boombox",
    name: "Boombox",
    tagline: "Turn it up on the stoop.",
    description:
      "A boombox system: the page is a black plastic body with a moulded line texture, raised cards are speaker cones behind a perforated chrome grille in one corner, filled cards are the cassette deck window with two turning spools, avatars are speaker cones with a dust cap, buttons are chunky piano-key transport controls, badges are stencilled feature labels and dividers are a row of lit VU segments. Black plastic, chrome, VU green and record red. Dark only. Built for music and radio, hip-hop culture, streetwear and nightlife brands.",
    keywords: ["retro", "loud", "urban", "dark"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Wallpoet&family=Rajdhani:wght@500;700&family=VT323&display=swap",
  },
  color: {
    bg: "#0e0e10",
    surface: "#18181b",
    surfaceAlt: "#27272a",
    text: "#f0f0f2",
    textMuted: "#b2b2b8",
    border: "#3f3f42",
    borderStrong: "#79797c",
    primary: "#e8e8ec",
    onPrimary: "#0e0e10",
    accent: "#3ae06a",
    onAccent: "#0e0e10",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#0e0e10",
    focus: "#3ae06a",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Wallpoet\", Impact, sans-serif",
    fontBody: "\"Rajdhani\", system-ui, sans-serif",
    fontMono: "\"VT323\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.33,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "6px",
    radiusLg: "12px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 0 rgba(0,0,0,0.36)",
    shadowMd: "0 2px 0 rgba(0,0,0,0.31), 0 6px 14px -6px rgba(0,0,0,0.57)",
    shadowLg: "0 3px 0 rgba(0,0,0,0.31), 0 18px 36px -16px rgba(0,0,0,0.78)",
    shadowControl: "0 1px 0 rgba(0,0,0,0.52)",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "90ms",
    durationBase: "160ms",
    durationSlow: "260ms",
    easing: "cubic-bezier(0.2, 0, 0, 1)",
    easingEnter: "cubic-bezier(0.1, 0.9, 0.2, 1)",
    pressScale: 0.97,
  },
});

export default boombox;
