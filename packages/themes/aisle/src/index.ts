import { defineTheme } from "@dsh/core";

/** Aisle. Supermarkets: price tags, shelf strips, barcodes (light only). */
export const aisle = defineTheme({
  meta: {
    id: "aisle",
    name: "Aisle",
    tagline: "Fresh deals in every aisle.",
    description:
      "A supermarket system: badges are price tags with a punched string hole, raised cards sit on a coloured shelf-edge strip, avatars are round SALE stickers, dividers are a barcode, filled cards are a printed weekly-flyer panel with a dotted coupon cut-line, headings are bold poster lettering and progress rolls along like a checkout conveyor belt. Grocer green and offer orange on store white. Built for groceries and delivery, retail promotions, price comparison and food apps.",
    keywords: ["retail", "cheerful", "practical", "bold"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Lalezar&family=Inter:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f2f6f2",
    surface: "#ffffff",
    surfaceAlt: "#e4ece4",
    text: "#162019",
    textMuted: "#445248",
    border: "#cbd8cd",
    borderStrong: "#162019",
    primary: "#0b6e4f",
    onPrimary: "#ffffff",
    accent: "#ff7a00",
    onAccent: "#162019",
    success: "#2e7d32",
    warning: "#8a5900",
    danger: "#c62828",
    info: "#1f5f99",
    onStatus: "#ffffff",
    focus: "#ff7a00",
    overlay: "rgba(22, 32, 25, 0.5)",
  },
  type: {
    fontDisplay: '"Lalezar", "Impact", sans-serif',
    fontBody: '"Inter", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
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
    shadowSm: "0 1px 2px rgba(22,32,25,0.12)",
    shadowMd: "0 8px 18px -10px rgba(22,32,25,0.28)",
    shadowLg: "0 22px 44px -18px rgba(22,32,25,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "90ms",
    durationBase: "180ms",
    durationSlow: "300ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.4, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default aisle;
