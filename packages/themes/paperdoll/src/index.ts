import { defineTheme } from "@dsh/core";

/** Paper Doll. Paper dolls: dotted cut lines, fold-over tabs, printed outfit sheets (light only). */
export const paperdoll = defineTheme({
  meta: {
    id: "paperdoll",
    name: "Paper Doll",
    tagline: "Cut along the dotted line.",
    description:
      "A paper-doll system: the page is a printed activity sheet, raised cards are outfits with white fold-over tabs at the shoulders and a dotted cut line around the edge, filled cards are patterned dress fabric in gingham and florals, avatars are little cut-out heads with a white border, buttons are glossy card stock, badges are tab flaps and dividers are a dotted line with a tiny pair of scissors. Rose, butter yellow, cornflower and white card. Light only. Built for kids' activities, fashion play, craft brands and nostalgic gift shops.",
    keywords: ["nostalgic", "playful", "crafty", "sweet"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Mystery+Quest&family=Mulish:wght@400;700&family=Inconsolata&display=swap",
  },
  color: {
    bg: "#fdf4f0",
    surface: "#ffffff",
    surfaceAlt: "#f2f1f2",
    text: "#2a1c24",
    textMuted: "#5a4a52",
    border: "#dddbdc",
    borderStrong: "#9f999c",
    primary: "#b0305a",
    onPrimary: "#ffffff",
    accent: "#4a7ad0",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#4a7ad0",
    overlay: "rgba(42, 28, 36, 0.5)",
  },
  type: {
    fontDisplay: "\"Mystery Quest\", cursive",
    fontBody: "\"Mulish\", system-ui, sans-serif",
    fontMono: "\"Inconsolata\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.06em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "8px",
    radiusLg: "14px",
    radiusControl: "8px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(42,28,36,0.12)",
    shadowMd: "0 8px 20px -10px rgba(42,28,36,0.28)",
    shadowLg: "0 22px 44px -20px rgba(42,28,36,0.34)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "440ms",
    easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    easingEnter: "cubic-bezier(0.34, 1.7, 0.5, 1)",
    pressScale: 0.94,
  },
});

export default paperdoll;
