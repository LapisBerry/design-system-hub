import { defineTheme } from "@dsh/core";

/** Corten. Weathering steel: rust bloom, laser-cut perforations, welded seams (light only). */
export const corten = defineTheme({
  meta: {
    id: "corten",
    name: "Corten",
    tagline: "Rust is the finish.",
    description:
      "A weathering-steel system: raised cards are corten plates with a deep rust bloom and slightly darker streaks running down from the top, filled cards are a laser-cut perforated screen of tiny circles, avatars are rusted discs with a cut-out initial, buttons are raw rust with a welded seam along the bottom, badges are plasma-cut tags, dividers are a seam weld bead, progress is steel weathering from grey to rust and headings are a condensed, sign-cut industrial sans. Rust orange and steel blue-grey on concrete. Built for architecture and landscaping, outdoor brands, urban regeneration and industrial design.",
    keywords: ["industrial", "raw", "durable", "architectural"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Stick+No+Bills:wght@500;600;700&family=Archivo:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#e2e4e6",
    surface: "#f4f3f1",
    surfaceAlt: "#dad7d2",
    text: "#1f1c1a",
    textMuted: "#4f4a46",
    border: "#c4bfb8",
    borderStrong: "#3a3532",
    primary: "#8a3a12",
    onPrimary: "#ffffff",
    accent: "#3a5a6a",
    onAccent: "#ffffff",
    success: "#4b6b32",
    warning: "#8a5a00",
    danger: "#a8302a",
    info: "#345e86",
    onStatus: "#ffffff",
    focus: "#8a3a12",
    overlay: "rgba(31, 28, 26, 0.5)",
  },
  type: {
    fontDisplay: '"Stick No Bills", system-ui, sans-serif',
    fontBody: '"Archivo", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 600,
    trackingDisplay: "0.04em",
    trackingLabel: "0.16em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "2px",
    radiusLg: "3px",
    radiusControl: "2px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "none",
    shadowMd: "none",
    shadowLg: "none",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "100ms",
    durationBase: "200ms",
    durationSlow: "340ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.1, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default corten;
