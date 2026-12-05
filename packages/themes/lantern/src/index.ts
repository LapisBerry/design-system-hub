import { defineTheme } from "@dsh/core";

/** Lantern. Paper lanterns: ribbed red globes, gold caps, silk tassels (dark only). */
export const lantern = defineTheme({
  meta: {
    id: "lantern",
    name: "Lantern",
    tagline: "Hang them high, light them all.",
    description:
      "A paper-lantern system: the page is a night sky strung with a glowing garland, raised cards are lantern panels with a gold cap and base band and soft ribbing, avatars are round ribbed lanterns with a warm inner glow, a silk tassel hangs below each badge, dividers are a cord of tiny lanterns, the spinner is a swaying lantern, progress glows from within and headings are a free brush script. Lantern red and gold leaf on midnight plum. Dark only. Built for festivals and new year campaigns, restaurants, night markets and celebrations.",
    keywords: ["festive", "glowing", "warm", "celebratory"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Zhi+Mang+Xing&family=Noto+Serif+SC:wght@400;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#1d1024",
    surface: "#251829",
    surfaceAlt: "#2f1f33",
    text: "#fbeee2",
    textMuted: "#d8c0c4",
    border: "#45304a",
    borderStrong: "#8a6a4a",
    primary: "#ff5f6e",
    onPrimary: "#1b1220",
    accent: "#f6d36b",
    onAccent: "#1b1220",
    success: "#9fd39a",
    warning: "#f6d36b",
    danger: "#ff7f7a",
    info: "#9ec4ea",
    onStatus: "#1b1220",
    focus: "#f6d36b",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Zhi Mang Xing", cursive',
    fontBody: '"Noto Serif SC", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.14em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "16px",
    radiusLg: "28px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.5)",
    shadowMd: "0 10px 22px -12px rgba(0,0,0,0.8)",
    shadowLg: "0 24px 48px -22px rgba(0,0,0,0.9)",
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

export default lantern;
