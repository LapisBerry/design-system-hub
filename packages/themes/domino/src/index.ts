import { defineTheme } from "@dsh/core";

/** Domino. Domino tables: ivory tiles, pips, green baize (dark only). */
export const domino = defineTheme({
  meta: {
    id: "domino",
    name: "Domino",
    tagline: "Knock on the table. Pass.",
    description:
      "A domino-table system: avatars are ivory domino tiles split by a centre bar with pips, raised cards are black lacquered tiles with a brass spinner pin, filled cards are the green baize of the table, badges are half-tiles, dividers are a run of pips laid end to end and progress lays tiles down one by one. Ivory and spot red on baize green. Dark only. Built for game nights and board-game cafés, community clubs, scorekeeping and puzzle apps.",
    keywords: ["gaming", "tactile", "social", "classic"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Staatliches&family=Hanken+Grotesk:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#0f2a1f",
    surface: "#163627",
    surfaceAlt: "#1d4231",
    text: "#f4efe2",
    textMuted: "#b9c7bd",
    border: "#2c5340",
    borderStrong: "#8fa898",
    primary: "#f4efe2",
    onPrimary: "#0f2a1f",
    accent: "#e53935",
    onAccent: "#ffffff",
    success: "#7fd18a",
    warning: "#f2cf73",
    danger: "#ff8a80",
    info: "#8ab8ff",
    onStatus: "#0f2a1f",
    focus: "#e53935",
    overlay: "rgba(4, 14, 10, 0.75)",
  },
  type: {
    fontDisplay: '"Staatliches", "Impact", sans-serif',
    fontBody: '"Hanken Grotesk", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.04em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "8px",
    radiusLg: "12px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.5)",
    shadowMd: "0 3px 0 #08150f, 0 12px 24px -10px rgba(0,0,0,0.8)",
    shadowLg: "0 5px 0 #08150f, 0 30px 60px -20px rgba(0,0,0,0.9)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "100ms",
    durationBase: "200ms",
    durationSlow: "340ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.2, 0.4, 1)",
    pressScale: 0.96,
  },
});

export default domino;
