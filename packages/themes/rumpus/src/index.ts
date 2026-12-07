import { defineTheme } from "@dsh/core";

/** Rumpus. Playroom foam: interlocking puzzle mats, soft blocks, chunky primaries (light only). */
export const rumpus = defineTheme({
  meta: {
    id: "rumpus",
    name: "Rumpus",
    tagline: "Room to tumble.",
    description:
      "A playroom system: the page is a floor of interlocking foam puzzle mats, raised cards are soft foam blocks with rounded edges and a jigsaw tab along the top, filled cards are a mat tile in a bright primary, avatars are soft balls, buttons are squishy foam, badges are alphabet tiles and dividers are a row of puzzle-mat teeth. Primary red, sky blue, sunshine yellow and grass green. Light only. Built for nurseries and preschools, kids' apps, toy brands and family services.",
    keywords: ["playful", "soft", "bright", "childlike"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Jua&family=Nunito:wght@400;700&family=Azeret+Mono&display=swap",
  },
  color: {
    bg: "#f2f6fa",
    surface: "#ffffff",
    surfaceAlt: "#f1f2f3",
    text: "#1a2030",
    textMuted: "#5f636e",
    border: "#dadbde",
    borderStrong: "#989ba2",
    primary: "#d2342a",
    onPrimary: "#ffffff",
    accent: "#2ac7e0",
    onAccent: "#111111",
    success: "#2a7a2a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#2ac7e0",
    overlay: "rgba(26, 32, 48, 0.5)",
  },
  type: {
    fontDisplay: "\"Jua\", system-ui, sans-serif",
    fontBody: "\"Nunito\", system-ui, sans-serif",
    fontMono: "\"Azeret Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.33,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0",
    trackingLabel: "0.04em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "10px",
    radiusMd: "16px",
    radiusLg: "24px",
    radiusControl: "14px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(26,32,48,0.12)",
    shadowMd: "0 8px 20px -10px rgba(26,32,48,0.28)",
    shadowLg: "0 22px 44px -20px rgba(26,32,48,0.34)",
    shadowControl: "none",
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

export default rumpus;
