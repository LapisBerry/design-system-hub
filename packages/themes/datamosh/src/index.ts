import { defineTheme } from "@dsh/core";

/** Datamosh. Datamosh glitch: RGB split, smeared blocks, sliced frames (dark only). */
export const datamosh = defineTheme({
  meta: {
    id: "datamosh",
    name: "Datamosh",
    tagline: "Compression is a creative choice.",
    description:
      "A glitch-art system: headings carry a red and cyan channel split that jitters on hover, raised cards are sliced into horizontally offset bands, filled cards smear into macroblock compression squares, avatars are pixel-sorted gradients, dividers are a torn scanline with a misaligned segment, progress stutters in uneven blocks and buttons tear sideways when pressed. Signal red, cyan and lime on dead black. Dark only. Built for music and video art, creative agencies, game studios and experimental launches.",
    keywords: ["chaotic", "digital", "edgy", "experimental"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Rubik+Glitch&family=Space+Grotesk:wght@400;500;600&family=Fira+Code&display=swap",
  },
  color: {
    bg: "#09090b",
    surface: "#121216",
    surfaceAlt: "#1a1a20",
    text: "#f4f4f6",
    textMuted: "#b4b4be",
    border: "#2a2a33",
    borderStrong: "#5c5c6a",
    primary: "#00e5ff",
    onPrimary: "#09090b",
    accent: "#ff2e63",
    onAccent: "#09090b",
    success: "#b8ff3c",
    warning: "#ffd23c",
    danger: "#ff2e63",
    info: "#00e5ff",
    onStatus: "#09090b",
    focus: "#b8ff3c",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Rubik Glitch", system-ui, sans-serif',
    fontBody: '"Space Grotesk", system-ui, sans-serif',
    fontMono: '"Fira Code", ui-monospace, monospace',
    baseSize: 15,
    scaleRatio: 1.3,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.18em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "0px",
    radiusLg: "0px",
    radiusControl: "0px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.5)",
    shadowMd: "0 10px 22px -12px rgba(0,0,0,0.8)",
    shadowLg: "0 24px 48px -22px rgba(0,0,0,0.9)",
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

export default datamosh;
