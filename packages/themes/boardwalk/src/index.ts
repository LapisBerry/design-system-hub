import { defineTheme } from "@dsh/core";

/** Boardwalk. Seaside boardwalk: weathered planks, striped beach huts, saltwater taffy (light only). */
export const boardwalk = defineTheme({
  meta: {
    id: "boardwalk",
    name: "Boardwalk",
    tagline: "Taffy, tides and arcades.",
    description:
      "A seaside boardwalk system: the page is sun-bleached planking, raised cards are striped beach huts with a pitched roof edge, filled cards are saltwater-taffy twists of pastel stripes, avatars are life rings, buttons are painted hut doors with a white trim, badges are pier ticket stubs and dividers are the gaps between deck boards. Seafoam, coral pink, sky blue and sand. Light only. Built for seaside tourism, summer events, ice-cream and snack brands and holiday rentals.",
    keywords: ["breezy", "summery", "pastel", "nostalgic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Original+Surfer&family=Figtree:wght@400;700&family=Fira+Mono&display=swap",
  },
  color: {
    bg: "#f2ece0",
    surface: "#fffcf6",
    surfaceAlt: "#f1efea",
    text: "#1a2430",
    textMuted: "#5f656b",
    border: "#dad9d6",
    borderStrong: "#989b9d",
    primary: "#1f6a8a",
    onPrimary: "#ffffff",
    accent: "#e05a6a",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#e05a6a",
    overlay: "rgba(26, 36, 48, 0.5)",
  },
  type: {
    fontDisplay: "\"Original Surfer\", system-ui, sans-serif",
    fontBody: "\"Figtree\", system-ui, sans-serif",
    fontMono: "\"Fira Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "8px",
    radiusLg: "12px",
    radiusControl: "6px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 0 rgba(26,36,48,0.14)",
    shadowMd: "0 2px 0 rgba(26,36,48,0.12), 0 6px 14px -6px rgba(26,36,48,0.22)",
    shadowLg: "0 3px 0 rgba(26,36,48,0.12), 0 18px 36px -16px rgba(26,36,48,0.3)",
    shadowControl: "0 1px 0 rgba(26,36,48,0.2)",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "380ms",
    easing: "cubic-bezier(0.5, 1.4, 0.5, 1)",
    easingEnter: "cubic-bezier(0.3, 1.5, 0.5, 1)",
    pressScale: 0.95,
  },
});

export default boardwalk;
