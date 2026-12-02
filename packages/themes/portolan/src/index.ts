import { defineTheme } from "@dsh/core";

/** Portolan. Sea charts: rhumb lines, wind roses, degree borders (light only). */
export const portolan = defineTheme({
  meta: {
    id: "portolan",
    name: "Portolan",
    tagline: "Follow the rhumb lines home.",
    description:
      "A sea-chart system drawn on vellum: the page is crossed by fine rhumb lines radiating from a wind rose, avatars are compass roses with a lettered centre, raised cards are framed in a chart border of alternating degree ticks, dividers are a scale of leagues, headings are inked in a calligraphic hand and the spinner is a turning compass needle. Prussian blue and sienna on vellum. Built for travel and exploration, maritime history, fantasy maps and adventure games.",
    keywords: ["cartographic", "nautical", "antique", "adventurous"],
    fontsHref: "https://fonts.googleapis.com/css2?family=MedievalSharp&family=Crimson+Pro:ital,wght@0,400;0,600;1,400&family=Courier+Prime&display=swap",
  },
  color: {
    bg: "#ece0c0",
    surface: "#f8f0da",
    surfaceAlt: "#e2d3ad",
    text: "#22201a",
    textMuted: "#574d3a",
    border: "#cdbb92",
    borderStrong: "#22201a",
    primary: "#2c5a7a",
    onPrimary: "#ffffff",
    accent: "#a0522d",
    onAccent: "#ffffff",
    success: "#3d6b3a",
    warning: "#8a5900",
    danger: "#a3261b",
    info: "#2c5a7a",
    onStatus: "#ffffff",
    focus: "#a0522d",
    overlay: "rgba(34, 32, 26, 0.55)",
  },
  type: {
    fontDisplay: '"MedievalSharp", Georgia, serif',
    fontBody: '"Crimson Pro", Georgia, serif',
    fontMono: '"Courier Prime", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.27,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.08em",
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
    shadowSm: "0 1px 2px rgba(34,32,26,0.2)",
    shadowMd: "0 10px 20px -12px rgba(34,32,26,0.4)",
    shadowLg: "0 24px 44px -18px rgba(34,32,26,0.45)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "160ms",
    durationBase: "300ms",
    durationSlow: "520ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.3, 1)",
    pressScale: 0.98,
  },
});

export default portolan;
