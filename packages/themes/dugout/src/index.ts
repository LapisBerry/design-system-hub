import { defineTheme } from "@dsh/core";

/** Dugout. Ballpark: red stitched seams, diamond infield, scoreboard script (light only). */
export const dugout = defineTheme({
  meta: {
    id: "dugout",
    name: "Dugout",
    tagline: "Bottom of the ninth.",
    description:
      "A ballpark system: avatars are baseballs with red double-stitched seams, raised cards are scorecards with a stitched seam curving across the top corner, filled cards are infield clay with chalk baselines, buttons have the rounded tail script of a team jersey, badges are pennant-shaped standings tags, dividers are a chain of red stitches, progress is bases being rounded and headings are a swashy, retro jersey script. Navy, pennant gold, stitch red and infield clay on scorecard cream. Built for sports leagues, ballpark food, fan merchandise and community teams.",
    keywords: ["nostalgic", "sporty", "hometown", "cheerful"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Yesteryear&family=Roboto+Slab:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f5f0e3",
    surface: "#fffbf2",
    surfaceAlt: "#ece3cd",
    text: "#18213a",
    textMuted: "#4b5168",
    border: "#ddd2b8",
    borderStrong: "#1b2a52",
    primary: "#1b2a52",
    onPrimary: "#ffffff",
    accent: "#a8761a",
    onAccent: "#ffffff",
    success: "#2f6e3a",
    warning: "#8a5a00",
    danger: "#c0262d",
    info: "#2f5f8a",
    onStatus: "#ffffff",
    focus: "#a8761a",
    overlay: "rgba(24, 33, 58, 0.5)",
  },
  type: {
    fontDisplay: '"Yesteryear", cursive',
    fontBody: '"Roboto Slab", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "8px",
    radiusLg: "14px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(24,33,58,0.12)",
    shadowMd: "0 10px 22px -12px rgba(24,33,58,0.28)",
    shadowLg: "0 24px 48px -22px rgba(24,33,58,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "100ms",
    durationBase: "200ms",
    durationSlow: "340ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.1, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default dugout;
