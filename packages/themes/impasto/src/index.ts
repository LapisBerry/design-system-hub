import { defineTheme } from "@dsh/core";

/** Impasto. Thick oil paint: ridged strokes, paint blobs, canvas (light only). */
export const impasto = defineTheme({
  meta: {
    id: "impasto",
    name: "Impasto",
    tagline: "Lay it on thick.",
    description:
      "A thick-oil-paint system: buttons and badges are loaded brushstrokes with raised ridges catching the light, avatars are blobs of paint squeezed onto a palette, filled cards are primed canvas with a visible weave, headings are heavy fat-face display letters, dividers are a single loaded stroke that runs dry at the end and progress is a palette-knife smear. Ultramarine and cadmium orange on primed linen. Built for art studios and classes, galleries, creative portfolios and craft supplies.",
    keywords: ["painterly", "textured", "expressive", "bold"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Gravitas+One&family=Figtree:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f2ede3",
    surface: "#fbf8f1",
    surfaceAlt: "#e7e0d2",
    text: "#1e1a2a",
    textMuted: "#4f4a5c",
    border: "#d5cdbd",
    borderStrong: "#1e1a2a",
    primary: "#3a2c8c",
    onPrimary: "#ffffff",
    accent: "#f4a261",
    onAccent: "#1e1a2a",
    success: "#2e6b45",
    warning: "#8a5900",
    danger: "#b3263b",
    info: "#2a5d8a",
    onStatus: "#ffffff",
    focus: "#f4a261",
    overlay: "rgba(30, 26, 42, 0.55)",
  },
  type: {
    fontDisplay: '"Gravitas One", "Didot", serif',
    fontBody: '"Figtree", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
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
    shadowSm: "0 1px 2px rgba(30,26,42,0.12)",
    shadowMd: "0 10px 22px -12px rgba(30,26,42,0.3)",
    shadowLg: "0 26px 50px -20px rgba(30,26,42,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "460ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.2, 0.5, 1)",
    pressScale: 0.97,
  },
});

export default impasto;
