import { defineTheme } from "@dsh/core";

/** String Art. String art: nails on dark board, taut coloured thread, curved envelopes (dark only). */
export const stringart = defineTheme({
  meta: {
    id: "stringart",
    name: "String Art",
    tagline: "Straight lines that make a curve.",
    description:
      "A string-art system: the page is a dark stained board, raised cards have a row of brass nail heads along the edges with taut thread fanning across one corner, filled cards are a curved envelope woven from straight coloured lines, avatars are nail-ringed circles of thread, buttons are tight bright thread colours, badges are tied knots and dividers are a zigzag of thread between nails. Walnut board, brass, magenta, cyan and gold thread. Dark only. Built for craft and maker communities, maths education, creative studios and hobby shops.",
    keywords: ["crafty", "geometric", "dark", "intricate"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Strait&family=Lexend:wght@400;600&family=Spline+Sans+Mono&display=swap",
  },
  color: {
    bg: "#16100c",
    surface: "#201812",
    surfaceAlt: "#2f2721",
    text: "#f4ebe2",
    textMuted: "#beb2a6",
    border: "#463e37",
    borderStrong: "#7f7770",
    primary: "#ff6ac8",
    onPrimary: "#111111",
    accent: "#5ad8f0",
    onAccent: "#111111",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#16100c",
    focus: "#5ad8f0",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Strait\", system-ui, sans-serif",
    fontBody: "\"Lexend\", system-ui, sans-serif",
    fontMono: "\"Spline Sans Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "6px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 0 rgba(0,0,0,0.36)",
    shadowMd: "0 2px 0 rgba(0,0,0,0.31), 0 6px 14px -6px rgba(0,0,0,0.57)",
    shadowLg: "0 3px 0 rgba(0,0,0,0.31), 0 18px 36px -16px rgba(0,0,0,0.78)",
    shadowControl: "0 1px 0 rgba(0,0,0,0.52)",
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

export default stringart;
