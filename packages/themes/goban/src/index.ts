import { defineTheme } from "@dsh/core";

/** Goban. Go boards: kaya wood grids, star points, polished stones (light only). */
export const goban = defineTheme({
  meta: {
    id: "goban",
    name: "Goban",
    tagline: "Black to play.",
    description:
      "A go-board system: the page is a golden kaya-wood board ruled with a fine grid and star points, avatars are polished black and white go stones with a soft shine, raised cards are lidded wooden bowls, dividers are a grid line with a star point, headings are an elegant brushed Japanese-style serif, progress places stones one by one and badges are small stone markers. Ink black and shell white on kaya gold. Built for strategy games, study apps, tea and craft brands and mindful tools.",
    keywords: ["strategic", "calm", "wooden", "traditional"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Zen+Old+Mincho:wght@400;700&family=Noto+Sans+JP:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#e8c98f",
    surface: "#f3dfb5",
    surfaceAlt: "#dfbd7e",
    text: "#1a150d",
    textMuted: "#4a3c24",
    border: "#c9a76a",
    borderStrong: "#1a150d",
    primary: "#111111",
    onPrimary: "#ffffff",
    accent: "#f5f2ea",
    onAccent: "#111111",
    success: "#2e6b2e",
    warning: "#6b4600",
    danger: "#a3261b",
    info: "#2b5580",
    onStatus: "#ffffff",
    focus: "#8a3a12",
    overlay: "rgba(26, 21, 13, 0.6)",
  },
  type: {
    fontDisplay: '"Zen Old Mincho", Georgia, serif',
    fontBody: '"Noto Sans JP", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.65,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "0.02em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(26,21,13,0.2)",
    shadowMd: "0 10px 22px -10px rgba(26,21,13,0.4)",
    shadowLg: "0 26px 50px -20px rgba(26,21,13,0.45)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "160ms",
    durationBase: "300ms",
    durationSlow: "520ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.3, 1)",
    pressScale: 0.98,
  },
});

export default goban;
