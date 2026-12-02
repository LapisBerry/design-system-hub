import { defineTheme } from "@dsh/core";

/** Paint by Numbers. Paint by numbers: outlined regions, printed numbers, half-painted cells (light only). */
export const paintby = defineTheme({
  meta: {
    id: "paintby",
    name: "Paint by Numbers",
    tagline: "Stay inside the lines.",
    description:
      "A paint-by-numbers system: raised cards are outlined regions with tiny printed numbers in their corners, filled cards are half-painted canvases where some cells are coloured in and the rest are still bare outlines, avatars are numbered circles awaiting paint, badges carry a numbered swatch dot, progress is paint filling numbered cells and headings are a friendly, slightly wobbly handwritten face. Leaf green and rose on canvas white. Built for hobby and craft brands, learning platforms, colouring apps and onboarding flows.",
    keywords: ["hobbyist", "friendly", "methodical", "cheerful"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Gaegu:wght@400;700&family=Mulish:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f7f7f2",
    surface: "#ffffff",
    surfaceAlt: "#ecece4",
    text: "#1f2422",
    textMuted: "#50575a",
    border: "#cfd2cb",
    borderStrong: "#3a403e",
    primary: "#24784a",
    onPrimary: "#ffffff",
    accent: "#d0457a",
    onAccent: "#ffffff",
    success: "#2a7a3e",
    warning: "#8a5900",
    danger: "#c0392b",
    info: "#2b6cb0",
    onStatus: "#ffffff",
    focus: "#d0457a",
    overlay: "rgba(31, 36, 34, 0.5)",
  },
  type: {
    fontDisplay: '"Gaegu", "Comic Sans MS", cursive',
    fontBody: '"Mulish", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "0em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "8px",
    radiusLg: "12px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(31,36,34,0.1)",
    shadowMd: "0 8px 18px -10px rgba(31,36,34,0.25)",
    shadowLg: "0 20px 40px -18px rgba(31,36,34,0.3)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "360ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.3, 1.1)",
    pressScale: 0.97,
  },
});

export default paintby;
