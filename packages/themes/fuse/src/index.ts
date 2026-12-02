import { defineTheme } from "@dsh/core";

/** Fuse. Electrical panels: screws, hazard stripes, fuses (light only). */
export const fuse = defineTheme({
  meta: {
    id: "fuse",
    name: "Fuse",
    tagline: "Mind the high voltage.",
    description:
      "An electrical-panel system: raised cards are steel panels fixed with four slotted screws, badges are yellow warning triangles and labels, dividers are black-and-yellow hazard stripes, avatars are round glass cartridge fuses, switches look like chunky breaker levers, headings are stencilled onto the panel and progress is a voltage bar with tick marks. Panel charcoal and hazard yellow on galvanised grey. Built for energy and utilities, industrial tools, smart-home control and maker spaces.",
    keywords: ["industrial", "utilitarian", "cautionary", "technical"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Saira+Stencil+One&family=Archivo:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#e9ebe6",
    surface: "#f6f7f3",
    surfaceAlt: "#dcdfd7",
    text: "#1a1f24",
    textMuted: "#474e55",
    border: "#c4c9c0",
    borderStrong: "#1a1f24",
    primary: "#1f2a36",
    onPrimary: "#ffffff",
    accent: "#f9a825",
    onAccent: "#1a1f24",
    success: "#2e7d32",
    warning: "#8a5900",
    danger: "#c62828",
    info: "#1f5f99",
    onStatus: "#ffffff",
    focus: "#f9a825",
    overlay: "rgba(26, 31, 36, 0.6)",
  },
  type: {
    fontDisplay: '"Saira Stencil One", "Impact", sans-serif',
    fontBody: '"Archivo", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.03em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "3px",
    radiusLg: "4px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 1px rgba(26,31,36,0.2)",
    shadowMd: "0 2px 0 #b6bbb2, 0 10px 20px -12px rgba(26,31,36,0.4)",
    shadowLg: "0 4px 0 #b6bbb2, 0 26px 50px -20px rgba(26,31,36,0.45)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "70ms",
    durationBase: "140ms",
    durationSlow: "260ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1, 0.3, 1)",
    pressScale: 0.98,
  },
});

export default fuse;
