import { defineTheme } from "@dsh/core";

/** Lucha. Lucha libre: masked heroes, ring ropes, fight-night posters (light only). */
export const lucha = defineTheme({
  meta: {
    id: "lucha",
    name: "Lucha",
    tagline: "Masks on, ropes taut.",
    description:
      "A lucha-libre system: avatars are wrestling masks with bold eye cut-outs and contrasting trim, raised cards are framed by three ring ropes with turnbuckle pads at the corners, filled cards are fight-poster halftone in two bright inks, buttons slam down with a hard offset, badges are championship belt plates, dividers are a single taut rope, progress is a three-count bar and headings are a shaded, layered poster face. Violet, magenta, electric blue and gold on canvas. Built for events and entertainment, sports bars, games and street food.",
    keywords: ["loud", "theatrical", "heroic", "energetic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Bungee+Shade&family=Barlow+Semi+Condensed:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f6f2ea",
    surface: "#ffffff",
    surfaceAlt: "#ece4d2",
    text: "#1a1530",
    textMuted: "#4d4766",
    border: "#dcd2bc",
    borderStrong: "#1a1530",
    primary: "#7a1fa0",
    onPrimary: "#ffffff",
    accent: "#1d6fd0",
    onAccent: "#ffffff",
    success: "#2f7d34",
    warning: "#8a5a00",
    danger: "#c4122e",
    info: "#1d6fd0",
    onStatus: "#ffffff",
    focus: "#1d6fd0",
    overlay: "rgba(26, 21, 48, 0.5)",
  },
  type: {
    fontDisplay: '"Bungee Shade", system-ui, sans-serif',
    fontBody: '"Barlow Semi Condensed", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.33,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "6px",
    radiusLg: "8px",
    radiusControl: "6px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "2px 2px 0 #1a1530",
    shadowMd: "4px 4px 0 #1a1530",
    shadowLg: "8px 8px 0 #1a1530",
    shadowControl: "2px 2px 0 #1a1530",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "cubic-bezier(0.3, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.3, 1)",
    pressScale: 0.96,
  },
});

export default lucha;
