import { defineTheme } from "@dsh/core";

/** Morse. Telegraph offices: Morse dividers, ticker tape, keys (light only). */
export const morse = defineTheme({
  meta: {
    id: "morse",
    name: "Morse",
    tagline: "Dot dot dash. Message received.",
    description:
      "A telegraph-office system: dividers spell out a line of Morse code in dots and dashes, progress is a strip of ticker tape punched as it feeds, raised cards are telegram forms with a printed header band, avatars are the black knobs of a telegraph key in a brass collar, badges are pasted strips of tape and the spinner blinks like a signal lamp. Brass brown and signal blue on telegram buff. Built for messaging and notifications, historical archives, puzzle games and communications brands.",
    keywords: ["telegraphic", "mechanical", "vintage", "coded"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Major+Mono+Display&family=Overpass:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#efe9dc",
    surface: "#faf6ec",
    surfaceAlt: "#e4dccb",
    text: "#1f1a12",
    textMuted: "#51483a",
    border: "#d0c5ad",
    borderStrong: "#1f1a12",
    primary: "#6b4f1d",
    onPrimary: "#ffffff",
    accent: "#1e6b8a",
    onAccent: "#ffffff",
    success: "#3d6b3a",
    warning: "#8a5900",
    danger: "#a3261b",
    info: "#1e6b8a",
    onStatus: "#ffffff",
    focus: "#1e6b8a",
    overlay: "rgba(31, 26, 18, 0.55)",
  },
  type: {
    fontDisplay: '"Major Mono Display", "Courier New", monospace',
    fontBody: '"Overpass", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 1px rgba(31,26,18,0.15)",
    shadowMd: "0 8px 18px -10px rgba(31,26,18,0.3)",
    shadowLg: "0 22px 40px -16px rgba(31,26,18,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "steps(4, end)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default morse;
