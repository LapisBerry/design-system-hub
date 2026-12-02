import { defineTheme } from "@dsh/core";

/** Cloisonne. Cloisonné enamel: gold wire cells, glossy enamel (light only). */
export const cloisonne = defineTheme({
  meta: {
    id: "cloisonne",
    name: "Cloisonne",
    tagline: "Enamel poured between gold wire.",
    description:
      "A cloisonné-enamel system: every surface is divided by fine raised gold wire into cells of glossy enamel, avatars are enamel medallions with a wire-traced cloud motif, raised cards are framed in a gold-wire border with polished enamel corners, dividers are a twisted gold wire, headings are refined engraved small caps, badges are little enamel pins and progress glows like fired glass. Cobalt and jade on porcelain. Built for crafts and jewellery, museums, luxury gifts and cultural brands.",
    keywords: ["ornamental", "glossy", "crafted", "luxurious"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Spectral+SC:wght@400;500;700&family=Spectral:ital,wght@0,400;0,500;1,400&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f6f1e4",
    surface: "#fffbf2",
    surfaceAlt: "#ece4d0",
    text: "#1c1f2a",
    textMuted: "#4a4d5a",
    border: "#d6cdb6",
    borderStrong: "#1c1f2a",
    primary: "#1f3fa6",
    onPrimary: "#ffffff",
    accent: "#2fa08c",
    onAccent: "#ffffff",
    success: "#2e7d4f",
    warning: "#8a5900",
    danger: "#b3261e",
    info: "#1f3fa6",
    onStatus: "#ffffff",
    focus: "#c9a227",
    overlay: "rgba(28, 31, 42, 0.55)",
  },
  type: {
    fontDisplay: '"Spectral SC", Georgia, serif',
    fontBody: '"Spectral", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.26,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 500,
    trackingDisplay: "0.02em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(28,31,42,0.12)",
    shadowMd: "0 10px 22px -12px rgba(28,31,42,0.3)",
    shadowLg: "0 26px 50px -20px rgba(28,31,42,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "160ms",
    durationBase: "300ms",
    durationSlow: "520ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.3, 1)",
    pressScale: 0.98,
  },
});

export default cloisonne;
