import { defineTheme } from "@dsh/core";

/** Cereal. Breakfast cereal boxes: bursting bowls, milk splashes, prize starbursts (light only). */
export const cereal = defineTheme({
  meta: {
    id: "cereal",
    name: "Cereal",
    tagline: "Part of a complete breakfast.",
    description:
      "A cereal-box system: raised cards are box fronts with a thick coloured border and a 'free prize inside' starburst, filled cards are a bowl of rings and loops floating in a milk splash, avatars are glossy cereal loops, buttons are chunky and bouncy with a white outline, badges are nutrition flags and dividers are a row of scattered loops. Sunny yellow, berry red and milk white with a blue spoon. Light only. Built for kids' products, food brands, playful marketing pages and morning-routine apps.",
    keywords: ["cheerful", "loud", "playful", "breakfast"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Freckle+Face&family=Nunito:wght@400;700&family=Kode+Mono&display=swap",
  },
  color: {
    bg: "#fff6d6",
    surface: "#fffdf4",
    surfaceAlt: "#f2efe6",
    text: "#24160c",
    textMuted: "#665b52",
    border: "#dcd8cf",
    borderStrong: "#9c958c",
    primary: "#d42a2a",
    onPrimary: "#ffffff",
    accent: "#1f33d0",
    onAccent: "#ffffff",
    success: "#2a7a2a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#1f33d0",
    overlay: "rgba(36, 22, 12, 0.5)",
  },
  type: {
    fontDisplay: "\"Freckle Face\", system-ui, sans-serif",
    fontBody: "\"Nunito\", system-ui, sans-serif",
    fontMono: "\"Kode Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.33,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.04em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "14px",
    radiusLg: "22px",
    radiusControl: "999px",
    borderWidth: "3px",
    borderWidthStrong: "4px",
  },
  elevation: {
    shadowSm: "2px 2px 0 #24160c",
    shadowMd: "4px 4px 0 #24160c",
    shadowLg: "8px 8px 0 #24160c",
    shadowControl: "2px 2px 0 #24160c",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "440ms",
    easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    easingEnter: "cubic-bezier(0.34, 1.7, 0.5, 1)",
    pressScale: 0.94,
  },
});

export default cereal;
