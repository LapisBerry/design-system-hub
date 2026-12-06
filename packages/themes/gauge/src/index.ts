import { defineTheme } from "@dsh/core";

/** Gauge. Analogue instrument panels: dial faces, needles, bezels, redlines (dark only). */
export const gauge = defineTheme({
  meta: {
    id: "gauge",
    name: "Gauge",
    tagline: "Keep it out of the red.",
    description:
      "An analogue-instrument system: the page is a matte black panel, raised cards are dial faces inside a knurled chrome bezel with tick marks around one corner, filled cards are a needle sweeping toward the redline, avatars are small round gauges with a centre pin, buttons are lit amber switches, badges are engraved labels and dividers are a calibrated tick scale. Panel black, dial white, needle amber and redline red. Dark only. Built for monitoring dashboards, automotive apps, industrial tools and audio gear.",
    keywords: ["technical", "precise", "mechanical", "dark"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Rationale&family=Titillium+Web:wght@400;600&family=B612+Mono&display=swap",
  },
  color: {
    bg: "#0c0d0e",
    surface: "#151719",
    surfaceAlt: "#242628",
    text: "#eef0f0",
    textMuted: "#b0b4b6",
    border: "#3c3e40",
    borderStrong: "#77797a",
    primary: "#ffb02a",
    onPrimary: "#0c0d0e",
    accent: "#ff4a3a",
    onAccent: "#0c0d0e",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#0c0d0e",
    focus: "#ff4a3a",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Rationale\", system-ui, sans-serif",
    fontBody: "\"Titillium Web\", system-ui, sans-serif",
    fontMono: "\"B612 Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "8px",
    radiusLg: "14px",
    radiusControl: "4px",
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
    durationFast: "90ms",
    durationBase: "160ms",
    durationSlow: "260ms",
    easing: "cubic-bezier(0.2, 0, 0, 1)",
    easingEnter: "cubic-bezier(0.1, 0.9, 0.2, 1)",
    pressScale: 0.97,
  },
});

export default gauge;
