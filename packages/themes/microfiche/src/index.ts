import { defineTheme } from "@dsh/core";

/** Microfiche. Microfiche readers: blue film sheets, tiny page grids, magnifier glow (dark only). */
export const microfiche = defineTheme({
  meta: {
    id: "microfiche",
    name: "Microfiche",
    tagline: "Zoom in on frame C-14.",
    description:
      "A microfiche archive system: the page is the dim reading room, raised cards are the reader's glowing screen with a soft vignette, filled cards are blue-tinted film sheets showing a grid of tiny pages with an eye-readable header strip, avatars are magnifier lenses, buttons are grey reader keys with a crisp label, badges are frame coordinates and dividers are the film's edge notches. Diazo blue, archive grey and lamp white. Dark only. Built for archives and research tools, libraries, genealogy and document search.",
    keywords: ["archival", "scholarly", "dim", "precise"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Trispace:wght@700&family=Nunito+Sans:wght@400;700&family=IBM+Plex+Mono&display=swap",
  },
  color: {
    bg: "#0b0f17",
    surface: "#121826",
    surfaceAlt: "#212735",
    text: "#e6ecf8",
    textMuted: "#aab4ca",
    border: "#383e4c",
    borderStrong: "#717785",
    primary: "#8ab4ff",
    onPrimary: "#0b0f17",
    accent: "#e8e0a0",
    onAccent: "#0b0f17",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#0b0f17",
    focus: "#e8e0a0",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Trispace\", monospace",
    fontBody: "\"Nunito Sans\", system-ui, sans-serif",
    fontMono: "\"IBM Plex Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "0.02em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "8px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.31)",
    shadowMd: "0 8px 20px -10px rgba(0,0,0,0.73)",
    shadowLg: "0 22px 44px -20px rgba(0,0,0,0.88)",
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

export default microfiche;
