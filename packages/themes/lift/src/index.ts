import { defineTheme } from "@dsh/core";

/** Lift. Elevator panels: brushed bronze, brass call buttons, floor lamps (dark only). */
export const lift = defineTheme({
  meta: {
    id: "lift",
    name: "Lift",
    tagline: "Going up.",
    description:
      "A vintage elevator-panel system: raised cards are brushed-bronze panels with corner screws, filled cards are the cab's walnut veneer, avatars are round brass call buttons with an amber halo, progress is a floor indicator whose lamps light one by one, dividers are a brass handrail, badges are engraved floor plaques and headings are a squared, machined display face. Brass and steel blue on dark bronze. Dark only. Built for hotels and residences, architecture and property, concierge services and premium apps.",
    keywords: ["refined", "mechanical", "warm", "art-deco"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Electrolize&family=Barlow:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#2a2622",
    surface: "#34302b",
    surfaceAlt: "#3d3832",
    text: "#f2ece2",
    textMuted: "#bdb2a2",
    border: "#4d463e",
    borderStrong: "#8a7f70",
    primary: "#e2c27a",
    onPrimary: "#2a2622",
    accent: "#8fb7c9",
    onAccent: "#2a2622",
    success: "#8fcf8f",
    warning: "#f0c060",
    danger: "#ff8a7a",
    info: "#8fb7c9",
    onStatus: "#2a2622",
    focus: "#e2c27a",
    overlay: "rgba(0, 0, 0, 0.75)",
  },
  type: {
    fontDisplay: '"Electrolize", "Eurostile", sans-serif',
    fontBody: '"Barlow", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.06em",
    trackingLabel: "0.18em",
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
    shadowSm: "0 1px 2px rgba(0,0,0,0.5)",
    shadowMd: "0 12px 24px -12px rgba(0,0,0,0.8)",
    shadowLg: "0 28px 56px -20px rgba(0,0,0,0.9)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "160ms",
    durationBase: "300ms",
    durationSlow: "520ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 0.9, 0.4, 1)",
    pressScale: 0.97,
  },
});

export default lift;
