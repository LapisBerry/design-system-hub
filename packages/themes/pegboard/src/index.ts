import { defineTheme } from "@dsh/core";

/** Pegboard. Workshop pegboards: hole grids, hooks, steel rules (light only). */
export const pegboard = defineTheme({
  meta: {
    id: "pegboard",
    name: "Pegboard",
    tagline: "Everything has its hook.",
    description:
      "A workshop-pegboard system: the page is perforated hardboard with a grid of holes, raised cards hang from a pair of metal hooks, avatars are yellow tape-measure cases, dividers are a steel rule with inch and half-inch ticks, progress is marked like a tape measure, filled cards carry painted tool outlines and headings are tall condensed workshop stencils. Workshop charcoal and safety orange on hardboard brown. Built for DIY and hardware, makerspaces, repair services and project planners.",
    keywords: ["workshop", "practical", "organised", "rugged"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:wght@500;700;800&family=Barlow:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#d9c2a0",
    surface: "#ede0c8",
    surfaceAlt: "#cfb690",
    text: "#1e2326",
    textMuted: "#463f35",
    border: "#b89d76",
    borderStrong: "#1e2326",
    primary: "#263238",
    onPrimary: "#ffffff",
    accent: "#e65100",
    onAccent: "#ffffff",
    success: "#2e6b2e",
    warning: "#6b4600",
    danger: "#a3261b",
    info: "#2b5580",
    onStatus: "#ffffff",
    focus: "#e65100",
    overlay: "rgba(30, 35, 38, 0.6)",
  },
  type: {
    fontDisplay: '"Sofia Sans Extra Condensed", "Arial Narrow", sans-serif',
    fontBody: '"Barlow", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 800,
    trackingDisplay: "0.02em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(30,35,38,0.2)",
    shadowMd: "0 10px 20px -10px rgba(30,35,38,0.45)",
    shadowLg: "0 26px 50px -20px rgba(30,35,38,0.5)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "90ms",
    durationBase: "180ms",
    durationSlow: "300ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.2, 0.4, 1)",
    pressScale: 0.97,
  },
});

export default pegboard;
