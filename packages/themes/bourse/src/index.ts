import { defineTheme } from "@dsh/core";

/** Bourse. Trading terminal: amber data on black, dense tickers, flashing deltas (dark only). */
export const bourse = defineTheme({
  meta: {
    id: "bourse",
    name: "Bourse",
    tagline: "Markets open in three, two, one.",
    description:
      "A trading-terminal system: the page is black with dense amber text, raised cards are bordered data panels with a function-key header strip in orange, filled cards are a tight grid of quote cells, avatars are three-letter ticker chips, badges flash green for up and red for down, buttons are keyboard function keys with a coloured top, dividers are a dashed column rule, progress is a session-range bar with a current-price tick and headings are a condensed technical sans in caps. Terminal amber, up-green and down-red on black. Dark only. Built for finance and trading, data-dense dashboards, crypto and analytics tools.",
    keywords: ["dense", "urgent", "professional", "data-driven"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Tomorrow:wght@500;600;700&family=Roboto+Condensed:wght@400;500;700&family=JetBrains+Mono&display=swap",
  },
  color: {
    bg: "#050505",
    surface: "#0d0d0d",
    surfaceAlt: "#151515",
    text: "#ffb340",
    textMuted: "#c9a070",
    border: "#2a2a2a",
    borderStrong: "#5a4a2a",
    primary: "#ff9a1a",
    onPrimary: "#050505",
    accent: "#2ad66a",
    onAccent: "#050505",
    success: "#2ad66a",
    warning: "#ffd23a",
    danger: "#ff4a4a",
    info: "#5ab8ff",
    onStatus: "#050505",
    focus: "#ff9a1a",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Tomorrow", system-ui, sans-serif',
    fontBody: '"Roboto Condensed", "Arial Narrow", sans-serif',
    fontMono: '"JetBrains Mono", ui-monospace, monospace',
    baseSize: 14,
    scaleRatio: 1.2,
    lineHeight: 1.4,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 600,
    trackingDisplay: "0.04em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "0px",
    radiusLg: "2px",
    radiusControl: "0px",
    borderWidth: "1px",
    borderWidthStrong: "1px",
  },
  elevation: {
    shadowSm: "none",
    shadowMd: "none",
    shadowLg: "none",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 26, controlMd: 32, controlLg: 38 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "cubic-bezier(0.3, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.3, 1)",
    pressScale: 0.96,
  },
});

export default bourse;
