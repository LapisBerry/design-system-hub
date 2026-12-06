import { defineTheme } from "@dsh/core";

/** Ndebele. Ndebele wall painting: thick black outlines, stepped geometry, flat brights (light only). */
export const ndebele = defineTheme({
  meta: {
    id: "ndebele",
    name: "Ndebele",
    tagline: "Outlined in black, filled with joy.",
    description:
      "An Ndebele-inspired painted wall system: raised cards are whitewashed panels framed by thick black outlines with stepped geometric notches, filled cards are bold blocks of flat colour divided by black bands, avatars are stepped diamond motifs, buttons are flat paint with a heavy black outline, badges are small coloured tiles and dividers are a stepped zigzag band. Black, white, sky blue, sun yellow, red and green. Light only. Built for galleries and cultural centres, architecture, bold education and design studios.",
    keywords: ["graphic", "bold", "geometric", "bright"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Bungee+Inline&family=Archivo:wght@400;700&family=JetBrains+Mono&display=swap",
  },
  color: {
    bg: "#f8f6f0",
    surface: "#ffffff",
    surfaceAlt: "#f1f1f1",
    text: "#0e0e0e",
    textMuted: "#565656",
    border: "#d8d8d8",
    borderStrong: "#939393",
    primary: "#0e0e0e",
    onPrimary: "#ffffff",
    accent: "#d02a53",
    onAccent: "#ffffff",
    success: "#1a7a3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#1a5aa8",
    onStatus: "#ffffff",
    focus: "#d02a53",
    overlay: "rgba(14, 14, 14, 0.5)",
  },
  type: {
    fontDisplay: "\"Bungee Inline\", system-ui, sans-serif",
    fontBody: "\"Archivo\", system-ui, sans-serif",
    fontMono: "\"JetBrains Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0",
    radiusMd: "0",
    radiusLg: "0",
    radiusControl: "0",
    borderWidth: "3px",
    borderWidthStrong: "5px",
  },
  elevation: {
    shadowSm: "none",
    shadowMd: "none",
    shadowLg: "none",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "90ms",
    durationBase: "160ms",
    durationSlow: "260ms",
    easing: "cubic-bezier(0.2, 0, 0, 1)",
    easingEnter: "cubic-bezier(0.1, 0.9, 0.2, 1)",
    pressScale: 0.97,
  },
});

export default ndebele;
