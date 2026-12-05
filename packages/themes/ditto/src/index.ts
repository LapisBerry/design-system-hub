import { defineTheme } from "@dsh/core";

/** Ditto. Spirit duplicator: purple ditto ink, fuzzy copies, hand-cranked sheets (light only). */
export const ditto = defineTheme({
  meta: {
    id: "ditto",
    name: "Ditto",
    tagline: "Still warm from the drum.",
    description:
      "A spirit-duplicator system: every line is printed in that soft purple ditto ink with a slight fuzzy bleed, raised cards are freshly cranked worksheets with a faint purple tint fading towards the bottom where the master ran dry, filled cards carry a ghost of the previous copy, avatars are smudgy purple stamps, buttons have a doubled, slightly offset outline, badges are hand-drawn circles, dividers are a hand-ruled line that wavers and headings are a casual teacher's handwriting. Ditto violet on pale newsprint. Built for teachers and classrooms, worksheets and quizzes, school clubs and nostalgic newsletters.",
    keywords: ["nostalgic", "homemade", "educational", "fuzzy"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Shadows+Into+Light&family=Nunito:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f4f3f6",
    surface: "#fdfcfe",
    surfaceAlt: "#ebe8f0",
    text: "#2c2350",
    textMuted: "#554d78",
    border: "#d8d2e6",
    borderStrong: "#4a3a8a",
    primary: "#4a3a8a",
    onPrimary: "#ffffff",
    accent: "#8a3a7a",
    onAccent: "#ffffff",
    success: "#3f6e4a",
    warning: "#8a5a00",
    danger: "#a8324a",
    info: "#3a58a0",
    onStatus: "#ffffff",
    focus: "#8a3a7a",
    overlay: "rgba(44, 35, 80, 0.5)",
  },
  type: {
    fontDisplay: '"Shadows Into Light", cursive',
    fontBody: '"Nunito", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.08em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "6px",
    borderWidth: "1.5px",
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
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "440ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.35, 1)",
    pressScale: 0.97,
  },
});

export default ditto;
