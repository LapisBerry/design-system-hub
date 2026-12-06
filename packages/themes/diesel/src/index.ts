import { defineTheme } from "@dsh/core";

/** Diesel. Dieselpunk: gunmetal plates, rivet-free welds, searchlights, machine-age posters (dark only). */
export const diesel = defineTheme({
  meta: {
    id: "diesel",
    name: "Diesel",
    tagline: "Steel, smoke and searchlights.",
    description:
      "A dieselpunk system: raised cards are welded gunmetal plates with a heavy bevel and a warning stripe on the edge, filled cards are machine-age poster panels with radiating searchlight beams, avatars are pressure gauges, buttons are oxblood throttle levers, badges are stencilled serials and dividers are weld seams. Gunmetal, oxblood, brass and sodium-lamp amber. Dark only. Built for games and fiction, industrial products, motorsport and bold event branding.",
    keywords: ["industrial", "heavy", "dramatic", "retro-future"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Turret+Road:wght@800&family=Scada:wght@400;700&family=Share+Tech+Mono&display=swap",
  },
  color: {
    bg: "#14161a",
    surface: "#1d2026",
    surfaceAlt: "#2b2e33",
    text: "#ece6da",
    textMuted: "#b2aca0",
    border: "#424446",
    borderStrong: "#7a7977",
    primary: "#e8a03a",
    onPrimary: "#111111",
    accent: "#c0453a",
    onAccent: "#ffffff",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#14161a",
    focus: "#c0453a",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Turret Road\", system-ui, sans-serif",
    fontBody: "\"Scada\", system-ui, sans-serif",
    fontMono: "\"Share Tech Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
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
    radiusControl: "2px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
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

export default diesel;
