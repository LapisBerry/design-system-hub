import { defineTheme } from "@dsh/core";

/** Bayou. Bayou at dusk: cypress knees, Spanish moss, fireflies, still black water (dark only). */
export const bayou = defineTheme({
  meta: {
    id: "bayou",
    name: "Bayou",
    tagline: "Slow water, warm night.",
    description:
      "A bayou-at-dusk system: the page is still dark water with flickering fireflies, raised cards hang beneath curtains of grey Spanish moss, filled cards are reflections that ripple in amber and teal, avatars are glowing jar lanterns, buttons are firefly gold with a soft pulse of light, badges are swamp-lily flags and dividers are rows of cypress knees. Swamp teal, firefly gold and moss grey on night water. Dark only. Built for music and storytelling, southern hospitality, night markets and atmospheric games.",
    keywords: ["atmospheric", "warm", "nocturnal", "mysterious"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Eagle+Lake&family=Lora:wght@400;700&family=Victor+Mono&display=swap",
  },
  color: {
    bg: "#0b1312",
    surface: "#121d1b",
    surfaceAlt: "#212c29",
    text: "#ecefe2",
    textMuted: "#b4bcae",
    border: "#39433f",
    borderStrong: "#747c75",
    primary: "#f2c84a",
    onPrimary: "#111111",
    accent: "#5ec8b0",
    onAccent: "#111111",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#0b1312",
    focus: "#5ec8b0",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Eagle Lake\", serif",
    fontBody: "\"Lora\", Georgia, serif",
    fontMono: "\"Victor Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.65,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.08em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "18px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 0 0 1px rgba(242,200,74,0.25), 0 0 8px rgba(242,200,74,0.18)",
    shadowMd: "0 0 0 1px rgba(242,200,74,0.3), 0 0 20px rgba(242,200,74,0.22)",
    shadowLg: "0 0 0 1px rgba(242,200,74,0.35), 0 0 44px rgba(242,200,74,0.28)",
    shadowControl: "0 0 12px rgba(242,200,74,0.3)",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "220ms",
    durationBase: "420ms",
    durationSlow: "720ms",
    easing: "cubic-bezier(0.45, 0, 0.25, 1)",
    easingEnter: "cubic-bezier(0.22, 0.8, 0.3, 1)",
    pressScale: 0.99,
  },
});

export default bayou;
