import { defineTheme } from "@dsh/core";

/** Steamer. Dim sum: bamboo steamer baskets, woven lids, steam (light only). */
export const steamer = defineTheme({
  meta: {
    id: "steamer",
    name: "Steamer",
    tagline: "Lift the lid, let it breathe.",
    description:
      "A dim-sum system: raised cards are bamboo steamer baskets with a woven lid band and a bound rim, avatars are round steamers seen from above with a spiral weave, filled cards carry a lattice of paper liner holes, the spinner is a curl of rising steam, dividers are a bamboo binding strip, badges are little order chits and headings are a lively brush script. Bamboo gold and chilli red on rice-paper cream. Built for dim sum and noodle houses, tea rooms, food markets and recipe sites.",
    keywords: ["warm", "communal", "crafted", "steamy"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&family=Noto+Sans+SC:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f7f0e1",
    surface: "#fffaf0",
    surfaceAlt: "#efe3c8",
    text: "#2d2418",
    textMuted: "#605240",
    border: "#e3d3b2",
    borderStrong: "#8a6a2c",
    primary: "#b3261e",
    onPrimary: "#ffffff",
    accent: "#6b7a2a",
    onAccent: "#ffffff",
    success: "#4f7a32",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#3d6585",
    onStatus: "#ffffff",
    focus: "#b3261e",
    overlay: "rgba(45, 36, 24, 0.5)",
  },
  type: {
    fontDisplay: '"Ma Shan Zheng", cursive',
    fontBody: '"Noto Sans SC", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 500,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.12em",
    labelCase: "none",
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
    shadowSm: "0 1px 2px rgba(45,36,24,0.12)",
    shadowMd: "0 10px 22px -12px rgba(45,36,24,0.28)",
    shadowLg: "0 24px 48px -22px rgba(45,36,24,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "440ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.35, 1)",
    pressScale: 0.97,
  },
});

export default steamer;
