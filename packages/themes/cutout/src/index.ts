import { defineTheme } from "@dsh/core";

/** Cutout. Paper cut-outs: hand-cut sheets, leaf forms, scissor blobs (light only). */
export const cutout = defineTheme({
  meta: {
    id: "cutout",
    name: "Cutout",
    tagline: "Drawing with scissors.",
    description:
      "A paper cut-out system after the gouache collages of the late modernists: raised cards are hand-cut sheets with slightly irregular corners and a second sheet of colour peeking out behind, filled cards carry a cut seaweed-like leaf form, avatars are scissor-cut blobs, dividers are a strip of cut waves, badges are torn-edge scraps and headings are a chunky, soft-cornered display face. Ultramarine and tangerine on warm paper. Built for art schools, galleries, creative studios and children's publishing.",
    keywords: ["playful", "artistic", "bold", "organic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Londrina+Solid:wght@400;900&family=Nunito+Sans:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fbf7ee",
    surface: "#ffffff",
    surfaceAlt: "#f1ead9",
    text: "#1a1a2e",
    textMuted: "#4a4a5c",
    border: "#e2d9c5",
    borderStrong: "#1a1a2e",
    primary: "#1e40af",
    onPrimary: "#ffffff",
    accent: "#f97316",
    onAccent: "#1a1a2e",
    success: "#15803d",
    warning: "#a16207",
    danger: "#dc2626",
    info: "#1e40af",
    onStatus: "#ffffff",
    focus: "#f97316",
    overlay: "rgba(26, 26, 46, 0.5)",
  },
  type: {
    fontDisplay: '"Londrina Solid", "Arial Black", sans-serif',
    fontBody: '"Nunito Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 900,
    trackingDisplay: "0.01em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "10px",
    radiusMd: "18px",
    radiusLg: "28px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 0 rgba(26,26,46,0.12)",
    shadowMd: "6px 6px 0 -1px #1e40af",
    shadowLg: "10px 10px 0 -2px #f97316",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "360ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.4, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default cutout;
