import { defineTheme } from "@dsh/core";

/** Pop-Up. Pop-up books: folding tabs, pull tabs, paper engineering that stands up (light only). */
export const popup = defineTheme({
  meta: {
    id: "popup",
    name: "Pop-Up",
    tagline: "Open here. Watch it stand.",
    description:
      "A pop-up book system: raised cards stand up off the page on folded paper hinges with a crease down the gutter, filled cards are layered scenery flats stepping back in depth, buttons are pull tabs with a printed arrow, avatars are round wheel volvelles, badges are little flaps, the switch slides like a paper lever and dialogs unfold from the spine. Bright storybook primaries on thick card stock. Light only. Built for children's books and education, interactive storytelling, museums and playful onboarding.",
    keywords: ["playful", "tactile", "layered", "storybook"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Joti+One&family=Lemonada:wght@400;700&family=Kode+Mono&display=swap",
  },
  color: {
    bg: "#f3f0e6",
    surface: "#fffaf0",
    surfaceAlt: "#f2ede3",
    text: "#24201a",
    textMuted: "#66615a",
    border: "#dcd7ce",
    borderStrong: "#9c9890",
    primary: "#d2382e",
    onPrimary: "#ffffff",
    accent: "#6a3ab0",
    onAccent: "#ffffff",
    success: "#2e7a3a",
    warning: "#9a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#6a3ab0",
    overlay: "rgba(36, 32, 26, 0.5)",
  },
  type: {
    fontDisplay: "\"Joti One\", system-ui, sans-serif",
    fontBody: "\"Lemonada\", system-ui, sans-serif",
    fontMono: "\"Kode Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.04em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "6px",
    radiusLg: "8px",
    radiusControl: "4px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "2px 2px 0 #24201a",
    shadowMd: "4px 4px 0 #24201a",
    shadowLg: "8px 8px 0 #24201a",
    shadowControl: "2px 2px 0 #24201a",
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

export default popup;
