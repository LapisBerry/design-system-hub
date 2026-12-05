import { defineTheme } from "@dsh/core";

/** Regatta. Sailing regatta: nautical signal flags, sail numbers, rope and race buoys (light only). */
export const regatta = defineTheme({
  meta: {
    id: "regatta",
    name: "Regatta",
    tagline: "Signal flags up, race on.",
    description:
      "A sailing-regatta system: raised cards fly a line of colourful nautical signal flags strung along the top edge, filled cards are crisp white sailcloth with a big racing number in outline, avatars are signal-flag squares in their bold blocks and crosses, buttons are navy with a white band, badges are pennant-shaped class flags, dividers are a taut line with little pennants, progress tracks the boat around the marks and headings are a confident, sharp-serifed nautical display face. Navy, signal red and signal-flag yellow on sailcloth. Built for sailing clubs and events, yacht and marine brands, sport results and summer travel.",
    keywords: ["sporty", "crisp", "nautical", "bright"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Stoke:wght@300;400&family=Red+Hat+Text:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f2f5f8",
    surface: "#ffffff",
    surfaceAlt: "#e6ecf2",
    text: "#0f1c30",
    textMuted: "#43506a",
    border: "#cdd8e4",
    borderStrong: "#7a889e",
    primary: "#0f2e5a",
    onPrimary: "#ffffff",
    accent: "#e0a010",
    onAccent: "#0f1c30",
    success: "#2e6e3a",
    warning: "#8a5a00",
    danger: "#b4202a",
    info: "#2a5a9a",
    onStatus: "#ffffff",
    focus: "#0f2e5a",
    overlay: "rgba(15, 28, 48, 0.5)",
  },
  type: {
    fontDisplay: '"Stoke", Georgia, serif',
    fontBody: '"Red Hat Text", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(15,28,48,0.12)",
    shadowMd: "0 10px 22px -12px rgba(15,28,48,0.28)",
    shadowLg: "0 24px 48px -22px rgba(15,28,48,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "cubic-bezier(0.3, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.3, 1)",
    pressScale: 0.96,
  },
});

export default regatta;
