import { defineTheme } from "@dsh/core";

/** Barnstorm. Barnstorming airshows: biplane wings, painted roundels, sky banners (light only). */
export const barnstorm = defineTheme({
  meta: {
    id: "barnstorm",
    name: "Barnstorm",
    tagline: "Loop the loop, wave to the crowd.",
    description:
      "A barnstorming-airshow system: the page is an open summer sky with drifting cloud puffs, raised cards are fabric biplane wings with stitched rib lines, filled cards are a towed sky banner with a fluttering tail, avatars are painted roundels, buttons are glossy aircraft enamel, badges are race numbers and dividers are a dashed smoke trail. Sky blue, enamel red, canvas cream and propeller wood. Light only. Built for aviation museums, air shows, travel brands and adventurous products.",
    keywords: ["adventurous", "vintage", "airy", "bold"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Passero+One&family=Overpass:wght@400;700&family=Overpass+Mono&display=swap",
  },
  color: {
    bg: "#e6f0f8",
    surface: "#fffcf4",
    surfaceAlt: "#f1efe8",
    text: "#14202e",
    textMuted: "#46505c",
    border: "#d9d9d4",
    borderStrong: "#95999b",
    primary: "#b0201a",
    onPrimary: "#ffffff",
    accent: "#e0a020",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#e0a020",
    overlay: "rgba(20, 32, 46, 0.5)",
  },
  type: {
    fontDisplay: "\"Passero One\", system-ui, sans-serif",
    fontBody: "\"Overpass\", system-ui, sans-serif",
    fontMono: "\"Overpass Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.33,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "18px",
    radiusControl: "6px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(20,32,46,0.12)",
    shadowMd: "0 8px 20px -10px rgba(20,32,46,0.28)",
    shadowLg: "0 22px 44px -20px rgba(20,32,46,0.34)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "160ms",
    durationBase: "280ms",
    durationSlow: "480ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    pressScale: 0.98,
  },
});

export default barnstorm;
