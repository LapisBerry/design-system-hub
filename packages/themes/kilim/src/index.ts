import { defineTheme } from "@dsh/core";

/** Kilim. Kilim rugs: stepped diamonds, lozenge borders, wool (light only). */
export const kilim = defineTheme({
  meta: {
    id: "kilim",
    name: "Kilim",
    tagline: "Flat-woven, diamond by diamond.",
    description:
      "A flat-woven rug system: dividers are rows of stepped diamonds, raised cards sit inside a woven lozenge border, buttons and badges have stepped corners like a tapestry weave, avatars are diamond medallions and the progress bar fills with a stepped zigzag. Plum-madder and teal over undyed wool with a chunky slab display. Built for interiors and rug dealers, travel, handmade marketplaces and museums.",
    keywords: ["woven", "geometric", "earthy", "nomadic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Holtwood+One+SC&family=Rosario:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#efe2d6",
    surface: "#fbf5ee",
    surfaceAlt: "#e6d3c1",
    text: "#2a1612",
    textMuted: "#5d4038",
    border: "#d6bca8",
    borderStrong: "#2a1612",
    primary: "#6e2a4f",
    onPrimary: "#ffffff",
    accent: "#2e7d73",
    onAccent: "#ffffff",
    success: "#4b6b2a",
    warning: "#8a5800",
    danger: "#a52a1e",
    info: "#2c4a7a",
    onStatus: "#ffffff",
    focus: "#d9932a",
    overlay: "rgba(42, 22, 18, 0.55)",
  },
  type: {
    fontDisplay: '"Holtwood One SC", Georgia, serif',
    fontBody: '"Rosario", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.22,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "2px",
    radiusLg: "3px",
    radiusControl: "0px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 0 rgba(42,22,18,0.2)",
    shadowMd: "0 10px 20px -12px rgba(42,22,18,0.4)",
    shadowLg: "0 24px 44px -18px rgba(42,22,18,0.45)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "100ms",
    durationBase: "200ms",
    durationSlow: "340ms",
    easing: "steps(4, end)",
    easingEnter: "cubic-bezier(0.3, 1, 0.5, 1)",
    pressScale: 0.97,
  },
});

export default kilim;
