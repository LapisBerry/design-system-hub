import { defineTheme } from "@dsh/core";

/** Perler. Fuse beads: pegboard pixel art, melted bead rings, ironed tiles (light only). */
export const perler = defineTheme({
  meta: {
    id: "perler",
    name: "Perler",
    tagline: "Place, press, iron, done.",
    description:
      "A fuse-bead craft system: raised cards sit on a clear pegboard of tiny raised studs, filled cards are ironed bead mosaics where each pixel is a little ring with a hole, avatars are single giant beads, buttons are rows of fused beads, progress fills one bead at a time and headings are a crisp pixel font. Candy-bright bead colours on a white craft table. Light only. Built for kids' craft brands, pixel-art communities, hobby shops and game fan sites.",
    keywords: ["pixel", "crafty", "bright", "playful"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Tiny5:wght@400&family=Playpen+Sans:wght@400;700&family=Sono&display=swap",
  },
  color: {
    bg: "#f4f6f8",
    surface: "#ffffff",
    surfaceAlt: "#f2f2f3",
    text: "#1e2430",
    textMuted: "#62666e",
    border: "#dbdcde",
    borderStrong: "#9a9ca2",
    primary: "#7a2fd0",
    onPrimary: "#ffffff",
    accent: "#ff6a3d",
    onAccent: "#111111",
    success: "#1f8a4c",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#1f6ac0",
    onStatus: "#ffffff",
    focus: "#ff6a3d",
    overlay: "rgba(30, 36, 48, 0.5)",
  },
  type: {
    fontDisplay: "\"Tiny5\", monospace",
    fontBody: "\"Playpen Sans\", system-ui, sans-serif",
    fontMono: "\"Sono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.04em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "8px",
    radiusLg: "12px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 0 rgba(30,36,48,0.14)",
    shadowMd: "0 2px 0 rgba(30,36,48,0.12), 0 6px 14px -6px rgba(30,36,48,0.22)",
    shadowLg: "0 3px 0 rgba(30,36,48,0.12), 0 18px 36px -16px rgba(30,36,48,0.3)",
    shadowControl: "0 1px 0 rgba(30,36,48,0.2)",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "320ms",
    easing: "steps(3, end)",
    easingEnter: "steps(4, end)",
    pressScale: 1,
  },
});

export default perler;
