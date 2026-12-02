import { defineTheme } from "@dsh/core";

/** Links. Golf clubs: fairway stripes, argyle, dimpled balls (light only). */
export const links = defineTheme({
  meta: {
    id: "links",
    name: "Links",
    tagline: "Fore, and down the middle.",
    description:
      "A golf-club system: filled cards wear an argyle knit, the page carries the mown stripes of a fairway, avatars are dimpled golf balls, buttons are rounded like a putting green, progress runs toward a flagstick on the hole, badges are score tallies and dividers are a line of tees. Fairway green and argyle sky blue on clubhouse cream. Built for golf and country clubs, sports booking, leisure resorts and scorekeeping apps.",
    keywords: ["sporty", "preppy", "leisurely", "green"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Radley:ital@0;1&family=Lato:wght@400;700;900&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f4f1e4",
    surface: "#fdfcf6",
    surfaceAlt: "#ebe6d4",
    text: "#15241a",
    textMuted: "#47503f",
    border: "#d6cfb8",
    borderStrong: "#15241a",
    primary: "#1f5f3a",
    onPrimary: "#ffffff",
    accent: "#4a7fb0",
    onAccent: "#ffffff",
    success: "#2a6b3e",
    warning: "#8a5900",
    danger: "#b3263b",
    info: "#2f5f86",
    onStatus: "#ffffff",
    focus: "#c2185b",
    overlay: "rgba(21, 36, 26, 0.5)",
  },
  type: {
    fontDisplay: '"Radley", Georgia, serif',
    fontBody: '"Lato", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.26,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "16px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(21,36,26,0.12)",
    shadowMd: "0 10px 22px -12px rgba(21,36,26,0.3)",
    shadowLg: "0 26px 50px -20px rgba(21,36,26,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "460ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 1.1, 0.4, 1)",
    pressScale: 0.97,
  },
});

export default links;
