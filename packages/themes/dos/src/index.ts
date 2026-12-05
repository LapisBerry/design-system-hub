import { defineTheme } from "@dsh/core";

/** DOS. DOS text mode: blue screens, box-drawing frames, block shadows (dark only). */
export const dos = defineTheme({
  meta: {
    id: "dos",
    name: "DOS",
    tagline: "C:\\> run setup.exe",
    description:
      "A DOS text-mode system: the page is a deep blue screen, raised cards are double-line box-drawing windows with a title cut into the top border and a solid black drop shadow offset one character, filled cards are a light-shade block pattern, avatars are square character cells in highlight colours, buttons are bracketed hotkey labels with an underlined letter, the active tab is a reversed cyan bar, dividers are a single-line rule, progress is a block-shaded bar from light to full and headings are a chunky bitmap face. Blue, light grey, cyan and yellow from the sixteen-colour palette. Dark only. Built for developer tools, retro computing, installers and setup flows, and playful admin panels.",
    keywords: ["retro", "textual", "utilitarian", "nostalgic"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Sixtyfour&family=IBM+Plex+Sans:wght@400;500;600&family=Ubuntu+Mono&display=swap",
  },
  color: {
    bg: "#0b1d8a",
    surface: "#10249c",
    surfaceAlt: "#1630b0",
    text: "#f2f2f2",
    textMuted: "#c4c8de",
    border: "#3a4ec0",
    borderStrong: "#aab0d8",
    primary: "#55e8ff",
    onPrimary: "#0b1d8a",
    accent: "#ffff55",
    onAccent: "#0b1d8a",
    success: "#55ff7a",
    warning: "#ffff55",
    danger: "#ff7a7a",
    info: "#55e8ff",
    onStatus: "#0b1d8a",
    focus: "#ffff55",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Sixtyfour", system-ui, sans-serif',
    fontBody: '"IBM Plex Sans", system-ui, sans-serif',
    fontMono: '"Ubuntu Mono", ui-monospace, monospace',
    baseSize: 15,
    scaleRatio: 1.2,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "0px",
    radiusLg: "0px",
    radiusControl: "0px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "4px 4px 0 #000000",
    shadowMd: "8px 8px 0 #000000",
    shadowLg: "10px 10px 0 #000000",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "90ms",
    durationBase: "180ms",
    durationSlow: "320ms",
    easing: "steps(3, end)",
    easingEnter: "steps(4, end)",
    pressScale: 0.97,
  },
});

export default dos;
