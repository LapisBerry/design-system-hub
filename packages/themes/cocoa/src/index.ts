import { defineTheme } from "@dsh/core";

/** Cocoa. Chocolatiers: bonbons in fluted cups, scored bars, foil (light only). */
export const cocoa = defineTheme({
  meta: {
    id: "cocoa",
    name: "Cocoa",
    tagline: "One square at a time.",
    description:
      "A chocolatier system: avatars are glossy bonbons sitting in fluted paper cups, filled cards are a chocolate bar scored into squares, raised cards are boxed with a gold-foil edge, dividers are a drizzle of melted chocolate, progress fills square by square, headings are a high-contrast confectioner's serif and badges are little gold seals. Dark cocoa and raspberry on cream. Built for chocolatiers and patisseries, gifting, food brands and dessert menus.",
    keywords: ["indulgent", "luxurious", "sweet", "warm"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Figtree:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f6ede4",
    surface: "#fffaf5",
    surfaceAlt: "#ecdccd",
    text: "#2a1810",
    textMuted: "#5c4436",
    border: "#dbc6b4",
    borderStrong: "#2a1810",
    primary: "#4a2c1d",
    onPrimary: "#ffffff",
    accent: "#d16a8a",
    onAccent: "#2a1810",
    success: "#3e6b35",
    warning: "#8a5900",
    danger: "#a3261b",
    info: "#2f5f86",
    onStatus: "#ffffff",
    focus: "#d16a8a",
    overlay: "rgba(42, 24, 16, 0.55)",
  },
  type: {
    fontDisplay: '"Playfair Display", Georgia, serif',
    fontBody: '"Figtree", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "-0.01em",
    trackingLabel: "0.14em",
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
    shadowSm: "0 1px 2px rgba(42,24,16,0.12)",
    shadowMd: "0 10px 24px -12px rgba(42,24,16,0.32)",
    shadowLg: "0 26px 50px -20px rgba(42,24,16,0.38)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "160ms",
    durationBase: "300ms",
    durationSlow: "520ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default cocoa;
