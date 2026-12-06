import { defineTheme } from "@dsh/core";

/** Prairie. Tallgrass prairie: calico prints, split-rail fences, wide gold horizons (light only). */
export const prairie = defineTheme({
  meta: {
    id: "prairie",
    name: "Prairie",
    tagline: "Big sky over tall grass.",
    description:
      "A tallgrass-prairie system: the page is a wide gold horizon fading into pale sky, raised cards are calico-trimmed with a tiny sprig print along the top, filled cards are waving tallgrass in gold and russet, avatars are wildflower heads, buttons are faded denim, badges are hand-stitched patches and dividers are a split-rail fence. Prairie gold, russet, calico rose and denim. Light only. Built for farm stays, regional tourism, heritage crafts and country brands.",
    keywords: ["rural", "warm", "homespun", "open"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Belgrano&family=Libre+Baskerville:wght@400;700&family=Courier+Prime&display=swap",
  },
  color: {
    bg: "#f6efdc",
    surface: "#fffcf2",
    surfaceAlt: "#f2efe4",
    text: "#28200e",
    textMuted: "#56503c",
    border: "#ddd9ce",
    borderStrong: "#9e998b",
    primary: "#3a468a",
    onPrimary: "#ffffff",
    accent: "#c0702a",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#c0702a",
    overlay: "rgba(40, 32, 14, 0.5)",
  },
  type: {
    fontDisplay: "\"Belgrano\", Georgia, serif",
    fontBody: "\"Libre Baskerville\", Georgia, serif",
    fontMono: "\"Courier Prime\", ui-monospace, monospace",
    baseSize: 15,
    scaleRatio: 1.28,
    lineHeight: 1.7,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0",
    trackingLabel: "0.08em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(40,32,14,0.12)",
    shadowMd: "0 8px 20px -10px rgba(40,32,14,0.28)",
    shadowLg: "0 22px 44px -20px rgba(40,32,14,0.34)",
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

export default prairie;
