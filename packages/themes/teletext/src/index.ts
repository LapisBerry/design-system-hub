import { defineTheme } from "@dsh/core";

/** Teletext. Broadcast text pages: eight colors, mosaic blocks, colored header bars (dark only). */
export const teletext = defineTheme({
  meta: {
    id: "teletext",
    name: "Teletext",
    tagline: "Page 100. Index.",
    description:
      "A broadcast-text system: everything sits on pure black in eight flat colors, headings sit on colored header bars, dividers and progress are chunky mosaic block graphics, raised cards wear a page-number header bar, buttons in a row take the red, green, yellow and cyan of fast-text keys and the spinner cycles a block. Yellow, cyan, green, magenta, red and white on black, in a pixel face and a plain mono. Dark only. Built for news tickers and info boards, retro TV projects, games and status pages.",
    keywords: ["broadcast", "blocky", "retro", "flat"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Silkscreen:wght@400;700&family=IBM+Plex+Mono:ital,wght@0,400;0,600;1,400&display=swap",
  },
  color: {
    bg: "#000000",
    surface: "#0a0a0a",
    surfaceAlt: "#1a1a1a",
    text: "#ffffff",
    textMuted: "#cfcfcf",
    border: "#333333",
    borderStrong: "#ffffff",
    primary: "#ffff00",
    onPrimary: "#000000",
    accent: "#00ffff",
    onAccent: "#000000",
    success: "#00ff00",
    warning: "#ffff00",
    danger: "#ff2a2a",
    info: "#00ffff",
    onStatus: "#000000",
    focus: "#ff00ff",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: '"Silkscreen", "Press Start 2P", monospace',
    fontBody: '"IBM Plex Mono", ui-monospace, monospace',
    fontMono: '"IBM Plex Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.2,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 700,
    trackingDisplay: "0.02em",
    trackingLabel: "0.04em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "0px",
    radiusLg: "0px",
    radiusControl: "0px",
    borderWidth: "2px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "none",
    shadowMd: "none",
    shadowLg: "none",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 50 },
  motion: {
    durationFast: "0ms",
    durationBase: "100ms",
    durationSlow: "200ms",
    easing: "steps(2, end)",
    easingEnter: "steps(2, end)",
    pressScale: 1,
  },
});

export default teletext;
