import { defineTheme } from "@dsh/core";

/** Savon. French milled soap: embossed bars, pleated paper wraps, lavender and verbena (light only). */
export const savon = defineTheme({
  meta: {
    id: "savon",
    name: "Savon",
    tagline: "Pressed in Provence.",
    description:
      "A French-soap system: the page is a pleated paper wrap, raised cards are milled soap bars with a softly embossed oval cartouche, filled cards are pastel soap with a fine marbled swirl, avatars are round guest soaps stamped with a monogram, buttons are smooth and rounded like worn soap, badges are string-tied tags and dividers are a pressed scalloped edge. Lavender, verbena green, rose clay and cream. Light only. Built for bath and body brands, boutique hotels, spas and gift shops.",
    keywords: ["soft", "elegant", "clean", "fragrant"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Cagliostro&family=Jost:wght@400;600&family=DM+Mono&display=swap",
  },
  color: {
    bg: "#f2eef6",
    surface: "#fdfbfe",
    surfaceAlt: "#f0eef2",
    text: "#2a2232",
    textMuted: "#56505e",
    border: "#dbd8dd",
    borderStrong: "#9e99a2",
    primary: "#5c3a8a",
    onPrimary: "#ffffff",
    accent: "#8aa85a",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#8aa85a",
    overlay: "rgba(42, 34, 50, 0.5)",
  },
  type: {
    fontDisplay: "\"Cagliostro\", system-ui, sans-serif",
    fontBody: "\"Jost\", system-ui, sans-serif",
    fontMono: "\"DM Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.65,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.16em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "10px",
    radiusMd: "18px",
    radiusLg: "28px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(42,34,50,0.12)",
    shadowMd: "0 8px 20px -10px rgba(42,34,50,0.28)",
    shadowLg: "0 22px 44px -20px rgba(42,34,50,0.34)",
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

export default savon;
