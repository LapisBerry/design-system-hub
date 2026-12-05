import { defineTheme } from "@dsh/core";

/** Pinwheel. Paper pinwheels: spinning four-blade vanes, striped sticks, fairground colour (light only). */
export const pinwheel = defineTheme({
  meta: {
    id: "pinwheel",
    name: "Pinwheel",
    tagline: "Blow and watch it go.",
    description:
      "A paper-pinwheel system: avatars are four-bladed pinwheels with a pin at the centre that spin on hover, raised cards carry a small pinwheel tucked into the top corner on a striped stick, filled cards are a repeating field of folded paper vanes, buttons have a folded corner, badges are half-turn swirls, dividers are a striped candy stick, the spinner is a spinning pinwheel, progress is a row of vanes filling with colour and headings are a fat, playful display face with a curly bounce. Magenta, leaf green, lemon and violet on fairground white. Built for kids and families, fairs and f\u00eates, playful product launches and birthday brands.",
    keywords: ["whimsical", "spinning", "cheerful", "childlike"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Spicy+Rice&family=Fredoka:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fdf8f4",
    surface: "#ffffff",
    surfaceAlt: "#f8ece2",
    text: "#2a2030",
    textMuted: "#5c5062",
    border: "#efdcd0",
    borderStrong: "#c4304a",
    primary: "#b0286a",
    onPrimary: "#ffffff",
    accent: "#1a7a3e",
    onAccent: "#ffffff",
    success: "#2f7a3a",
    warning: "#8a5a00",
    danger: "#b8302a",
    info: "#3a5aa8",
    onStatus: "#ffffff",
    focus: "#b0286a",
    overlay: "rgba(42, 32, 48, 0.5)",
  },
  type: {
    fontDisplay: '"Spicy Rice", system-ui, sans-serif',
    fontBody: '"Fredoka", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "16px",
    radiusLg: "24px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(42,32,48,0.12)",
    shadowMd: "0 10px 22px -12px rgba(42,32,48,0.28)",
    shadowLg: "0 24px 48px -22px rgba(42,32,48,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "120ms",
    durationBase: "240ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    easingEnter: "cubic-bezier(0.34, 1.7, 0.5, 1)",
    pressScale: 0.92,
  },
});

export default pinwheel;
