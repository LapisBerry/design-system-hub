import { defineTheme } from "@dsh/core";

/** X-Ray. Radiograph lightbox: backlit film, clips, orientation markers (dark only). */
export const xray = defineTheme({
  meta: {
    id: "xray",
    name: "X-Ray",
    tagline: "Hold it up to the light.",
    description:
      "A radiograph system: raised cards are films on a lightbox with a soft backlight glow and a clip at the top, badges are lead orientation markers, sliders and progress carry a measuring scale, avatars are glowing radiograph rings and the spinner sweeps like a scan. Cold blue-white glow on near-black with a marker yellow, in a precise monospace and a narrow grotesk. Dark only. Built for medical imaging, dental and veterinary tools, inspection and security scanning.",
    keywords: ["medical", "glow", "monochrome", "clinical"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Azeret+Mono:wght@400;500;600;700&family=Roboto+Condensed:ital,wght@0,400;0,500;0,700;1,400&display=swap",
  },
  color: {
    bg: "#05080c",
    surface: "#0c1219",
    surfaceAlt: "#131c26",
    text: "#e6f0f8",
    textMuted: "#9fb2c2",
    border: "#1f2c3a",
    borderStrong: "#cfe6ff",
    primary: "#9fd4ff",
    onPrimary: "#05080c",
    accent: "#ffd34d",
    onAccent: "#05080c",
    success: "#7fe0a6",
    warning: "#ffd34d",
    danger: "#ff7070",
    info: "#9fd4ff",
    onStatus: "#05080c",
    focus: "#ffd34d",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: '"Azeret Mono", ui-monospace, monospace',
    fontBody: '"Roboto Condensed", "Arial Narrow", sans-serif',
    fontMono: '"Azeret Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 500,
    weightDisplay: 600,
    trackingDisplay: "-0.02em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "3px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 0 0 1px rgba(159, 212, 255, 0.08)",
    shadowMd: "0 0 32px -10px rgba(159, 212, 255, 0.28)",
    shadowLg: "0 0 60px -12px rgba(159, 212, 255, 0.36)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 50 },
  motion: {
    durationFast: "100ms",
    durationBase: "220ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    pressScale: 0.98,
  },
});

export default xray;
