import { defineTheme } from "@dsh/core";

/** Breadboard. Breadboards: power rails, contact holes, LEDs, jumpers (light only). */
export const breadboard = defineTheme({
  meta: {
    id: "breadboard",
    name: "Breadboard",
    tagline: "Plug it in and try it.",
    description:
      "A solderless-breadboard system: raised cards are breadboards with a red and blue power rail and a grid of contact holes, avatars are glowing LEDs on their legs, dividers are coloured jumper wires, progress is marked in resistor colour bands, badges look like little component labels and headings are a squared technical display face. Wire violet and rail green on board white. Built for electronics and maker kits, STEM education, hardware startups and engineering docs.",
    keywords: ["maker", "technical", "educational", "colourful"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f7f7f2",
    surface: "#ffffff",
    surfaceAlt: "#ecece4",
    text: "#1c1c22",
    textMuted: "#4b4b55",
    border: "#d4d4ca",
    borderStrong: "#1c1c22",
    primary: "#7b1fa2",
    onPrimary: "#ffffff",
    accent: "#2e7d32",
    onAccent: "#ffffff",
    success: "#2e7d32",
    warning: "#8a5900",
    danger: "#c62828",
    info: "#1565c0",
    onStatus: "#ffffff",
    focus: "#7b1fa2",
    overlay: "rgba(28, 28, 34, 0.5)",
  },
  type: {
    fontDisplay: '"Chakra Petch", "Arial", sans-serif',
    fontBody: '"IBM Plex Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.26,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 700,
    trackingDisplay: "0.01em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(28,28,34,0.12)",
    shadowMd: "0 3px 0 #d4d4ca, 0 10px 22px -12px rgba(28,28,34,0.3)",
    shadowLg: "0 5px 0 #d4d4ca, 0 26px 50px -20px rgba(28,28,34,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "90ms",
    durationBase: "180ms",
    durationSlow: "300ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.2, 0.4, 1)",
    pressScale: 0.97,
  },
});

export default breadboard;
