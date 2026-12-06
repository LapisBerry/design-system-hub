import { defineTheme } from "@dsh/core";

/** Hex Sign. Pennsylvania Dutch hex signs: barn-painted rosettes, distelfink birds, tulips (light only). */
export const hexsign = defineTheme({
  meta: {
    id: "hexsign",
    name: "Hex Sign",
    tagline: "Painted on the barn for luck.",
    description:
      "A hex-sign system: the page is weathered red barn board, raised cards carry a painted compass rosette in one corner, filled cards are a hex sign of radiating petals in a scalloped ring, avatars are small rosette roundels, buttons are barn red with a painted white border, badges are tulip tags and dividers are a row of painted scallops. Barn red, cream, mustard, cobalt and leaf green. Light only. Built for farm and country brands, folk art and heritage, craft fairs and bakeries.",
    keywords: ["folk", "graphic", "rural", "cheerful"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Ledger&family=Libre+Franklin:wght@400;700&family=Courier+Prime&display=swap",
  },
  color: {
    bg: "#f4ecdc",
    surface: "#fffaf0",
    surfaceAlt: "#f2ece2",
    text: "#22140c",
    textMuted: "#524234",
    border: "#dcd5cc",
    borderStrong: "#9c9389",
    primary: "#a01e1a",
    onPrimary: "#ffffff",
    accent: "#2a2da0",
    onAccent: "#ffffff",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#2a2da0",
    overlay: "rgba(34, 20, 12, 0.5)",
  },
  type: {
    fontDisplay: "\"Ledger\", Georgia, serif",
    fontBody: "\"Libre Franklin\", system-ui, sans-serif",
    fontMono: "\"Courier Prime\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "6px",
    radiusLg: "12px",
    radiusControl: "4px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 0 rgba(34,20,12,0.14)",
    shadowMd: "0 2px 0 rgba(34,20,12,0.12), 0 6px 14px -6px rgba(34,20,12,0.22)",
    shadowLg: "0 3px 0 rgba(34,20,12,0.12), 0 18px 36px -16px rgba(34,20,12,0.3)",
    shadowControl: "0 1px 0 rgba(34,20,12,0.2)",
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

export default hexsign;
