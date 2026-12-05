import { defineTheme } from "@dsh/core";

/** Kite. Kite festival: diamond sails, ribbon tails, wind-blown string (light only). */
export const kite = defineTheme({
  meta: {
    id: "kite",
    name: "Kite",
    tagline: "Let out a little more string.",
    description:
      "A kite-festival system: avatars are diamond kites with a cross spar and a bowed ribbon tail, raised cards are paper sails with a tail of little bows trailing from one corner, filled cards are a breezy sky with drifting clouds, buttons are bright ripstop with a stitched hem, badges are tiny bow ribbons, dividers are a wind-blown string with knots, progress is a kite climbing higher along its string and headings are a round, cheerful display face. Sky blue, kite orange, ripstop violet and sunflower. Built for festivals and outdoor events, kids and families, travel and seaside towns, and cheerful apps.",
    keywords: ["breezy", "joyful", "outdoorsy", "bright"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Concert+One&family=Nunito:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f0f4fa",
    surface: "#ffffff",
    surfaceAlt: "#e0eef8",
    text: "#172633",
    textMuted: "#475a6a",
    border: "#cbdeeb",
    borderStrong: "#c22a2a",
    primary: "#c2410c",
    onPrimary: "#ffffff",
    accent: "#6b2fa0",
    onAccent: "#ffffff",
    success: "#2f7a3a",
    warning: "#8a5a00",
    danger: "#b02a2a",
    info: "#1f62a8",
    onStatus: "#ffffff",
    focus: "#c2410c",
    overlay: "rgba(23, 38, 51, 0.5)",
  },
  type: {
    fontDisplay: '"Concert One", system-ui, sans-serif',
    fontBody: '"Nunito", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "14px",
    radiusLg: "22px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(23,38,51,0.12)",
    shadowMd: "0 10px 22px -12px rgba(23,38,51,0.28)",
    shadowLg: "0 24px 48px -22px rgba(23,38,51,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "120ms",
    durationBase: "240ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    easingEnter: "cubic-bezier(0.34, 1.7, 0.5, 1)",
    pressScale: 0.92,
  },
});

export default kite;
