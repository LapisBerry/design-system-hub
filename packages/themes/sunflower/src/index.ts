import { defineTheme } from "@dsh/core";

/** Sunflower. Sunflower fields: spiral seed heads, golden petals, tall green stems (light only). */
export const sunflower = defineTheme({
  meta: {
    id: "sunflower",
    name: "Sunflower",
    tagline: "Always face the sun.",
    description:
      "A sunflower-field system: the page is a warm summer sky, raised cards are framed by a ring of golden petals at one corner, filled cards are a seed head of spiralling brown florets, avatars are small sunflowers with a dark centre, buttons are bright petal gold, badges are leaf tags and dividers are a row of tiny flower heads on a green stem. Petal gold, seed brown, leaf green and sky. Light only. Built for farms and markets, summer festivals, wellbeing apps and optimistic brands.",
    keywords: ["sunny", "warm", "rural", "optimistic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Alkatra&family=Mukta:wght@400;700&family=Sometype+Mono&display=swap",
  },
  color: {
    bg: "#fbf3d8",
    surface: "#fffdf2",
    surfaceAlt: "#f2f0e4",
    text: "#2a1e0a",
    textMuted: "#6a6150",
    border: "#ddd9cd",
    borderStrong: "#9f998a",
    primary: "#5a3a10",
    onPrimary: "#ffffff",
    accent: "#f2b818",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#f2b818",
    overlay: "rgba(42, 30, 10, 0.5)",
  },
  type: {
    fontDisplay: "\"Alkatra\", system-ui, sans-serif",
    fontBody: "\"Mukta\", system-ui, sans-serif",
    fontMono: "\"Sometype Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 600,
    trackingDisplay: "0",
    trackingLabel: "0.06em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "12px",
    radiusLg: "20px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(42,30,10,0.12)",
    shadowMd: "0 8px 20px -10px rgba(42,30,10,0.28)",
    shadowLg: "0 22px 44px -20px rgba(42,30,10,0.34)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "160ms",
    durationBase: "280ms",
    durationSlow: "480ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    pressScale: 0.98,
  },
});

export default sunflower;
