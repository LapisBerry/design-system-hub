import { defineTheme } from "@dsh/core";

/** Matryoshka. Nesting dolls: rounded doll shapes, painted aprons, folk florals (light only). */
export const matryoshka = defineTheme({
  meta: {
    id: "matryoshka",
    name: "Matryoshka",
    tagline: "One inside another inside another.",
    description:
      "A nesting-doll system: avatars are matryoshka faces framed by a painted headscarf, raised cards have the rounded shoulders of a doll with a red-and-gold floral apron panel set into the front, filled cards are khokhloma-style berries and leaves on black, buttons are glossy lacquered red with a gold rim, badges nest inside one another in shrinking outlines, dividers are a row of dolls from big to small, progress is dolls lined up in order of size and headings are a bold, folk-flavoured Cyrillic-style display face. Lacquer red, gold, cornflower blue and leaf green on varnished birch. Built for toys and gifts, folk craft, children's books and festive retail.",
    keywords: ["folk", "cheerful", "nested", "handpainted"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Ruslan+Display&family=PT+Sans:wght@400;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f7efe2",
    surface: "#fffaf1",
    surfaceAlt: "#efe2cc",
    text: "#2a1c18",
    textMuted: "#5c4a42",
    border: "#e2cfb2",
    borderStrong: "#a81e22",
    primary: "#b81e3a",
    onPrimary: "#ffffff",
    accent: "#1f5a8a",
    onAccent: "#ffffff",
    success: "#2f6a2a",
    warning: "#8a5a00",
    danger: "#b81e3a",
    info: "#2f5c8a",
    onStatus: "#ffffff",
    focus: "#1f5a8a",
    overlay: "rgba(42, 28, 24, 0.5)",
  },
  type: {
    fontDisplay: '"Ruslan Display", system-ui, sans-serif',
    fontBody: '"PT Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "10px",
    radiusMd: "20px",
    radiusLg: "36px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(42,28,24,0.12)",
    shadowMd: "0 10px 22px -12px rgba(42,28,24,0.28)",
    shadowLg: "0 24px 48px -22px rgba(42,28,24,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "120ms",
    durationBase: "240ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    easingEnter: "cubic-bezier(0.34, 1.7, 0.5, 1)",
    pressScale: 0.92,
  },
});

export default matryoshka;
