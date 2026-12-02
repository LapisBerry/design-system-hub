import { defineTheme } from "@dsh/core";

/** Pinball. Pinball: pop bumpers, chrome rails, lit inserts (dark only). */
export const pinball = defineTheme({
  meta: {
    id: "pinball",
    name: "Pinball",
    tagline: "Multiball. Light it up.",
    description:
      "A pinball-machine system: avatars are pop bumpers with a coloured cap and chrome skirt that light up on hover, raised cards are framed by chrome rails, badges are arrow-shaped playfield inserts that glow, buttons flash like lit targets, the spinner is a spinning target bar and every press gives a little tilt shake. Insert red and lamp yellow on a navy backglass. Dark only. Built for games, arcades and bars, event sites and fun leaderboards.",
    keywords: ["arcade", "flashy", "chrome", "playful"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Racing+Sans+One&family=Rajdhani:wght@500;600;700&family=Space+Mono:wght@400;700&display=swap",
  },
  color: {
    bg: "#0b1220",
    surface: "#111b30",
    surfaceAlt: "#182540",
    text: "#f1f5ff",
    textMuted: "#a9b6d6",
    border: "#2a3a60",
    borderStrong: "#ffd400",
    primary: "#ff3b3b",
    onPrimary: "#0b1220",
    accent: "#ffd400",
    onAccent: "#0b1220",
    success: "#3ef07a",
    warning: "#ffd400",
    danger: "#ff5a5a",
    info: "#3ec7ff",
    onStatus: "#0b1220",
    focus: "#3ec7ff",
    overlay: "rgba(0, 4, 12, 0.78)",
  },
  type: {
    fontDisplay: '"Racing Sans One", "Impact", sans-serif',
    fontBody: '"Rajdhani", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.28,
    lineHeight: 1.45,
    weightBody: 500,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "16px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 10px 24px -10px rgba(0,0,0,0.85)",
    shadowLg: "0 28px 56px -20px rgba(0,0,0,0.95)",
    shadowControl: "0 0 14px -4px rgba(255,59,59,0.6)",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 50 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "300ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.6, 0.4, 1)",
    pressScale: 0.95,
  },
});

export default pinball;
