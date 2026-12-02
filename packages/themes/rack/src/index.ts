import { defineTheme } from "@dsh/core";

/** Rack. Server racks: mounting ears, vent grilles, status LEDs (dark only). */
export const rack = defineTheme({
  meta: {
    id: "rack",
    name: "Rack",
    tagline: "All systems nominal.",
    description:
      "A server-rack system: raised cards are rack-mounted units with screw-holed mounting ears down each side, filled cards are perforated vent grilles, avatars are drive-bay faces with a blinking activity light, dividers are a bundle of patch cables, progress is a row of segmented status LEDs, badges are little front-panel indicators and headings are a monospaced console face. Amber alert and link green on rack black. Dark only. Built for infrastructure and DevOps, monitoring dashboards, hosting and data-centre tools.",
    keywords: ["infrastructure", "technical", "dark", "status"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Red+Hat+Mono:wght@400;500;700&family=Red+Hat+Text:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#0f1216",
    surface: "#161b21",
    surfaceAlt: "#1e242c",
    text: "#e8edf2",
    textMuted: "#a2acb8",
    border: "#2c343e",
    borderStrong: "#5a6573",
    primary: "#ffb020",
    onPrimary: "#0f1216",
    accent: "#39d353",
    onAccent: "#0f1216",
    success: "#39d353",
    warning: "#ffb020",
    danger: "#ff6b6b",
    info: "#5ab0ff",
    onStatus: "#0f1216",
    focus: "#39d353",
    overlay: "rgba(0, 0, 0, 0.8)",
  },
  type: {
    fontDisplay: '"Red Hat Mono", ui-monospace, monospace',
    fontBody: '"Red Hat Text", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 15,
    scaleRatio: 1.25,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "-0.01em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "3px",
    radiusLg: "4px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 10px 22px -10px rgba(0,0,0,0.85)",
    shadowLg: "0 28px 56px -20px rgba(0,0,0,0.95)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 30, controlMd: 38, controlLg: 46 },
  motion: {
    durationFast: "60ms",
    durationBase: "120ms",
    durationSlow: "220ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1, 0.3, 1)",
    pressScale: 0.98,
  },
});

export default rack;
