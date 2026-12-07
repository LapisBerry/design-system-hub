import { defineTheme } from "@dsh/core";

/** LED. LED matrix signs: glowing dot grids, scrolling messages, bus destination boards (dark only). */
export const led = defineTheme({
  meta: {
    id: "led",
    name: "LED",
    tagline: "Now arriving: your message.",
    description:
      "An LED-matrix sign system: raised cards are black sign housings with a fine grid of unlit dots, filled cards are lit matrix panels where every pixel glows red-orange, avatars are round dot clusters, headings are set in a dotted pixel face, buttons are lit panels with a halo, badges are small scrolling tickers and dividers are a row of glowing dots. LED red-orange and lime green on sign black. Dark only. Built for transport and timetables, live events, retail signage and status dashboards.",
    keywords: ["glowing", "urban", "digital", "informative"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Doto:wght@800&family=Barlow+Semi+Condensed:wght@400;700&family=Azeret+Mono&display=swap",
  },
  color: {
    bg: "#0a0a0a",
    surface: "#121212",
    surfaceAlt: "#23211f",
    text: "#ffe2c8",
    textMuted: "#c8aa94",
    border: "#3d3733",
    borderStrong: "#7d7064",
    primary: "#ff7a2a",
    onPrimary: "#0a0a0a",
    accent: "#9aff4a",
    onAccent: "#0a0a0a",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#0a0a0a",
    focus: "#9aff4a",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Doto\", monospace",
    fontBody: "\"Barlow Semi Condensed\", system-ui, sans-serif",
    fontMono: "\"Azeret Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.35,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 800,
    trackingDisplay: "0.04em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "3px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 0 0 1px rgba(255,122,42,0.25), 0 0 8px rgba(255,122,42,0.18)",
    shadowMd: "0 0 0 1px rgba(255,122,42,0.3), 0 0 20px rgba(255,122,42,0.22)",
    shadowLg: "0 0 0 1px rgba(255,122,42,0.35), 0 0 44px rgba(255,122,42,0.28)",
    shadowControl: "0 0 12px rgba(255,122,42,0.3)",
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

export default led;
