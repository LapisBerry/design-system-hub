import { defineTheme } from "@dsh/core";

/** Copybook. Penmanship copybooks: guide lines, slant lines, script (light only). */
export const copybook = defineTheme({
  meta: {
    id: "copybook",
    name: "Copybook",
    tagline: "Practise the loops until they flow.",
    description:
      "A penmanship-practice system: filled cards are ruled with ascender, waist and baseline guides crossed by slant lines, big headings are flowing copperplate script, inputs sit on a baseline with a dashed waist line, checks and errors are marked in red ink, dividers are a triple guide line and the focus colour is a corrector's red. Violet school ink and red corrections on pale blue exercise paper. Built for handwriting and language learning, invitations, journaling and literary sites.",
    keywords: ["handwritten", "scholarly", "elegant", "ruled"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Lusitana:wght@400;700&family=Courier+Prime&display=swap",
  },
  color: {
    bg: "#e9f0f4",
    surface: "#fbfdfe",
    surfaceAlt: "#dde6ec",
    text: "#1d1a2a",
    textMuted: "#4b4f5e",
    border: "#c6d2db",
    borderStrong: "#1d1a2a",
    primary: "#4b2a7a",
    onPrimary: "#ffffff",
    accent: "#c2412a",
    onAccent: "#ffffff",
    success: "#2e6b3f",
    warning: "#8a5900",
    danger: "#b3261e",
    info: "#2d4a8a",
    onStatus: "#ffffff",
    focus: "#c2412a",
    overlay: "rgba(29, 26, 42, 0.45)",
  },
  type: {
    fontDisplay: '"Pinyon Script", "Snell Roundhand", cursive',
    fontBody: '"Lusitana", Georgia, serif',
    fontMono: '"Courier Prime", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.28,
    lineHeight: 1.7,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.04em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 1px rgba(29,26,42,0.12)",
    shadowMd: "0 2px 0 rgba(29,26,42,0.06), 0 10px 20px -12px rgba(29,26,42,0.3)",
    shadowLg: "0 24px 44px -18px rgba(29,26,42,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.3, 1)",
    pressScale: 0.98,
  },
});

export default copybook;
