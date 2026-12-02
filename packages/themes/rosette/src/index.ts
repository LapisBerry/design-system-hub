import { defineTheme } from "@dsh/core";

/** Rosette. Prize ribbons: pleated rosettes, forked tails, satin (light only). */
export const rosette = defineTheme({
  meta: {
    id: "rosette",
    name: "Rosette",
    tagline: "Best in show.",
    description:
      "A prize-ribbon system: avatars are award rosettes with pleated ruffles and a centre button, badges are ribbon tails with forked ends, raised cards carry a first-place ribbon pinned to the corner, headings are a flowing, celebratory script, dividers are a length of satin ribbon with a sheen, progress is a ribbon unrolling and filled cards are a show-entry card. Royal purple and gold on show-ring cream. Built for competitions and awards, pet and county shows, school prizes and achievement apps.",
    keywords: ["celebratory", "proud", "decorative", "traditional"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Oleo+Script:wght@400;700&family=Lato:wght@400;700;900&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fbf7f0",
    surface: "#ffffff",
    surfaceAlt: "#f1eadb",
    text: "#20162a",
    textMuted: "#52465c",
    border: "#dfd3c0",
    borderStrong: "#20162a",
    primary: "#6a1b9a",
    onPrimary: "#ffffff",
    accent: "#c9a227",
    onAccent: "#20162a",
    success: "#2e7d4f",
    warning: "#8a5900",
    danger: "#b3261e",
    info: "#1f5f99",
    onStatus: "#ffffff",
    focus: "#c9a227",
    overlay: "rgba(32, 22, 42, 0.5)",
  },
  type: {
    fontDisplay: '"Oleo Script", "Brush Script MT", cursive',
    fontBody: '"Lato", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "16px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(32,22,42,0.12)",
    shadowMd: "0 10px 22px -12px rgba(32,22,42,0.3)",
    shadowLg: "0 26px 50px -20px rgba(32,22,42,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "460ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.3, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default rosette;
