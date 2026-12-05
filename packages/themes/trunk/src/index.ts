import { defineTheme } from "@dsh/core";

/** Trunk. Travel trunk: canvas and leather straps, brass corners, luggage labels (light only). */
export const trunk = defineTheme({
  meta: {
    id: "trunk",
    name: "Trunk",
    tagline: "Pack it, strap it, ship it.",
    description:
      "A travel-trunk system: raised cards are canvas-covered trunks with two leather straps running down and brass corner caps, filled cards are the striped cotton lining inside the lid, avatars are round hotel luggage labels with a scalloped rim, buttons are tan leather with stitched edges, badges are paper baggage tags with a string hole, dividers are a leather strap with a buckle, progress is a strap being cinched notch by notch and headings are a swashy, well-travelled script. Canvas tan, saddle brown and brass. Built for travel and hospitality, luggage and leather goods, heritage brands and adventure blogs.",
    keywords: ["heritage", "adventurous", "warm", "crafted"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Sansita+Swashed:wght@500;700;800&family=Lora:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#efe3cc",
    surface: "#f8f0e0",
    surfaceAlt: "#e6d4b4",
    text: "#2a1d12",
    textMuted: "#5a4733",
    border: "#d6c09a",
    borderStrong: "#7a6040",
    primary: "#7a4220",
    onPrimary: "#ffffff",
    accent: "#8a6a1a",
    onAccent: "#ffffff",
    success: "#3d6a34",
    warning: "#8a5a00",
    danger: "#a3302a",
    info: "#335c80",
    onStatus: "#ffffff",
    focus: "#8a4a22",
    overlay: "rgba(42, 29, 18, 0.5)",
  },
  type: {
    fontDisplay: '"Sansita Swashed", system-ui, sans-serif',
    fontBody: '"Lora", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 800,
    trackingDisplay: "0",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "6px",
    radiusLg: "8px",
    radiusControl: "6px",
    borderWidth: "1.5px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(42,29,18,0.12)",
    shadowMd: "0 10px 22px -12px rgba(42,29,18,0.28)",
    shadowLg: "0 24px 48px -22px rgba(42,29,18,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "440ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.35, 1)",
    pressScale: 0.97,
  },
});

export default trunk;
