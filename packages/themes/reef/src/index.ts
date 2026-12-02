import { defineTheme } from "@dsh/core";

/** Reef. Coral reefs: caustics, anemones, coral branches (light only). */
export const reef = defineTheme({
  meta: {
    id: "reef",
    name: "Reef",
    tagline: "Bright life in the shallows.",
    description:
      "A coral-reef system: rippling light caustics dance over the page, avatars are sea anemones with frilled tentacle edges, raised cards sprout a branch of coral at the corner, filled cards are the sandy floor with ripples, dividers are a band of sand ripples, progress swims with bubbles and headings are a rounded, bubbly display face. Lagoon teal and coral pink on shallow-water peach. Built for ocean conservation, aquariums, diving and kids' science apps.",
    keywords: ["oceanic", "vibrant", "natural", "playful"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Mochiy+Pop+One&family=Nunito+Sans:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fff4ef",
    surface: "#ffffff",
    surfaceAlt: "#fde6dc",
    text: "#13252a",
    textMuted: "#455659",
    border: "#f1d2c4",
    borderStrong: "#13252a",
    primary: "#0f766e",
    onPrimary: "#ffffff",
    accent: "#ec4899",
    onAccent: "#ffffff",
    success: "#2e7d32",
    warning: "#8a5900",
    danger: "#b3261e",
    info: "#1f6b9a",
    onStatus: "#ffffff",
    focus: "#ec4899",
    overlay: "rgba(19, 37, 42, 0.5)",
  },
  type: {
    fontDisplay: '"Mochiy Pop One", "Arial Rounded MT Bold", sans-serif',
    fontBody: '"Nunito Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.26,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "16px",
    radiusLg: "24px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(19,37,42,0.12)",
    shadowMd: "0 10px 22px -10px rgba(19,37,42,0.28)",
    shadowLg: "0 26px 50px -20px rgba(19,37,42,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "160ms",
    durationBase: "300ms",
    durationSlow: "520ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.2, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default reef;
