import { defineTheme } from "@dsh/core";

/** Anaglyph. Red-cyan 3D: offset colour channels, cardboard glasses, pop-out depth (light only). */
export const anaglyph = defineTheme({
  meta: {
    id: "anaglyph",
    name: "Anaglyph",
    tagline: "Put your glasses on.",
    description:
      "A red-cyan anaglyph system: headings and borders are printed twice in offset red and cyan as if the image pops out of the page, raised cards cast doubled shadows, filled cards are dot-screen comics in shifted channels, avatars are cardboard 3D glasses lenses, buttons jump with a red-cyan split on press and dividers are doubled rules. Red, cyan and newsprint white with ink black. Light only. Built for entertainment and film, comics and games, playful launches and youth brands.",
    keywords: ["retro", "optical", "playful", "loud"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Notable&family=Work+Sans:wght@400;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f6f4ef",
    surface: "#ffffff",
    surfaceAlt: "#f1f1f1",
    text: "#121212",
    textMuted: "#595959",
    border: "#d9d9d9",
    borderStrong: "#949494",
    primary: "#121212",
    onPrimary: "#ffffff",
    accent: "#e01e9b",
    onAccent: "#ffffff",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#0a7a8a",
    onStatus: "#ffffff",
    focus: "#e01e9b",
    overlay: "rgba(18, 18, 18, 0.5)",
  },
  type: {
    fontDisplay: "\"Notable\", system-ui, sans-serif",
    fontBody: "\"Work Sans\", system-ui, sans-serif",
    fontMono: "\"Space Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.33,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.04em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0",
    radiusMd: "2px",
    radiusLg: "4px",
    radiusControl: "2px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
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

export default anaglyph;
