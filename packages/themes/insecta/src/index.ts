import { defineTheme } from "@dsh/core";

/** Insecta. Entomology drawers: pinned specimens, hand labels, glass-topped cases (light only). */
export const insecta = defineTheme({
  meta: {
    id: "insecta",
    name: "Insecta",
    tagline: "Pinned, labelled, catalogued.",
    description:
      "An entomology-collection system: raised cards are glass-topped specimen drawers with a mahogany rim and a little brass label holder, filled cards are the cork-and-paper lining with pin holes, avatars are pinned beetles with an iridescent wing case, badges are tiny handwritten specimen labels, dividers are a row of pins, progress is a ruler with a millimetre scale and headings are an old letterpress serif with irregular inking. Beetle green, mahogany and amber on museum paper. Built for natural history, science communication, collectors and archives, and nature education.",
    keywords: ["curious", "scholarly", "meticulous", "antique"],
    fontsHref: "https://fonts.googleapis.com/css2?family=IM+Fell+DW+Pica&family=Cardo:wght@400;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#efeadc",
    surface: "#fbf8ef",
    surfaceAlt: "#e8e0cc",
    text: "#221f17",
    textMuted: "#534c3e",
    border: "#d9cfb7",
    borderStrong: "#5a2e1c",
    primary: "#5a2e1c",
    onPrimary: "#ffffff",
    accent: "#1f6a5a",
    onAccent: "#ffffff",
    success: "#1f5a3c",
    warning: "#8a5a00",
    danger: "#a3302a",
    info: "#3a5a80",
    onStatus: "#ffffff",
    focus: "#1f6a5a",
    overlay: "rgba(34, 31, 23, 0.5)",
  },
  type: {
    fontDisplay: '"IM Fell DW Pica", Georgia, serif',
    fontBody: '"Cardo", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.25,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "3px",
    radiusLg: "6px",
    radiusControl: "3px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(34,31,23,0.12)",
    shadowMd: "0 10px 22px -12px rgba(34,31,23,0.28)",
    shadowLg: "0 24px 48px -22px rgba(34,31,23,0.32)",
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

export default insecta;
