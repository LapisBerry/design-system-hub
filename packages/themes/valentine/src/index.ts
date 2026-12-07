import { defineTheme } from "@dsh/core";

/** Valentine. Valentine's cards: paper lace doilies, foil hearts, candy conversation hearts (light only). */
export const valentine = defineTheme({
  meta: {
    id: "valentine",
    name: "Valentine",
    tagline: "Be mine.",
    description:
      "A valentine system: the page is scattered with tiny foil hearts, raised cards sit on a paper lace doily edge, filled cards are a big red heart box with a satin sheen, avatars are candy conversation hearts, buttons are glossy cherry red, badges are little sweet-message hearts and dividers are a row of linked hearts. Cherry red, blush pink, doily white and foil gold. Light only. Built for gifting, florists and chocolatiers, dating apps and seasonal campaigns.",
    keywords: ["romantic", "sweet", "festive", "warm"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Lumanosimo&family=DM+Sans:wght@400;700&family=DM+Mono&display=swap",
  },
  color: {
    bg: "#fdf0f2",
    surface: "#fffbfc",
    surfaceAlt: "#f2edee",
    text: "#2e1018",
    textMuted: "#5e4048",
    border: "#ded5d8",
    borderStrong: "#a19195",
    primary: "#c0122e",
    onPrimary: "#ffffff",
    accent: "#f08aa8",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#f08aa8",
    overlay: "rgba(46, 16, 24, 0.5)",
  },
  type: {
    fontDisplay: "\"Lumanosimo\", cursive",
    fontBody: "\"DM Sans\", system-ui, sans-serif",
    fontMono: "\"DM Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.33,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.06em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "14px",
    radiusLg: "22px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(46,16,24,0.12)",
    shadowMd: "0 8px 20px -10px rgba(46,16,24,0.28)",
    shadowLg: "0 22px 44px -20px rgba(46,16,24,0.34)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "380ms",
    easing: "cubic-bezier(0.5, 1.4, 0.5, 1)",
    easingEnter: "cubic-bezier(0.3, 1.5, 0.5, 1)",
    pressScale: 0.95,
  },
});

export default valentine;
