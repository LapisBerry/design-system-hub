import { defineTheme } from "@dsh/core";

/** Filament. Edison bulbs: glowing filaments, cloth cords, brass (dark only). */
export const filament = defineTheme({
  meta: {
    id: "filament",
    name: "Filament",
    tagline: "Warm light, slowly glowing.",
    description:
      "An Edison-bulb system: avatars are clear glass bulbs with a glowing coiled filament, headings are a thin, elegant display face with a warm glow, raised cards hang from a twisted cloth cord, dividers are a run of glowing filament loops, progress warms up from dim orange to bright amber and the page is a dim, smoky bar room. Filament amber and brass on smoked walnut. Dark only. Built for bars and restaurants, lighting shops, cocktail menus and atmospheric events.",
    keywords: ["warm", "industrial", "moody", "glowing"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Gruppo&family=Raleway:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#17120c",
    surface: "#211a12",
    surfaceAlt: "#2b2218",
    text: "#f6ecdc",
    textMuted: "#bcab92",
    border: "#3d3224",
    borderStrong: "#7a6a52",
    primary: "#ffb347",
    onPrimary: "#17120c",
    accent: "#d4a373",
    onAccent: "#17120c",
    success: "#9fd39a",
    warning: "#ffd27a",
    danger: "#ff8a70",
    info: "#9cc4e6",
    onStatus: "#17120c",
    focus: "#ffb347",
    overlay: "rgba(5, 3, 1, 0.8)",
  },
  type: {
    fontDisplay: '"Gruppo", "Futura", sans-serif',
    fontBody: '"Raleway", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.06em",
    trackingLabel: "0.18em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 12px 28px -12px rgba(0,0,0,0.85)",
    shadowLg: "0 30px 60px -20px rgba(0,0,0,0.95)",
    shadowControl: "0 0 16px -4px rgba(255,179,71,0.5)",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "180ms",
    durationBase: "340ms",
    durationSlow: "600ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.3, 1)",
    pressScale: 0.98,
  },
});

export default filament;
