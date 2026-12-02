import { defineTheme } from "@dsh/core";

/** Corduroy. 70s corduroy: ribbed wales, elbow patches, topstitching (light only). */
export const corduroy = defineTheme({
  meta: {
    id: "corduroy",
    name: "Corduroy",
    tagline: "Soft wale, warm afternoon.",
    description:
      "A seventies-corduroy system: filled cards are ribbed with soft corduroy wales that catch the light, avatars are oval elbow patches with a running stitch, raised cards are edged with topstitching, dividers are a stitched seam, buttons are plump and rounded like a padded collar, headings are a soft, chunky retro serif and progress is a ribbed band. Rust and denim blue on oatmeal. Built for apparel and outdoor brands, cafés, vintage shops and cosy lifestyle apps.",
    keywords: ["seventies", "cosy", "textured", "warm"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Caprasimo&family=Rubik:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#efe3cf",
    surface: "#f9f1e3",
    surfaceAlt: "#e5d5ba",
    text: "#2a1d14",
    textMuted: "#5a4636",
    border: "#d3bf9e",
    borderStrong: "#2a1d14",
    primary: "#8a4b1f",
    onPrimary: "#ffffff",
    accent: "#3e5c8a",
    onAccent: "#ffffff",
    success: "#4a6b35",
    warning: "#8a5900",
    danger: "#a3261b",
    info: "#3e5c8a",
    onStatus: "#ffffff",
    focus: "#d08c3a",
    overlay: "rgba(42, 29, 20, 0.55)",
  },
  type: {
    fontDisplay: '"Caprasimo", "Cooper Black", serif',
    fontBody: '"Rubik", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "16px",
    radiusLg: "24px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(42,29,20,0.12)",
    shadowMd: "0 10px 22px -12px rgba(42,29,20,0.3)",
    shadowLg: "0 26px 50px -20px rgba(42,29,20,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "160ms",
    durationBase: "300ms",
    durationSlow: "520ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.2, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default corduroy;
