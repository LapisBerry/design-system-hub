import { defineTheme } from "@dsh/core";

/** Radar. Air-traffic radar: sweeping beam, range rings, blips (dark only). */
export const radar = defineTheme({
  meta: {
    id: "radar",
    name: "Radar",
    tagline: "Contact bearing zero-four-five.",
    description:
      "An air-traffic radar system: the page is a dark scope with faint range rings, raised cards are scope panels with bearing ticks around the edge, avatars are blips with an afterglow trail, the spinner is a rotating sweep with a fading wedge, progress is a range scale with a lit return, dividers are a dotted bearing line and headings are a squared readout face. Radar green and transponder amber on deep slate. Dark only. Built for logistics and fleet tracking, aviation, security monitoring and live operations.",
    keywords: ["vigilant", "technical", "calm", "precise"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Iceland&family=Sarabun:wght@400;500;600&family=Overpass+Mono&display=swap",
  },
  color: {
    bg: "#0c1513",
    surface: "#121e1b",
    surfaceAlt: "#182824",
    text: "#d9f2e6",
    textMuted: "#9cbcae",
    border: "#24382f",
    borderStrong: "#4c7a68",
    primary: "#5ee3a1",
    onPrimary: "#0c1513",
    accent: "#f2b84b",
    onAccent: "#0c1513",
    success: "#5ee3a1",
    warning: "#f2b84b",
    danger: "#ff7a6b",
    info: "#7fc4e8",
    onStatus: "#0c1513",
    focus: "#5ee3a1",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Iceland", system-ui, sans-serif',
    fontBody: '"Sarabun", system-ui, sans-serif',
    fontMono: '"Overpass Mono", ui-monospace, monospace',
    baseSize: 15,
    scaleRatio: 1.22,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.08em",
    trackingLabel: "0.2em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "8px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "1px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.5)",
    shadowMd: "0 10px 22px -12px rgba(0,0,0,0.8)",
    shadowLg: "0 24px 48px -22px rgba(0,0,0,0.9)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "cubic-bezier(0.3, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.3, 1)",
    pressScale: 0.96,
  },
});

export default radar;
