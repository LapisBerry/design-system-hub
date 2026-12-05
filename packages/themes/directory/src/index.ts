import { defineTheme } from "@dsh/core";

/** Directory. Lobby letterboard: black ribbed felt, white push-in letters, brass frame (dark only). */
export const directory = defineTheme({
  meta: {
    id: "directory",
    name: "Directory",
    tagline: "Suite 400, take the lift.",
    description:
      "A lobby-directory system: raised cards are black ribbed-felt letterboards inside a thin brass frame, filled cards show the fine horizontal felt grooves on their own, avatars are square push-in letter tiles, buttons are polished brass plates ringed in felt, badges are floor numbers in a brass plate, tabs slide like letters along a groove, dividers are a single empty felt groove, progress is a row of letters being pushed in and headings are a tidy semi-condensed sans in caps. Felt black, plastic white and lobby brass. Dark only. Built for office and building portals, events and venues, wayfinding, and minimalist dashboards.",
    keywords: ["architectural", "orderly", "retro", "tactile"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Sofia+Sans+Semi+Condensed:wght@400;600;800&family=Sofia+Sans:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#141416",
    surface: "#1d1d20",
    surfaceAlt: "#26262a",
    text: "#f1efe9",
    textMuted: "#bab7b0",
    border: "#34343a",
    borderStrong: "#6f6c66",
    primary: "#d4ae58",
    onPrimary: "#141416",
    accent: "#ece8de",
    onAccent: "#141416",
    success: "#8fcf9a",
    warning: "#e8c060",
    danger: "#ff8a80",
    info: "#8ab4ea",
    onStatus: "#141416",
    focus: "#d4ae58",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Sofia Sans Semi Condensed", "Arial Narrow", sans-serif',
    fontBody: '"Sofia Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 15,
    scaleRatio: 1.22,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 800,
    trackingDisplay: "0.12em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "3px",
    radiusLg: "4px",
    radiusControl: "2px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "none",
    shadowMd: "none",
    shadowLg: "none",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "100ms",
    durationBase: "200ms",
    durationSlow: "340ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.1, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default directory;
