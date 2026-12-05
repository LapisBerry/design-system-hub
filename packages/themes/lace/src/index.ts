import { defineTheme } from "@dsh/core";

/** Lace. Bobbin lace: scalloped edges, pierced eyelets, doilies (light only). */
export const lace = defineTheme({
  meta: {
    id: "lace",
    name: "Lace",
    tagline: "Scalloped, pierced and pinned.",
    description:
      "A bobbin-lace system: raised cards end in a scalloped lace edge with a row of pierced eyelets, filled cards carry a fine net ground, avatars are round doilies with a picot border, dividers are a scalloped trim, badges are little lace tabs and headings are a flowing copperplate script. Ecru thread and dusty rose on a blush ground. Built for weddings and bridal, lingerie and fine fashion, tearooms and gift shops.",
    keywords: ["delicate", "romantic", "ornate", "soft"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Parisienne&family=Lora:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f8efec",
    surface: "#fffaf8",
    surfaceAlt: "#f1e2de",
    text: "#3a2a2e",
    textMuted: "#6a565b",
    border: "#e6d2cd",
    borderStrong: "#9b4d5f",
    primary: "#9b4d5f",
    onPrimary: "#ffffff",
    accent: "#6f7f6a",
    onAccent: "#ffffff",
    success: "#4c7a4e",
    warning: "#8a5a00",
    danger: "#b0343a",
    info: "#5a6f8f",
    onStatus: "#ffffff",
    focus: "#9b4d5f",
    overlay: "rgba(58, 42, 46, 0.5)",
  },
  type: {
    fontDisplay: '"Parisienne", cursive',
    fontBody: '"Lora", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.28,
    lineHeight: 1.65,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.16em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "18px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "1.5px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(58,42,46,0.12)",
    shadowMd: "0 10px 22px -12px rgba(58,42,46,0.28)",
    shadowLg: "0 24px 48px -22px rgba(58,42,46,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "200ms",
    durationBase: "380ms",
    durationSlow: "640ms",
    easing: "cubic-bezier(0.45, 0, 0.25, 1)",
    easingEnter: "cubic-bezier(0.22, 0.8, 0.3, 1)",
    pressScale: 0.99,
  },
});

export default lace;
