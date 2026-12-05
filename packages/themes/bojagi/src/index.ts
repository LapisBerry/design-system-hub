import { defineTheme } from "@dsh/core";

/** Bojagi. Bojagi: translucent ramie patchwork, gekki seams, wrapping cloth (light only). */
export const bojagi = defineTheme({
  meta: {
    id: "bojagi",
    name: "Bojagi",
    tagline: "Pieced from what was left.",
    description:
      "A bojagi patchwork system: raised cards are translucent ramie panels pieced from irregular rectangles with fine three-sided gekki seams showing through, filled cards layer overlapping sheer patches where the colours deepen, avatars are small pieced squares, buttons are folded wrapping-cloth knots, dividers are a single double-stitched seam, badges are tiny sheer patches and headings are an elegant Korean serif. Persimmon, jade, plum and indigo washes on undyed ramie. Built for craft and textiles, gift wrapping and stationery, Korean culture and calm editorial.",
    keywords: ["delicate", "translucent", "thoughtful", "crafted"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=Gowun+Dodum:wght@400&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f5f3ee",
    surface: "#fdfcf9",
    surfaceAlt: "#ebe8df",
    text: "#24221f",
    textMuted: "#55524b",
    border: "#dcd8cc",
    borderStrong: "#6a3a5a",
    primary: "#6a3a5a",
    onPrimary: "#ffffff",
    accent: "#2f6a5a",
    onAccent: "#ffffff",
    success: "#3f6e3a",
    warning: "#8a5a00",
    danger: "#a8322a",
    info: "#33528a",
    onStatus: "#ffffff",
    focus: "#2f6a5a",
    overlay: "rgba(36, 34, 31, 0.5)",
  },
  type: {
    fontDisplay: '"Gowun Batang", Georgia, serif',
    fontBody: '"Gowun Dodum", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.7,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "0.02em",
    trackingLabel: "0.14em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "2px",
    radiusLg: "3px",
    radiusControl: "3px",
    borderWidth: "1px",
    borderWidthStrong: "1.5px",
  },
  elevation: {
    shadowSm: "none",
    shadowMd: "none",
    shadowLg: "none",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "200ms",
    durationBase: "380ms",
    durationSlow: "640ms",
    easing: "cubic-bezier(0.45, 0, 0.25, 1)",
    easingEnter: "cubic-bezier(0.22, 0.8, 0.3, 1)",
    pressScale: 0.99,
  },
});

export default bojagi;
