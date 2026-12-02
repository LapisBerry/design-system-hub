import { defineTheme } from "@dsh/core";

/** Morpho. Morpho butterflies: iridescent scales, wing borders (dark only). */
export const morpho = defineTheme({
  meta: {
    id: "morpho",
    name: "Morpho",
    tagline: "Blue only from the right angle.",
    description:
      "A morpho-butterfly system: surfaces shimmer with structural iridescence that shifts from electric blue to violet, avatars are wing scales arranged like tiny overlapping tiles, raised cards are edged with the dark wing border and its white eye-spots, dividers are a band of shimmering scales, headings are a delicate high-contrast Japanese-style serif and progress glows like light catching a wing. Electric blue and violet on night forest. Dark only. Built for nature and science, premium beauty, luxury tech and gallery sites.",
    keywords: ["iridescent", "natural", "luminous", "delicate"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Hina+Mincho&family=Figtree:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#0b1020",
    surface: "#121a30",
    surfaceAlt: "#1a2340",
    text: "#eef3ff",
    textMuted: "#a8b4d4",
    border: "#26304f",
    borderStrong: "#56628a",
    primary: "#5ec8ff",
    onPrimary: "#0b1020",
    accent: "#b98cff",
    onAccent: "#0b1020",
    success: "#6fe0a8",
    warning: "#ffd166",
    danger: "#ff7a8a",
    info: "#5ec8ff",
    onStatus: "#0b1020",
    focus: "#b98cff",
    overlay: "rgba(2, 4, 12, 0.8)",
  },
  type: {
    fontDisplay: '"Hina Mincho", Georgia, serif',
    fontBody: '"Figtree", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "16px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 12px 28px -12px rgba(0,0,0,0.85)",
    shadowLg: "0 30px 60px -20px rgba(0,0,0,0.95)",
    shadowControl: "0 0 18px -4px rgba(94,200,255,0.5)",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "180ms",
    durationBase: "340ms",
    durationSlow: "600ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.3, 1)",
    pressScale: 0.98,
  },
});

export default morpho;
