import { defineTheme } from "@dsh/core";

/** Loom. Weaving: basketweave, fringed warps, over-under threads (light only). */
export const loom = defineTheme({
  meta: {
    id: "loom",
    name: "Loom",
    tagline: "Over, under, over again.",
    description:
      "A hand-weaving system: raised cards are woven panels with a fringe of loose warp threads along the bottom edge, filled cards are a tight over-under basketweave of two coloured yarns, avatars are woven roundels, dividers are a single weft thread passing over and under the warps, progress is cloth being woven across the loom, badges are stitched labels and headings are a warm, crafted text serif. Plum and indigo yarn on undyed wool. Built for textile makers, craft marketplaces, fashion and slow-made goods.",
    keywords: ["handmade", "tactile", "warm", "patient"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Faustina:wght@500;600;700&family=Work+Sans:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f4efe4",
    surface: "#fbf8f1",
    surfaceAlt: "#ebe3d3",
    text: "#2a2228",
    textMuted: "#5a4e56",
    border: "#d8cdbb",
    borderStrong: "#7c3a5a",
    primary: "#7c3a5a",
    onPrimary: "#ffffff",
    accent: "#4f6b8c",
    onAccent: "#ffffff",
    success: "#3f6b3a",
    warning: "#8a5a00",
    danger: "#a8302a",
    info: "#4f6b8c",
    onStatus: "#ffffff",
    focus: "#4f6b8c",
    overlay: "rgba(42, 34, 40, 0.5)",
  },
  type: {
    fontDisplay: '"Faustina", Georgia, serif',
    fontBody: '"Work Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 600,
    trackingDisplay: "0em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(42,34,40,0.1)",
    shadowMd: "0 10px 22px -12px rgba(42,34,40,0.28)",
    shadowLg: "0 24px 48px -22px rgba(42,34,40,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 52 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "440ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.35, 1)",
    pressScale: 0.97,
  },
});

export default loom;
