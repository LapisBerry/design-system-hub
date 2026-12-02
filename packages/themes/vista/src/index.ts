import { defineTheme } from "@dsh/core";

/** Vista. Park posters: sunset bands, layered ridges, pine silhouettes (light only). */
export const vista = defineTheme({
  meta: {
    id: "vista",
    name: "Vista",
    tagline: "See America the long way.",
    description:
      "A national-park poster system after the screen-printed travel posters of the 1930s: raised cards have a poster frame with a sky band of flat sunset stripes and a layered mountain ridge, filled cards carry a pine-forest silhouette along the bottom, avatars are a low sun over a peak, dividers are a ridge line, badges are wooden trail markers and headings are a sturdy, friendly slab. Lake teal and sunset vermilion on parchment. Built for parks and trails, outdoor gear, travel guides and tourism boards.",
    keywords: ["adventurous", "nostalgic", "flat", "outdoorsy"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Kelly+Slab&family=Source+Sans+3:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f4e8d0",
    surface: "#fbf4e4",
    surfaceAlt: "#ead9b8",
    text: "#1f2a28",
    textMuted: "#4c5450",
    border: "#d9c6a0",
    borderStrong: "#1f4e4a",
    primary: "#1f4e4a",
    onPrimary: "#ffffff",
    accent: "#d1603d",
    onAccent: "#1f1a14",
    success: "#3f6b2f",
    warning: "#8a5a00",
    danger: "#b23a26",
    info: "#1f4e4a",
    onStatus: "#ffffff",
    focus: "#d1603d",
    overlay: "rgba(31, 42, 40, 0.55)",
  },
  type: {
    fontDisplay: '"Kelly Slab", Rockwell, serif',
    fontBody: '"Source Sans 3", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(31,42,40,0.15)",
    shadowMd: "0 10px 20px -10px rgba(31,42,40,0.35)",
    shadowLg: "0 24px 48px -20px rgba(31,42,40,0.4)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "360ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.3, 1.05)",
    pressScale: 0.97,
  },
});

export default vista;
