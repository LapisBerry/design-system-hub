import { defineTheme } from "@dsh/core";

/** Granny. Crochet granny squares: clustered stitches, bright yarn rounds (light only). */
export const granny = defineTheme({
  meta: {
    id: "granny",
    name: "Granny",
    tagline: "Hook, chain, square, repeat.",
    description:
      "A crochet granny-square system: avatars are little granny squares worked in rounds of contrasting yarn, raised cards are joined squares with a chunky border round, filled cards are a field of clustered treble stitches, buttons have a soft yarn texture, dividers are a scalloped shell-stitch edging, badges look like crocheted flower appliqu\u00e9s, progress fills round by round and headings are a plump, rounded display face. Mustard, teal, tomato and plum yarn on cream wool. Built for craft and hobby shops, home and family, cosy lifestyle brands and patterns.",
    keywords: ["cosy", "homemade", "nostalgic", "bright"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Gorditas:wght@400;700&family=Nunito+Sans:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f8f1e6",
    surface: "#fffbf2",
    surfaceAlt: "#f1e5c9",
    text: "#2b2420",
    textMuted: "#5b4f47",
    border: "#e5d4b0",
    borderStrong: "#5a2a6e",
    primary: "#5a2a6e",
    onPrimary: "#ffffff",
    accent: "#a8551c",
    onAccent: "#ffffff",
    success: "#3d7a34",
    warning: "#8a5a00",
    danger: "#b8322a",
    info: "#2f5f8a",
    onStatus: "#ffffff",
    focus: "#a8551c",
    overlay: "rgba(43, 36, 32, 0.5)",
  },
  type: {
    fontDisplay: '"Gorditas", system-ui, sans-serif',
    fontBody: '"Nunito Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "0.01em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "12px",
    radiusLg: "16px",
    radiusControl: "12px",
    borderWidth: "2px",
    borderWidthStrong: "4px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(43,36,32,0.12)",
    shadowMd: "0 10px 22px -12px rgba(43,36,32,0.28)",
    shadowLg: "0 24px 48px -22px rgba(43,36,32,0.32)",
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

export default granny;
