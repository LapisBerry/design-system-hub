import { defineTheme } from "@dsh/core";

/** Fizz. Soda fountains: rising bubbles, bottle caps, wave labels (light only). */
export const fizz = defineTheme({
  meta: {
    id: "fizz",
    name: "Fizz",
    tagline: "Pop the cap, pour it cold.",
    description:
      "A soda-fountain system: bubbles rise through the page, avatars are crimped bottle caps, raised cards are soda labels with a swooping wave band, headings are a bouncy script, buttons sparkle with carbonation, dividers are a ribbon wave and progress fills with rising bubbles. Cherry red and lagoon teal on ice blue. Built for drinks and snack brands, cafés and diners, summer promotions and fun consumer apps.",
    keywords: ["bubbly", "refreshing", "retro", "cheerful"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Pacifico&family=Rubik:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#eaf6fb",
    surface: "#ffffff",
    surfaceAlt: "#dcedf4",
    text: "#13232b",
    textMuted: "#43565f",
    border: "#c3dbe5",
    borderStrong: "#13232b",
    primary: "#d62839",
    onPrimary: "#ffffff",
    accent: "#1b9aaa",
    onAccent: "#ffffff",
    success: "#2e7d4f",
    warning: "#8a5900",
    danger: "#b3261e",
    info: "#1f6b9a",
    onStatus: "#ffffff",
    focus: "#1b9aaa",
    overlay: "rgba(19, 35, 43, 0.5)",
  },
  type: {
    fontDisplay: '"Pacifico", "Brush Script MT", cursive',
    fontBody: '"Rubik", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "14px",
    radiusLg: "22px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(19,35,43,0.12)",
    shadowMd: "0 10px 22px -10px rgba(19,35,43,0.28)",
    shadowLg: "0 26px 50px -20px rgba(19,35,43,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "380ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.5, 0.5, 1)",
    pressScale: 0.95,
  },
});

export default fizz;
