import { defineTheme } from "@dsh/core";

/** Tiki. Tiki bar: bamboo frames, carved wood, torchlight (dark only). */
export const tiki = defineTheme({
  meta: {
    id: "tiki",
    name: "Tiki",
    tagline: "Torches lit, drinks on the bamboo.",
    description:
      "A Polynesian-pop tiki-bar system: raised cards are framed in knotted bamboo poles, surfaces carry a carved-wood grain, buttons are chiselled wooden plaques that catch torchlight on hover, avatars are tall carved masks, dividers are a bamboo pole with nodes and the spinner flickers like a torch flame. Torch orange and lagoon teal in a dim bar. Dark only. Built for bars and restaurants, summer events, games and retro hospitality.",
    keywords: ["carved", "warm", "kitsch", "nightlife"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Kavoon&family=Palanquin:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#1a120c",
    surface: "#241a12",
    surfaceAlt: "#2f2218",
    text: "#f5e7cf",
    textMuted: "#c2ab8a",
    border: "#43321f",
    borderStrong: "#e8a33d",
    primary: "#f07b2a",
    onPrimary: "#1a120c",
    accent: "#2ec4b6",
    onAccent: "#1a120c",
    success: "#9ccc65",
    warning: "#f6c344",
    danger: "#ff5e4a",
    info: "#5fc8e8",
    onStatus: "#1a120c",
    focus: "#f6c344",
    overlay: "rgba(10, 5, 0, 0.75)",
  },
  type: {
    fontDisplay: '"Kavoon", "Cooper Black", serif',
    fontBody: '"Palanquin", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.05em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "8px",
    radiusLg: "12px",
    radiusControl: "6px",
    borderWidth: "1px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 10px 22px -10px rgba(0,0,0,0.85)",
    shadowLg: "0 26px 50px -18px rgba(0,0,0,0.95)",
    shadowControl: "inset 0 -3px 0 rgba(0,0,0,0.35)",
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

export default tiki;
