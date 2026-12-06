import { defineTheme } from "@dsh/core";

/** Carbon. Carbon fibre: twill weave, clear-coat gloss, motorsport decals (dark only). */
export const carbon = defineTheme({
  meta: {
    id: "carbon",
    name: "Carbon",
    tagline: "Light, stiff, fast.",
    description:
      "A carbon-fibre system: the page is a deep twill weave under clear coat, raised cards are moulded carbon panels with a glossy highlight sweeping across, filled cards are exposed weave with a racing stripe, avatars are wheel-nut hubs, buttons are hot motorsport orange, badges are sponsor decals and dividers are a chequered strip. Carbon black, clear-coat grey, motorsport orange and white. Dark only. Built for motorsport and cycling, performance products, gaming hardware and tech brands.",
    keywords: ["fast", "technical", "glossy", "dark"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Coda:wght@800&family=Barlow:wght@400;600&family=JetBrains+Mono&display=swap",
  },
  color: {
    bg: "#0b0c0d",
    surface: "#141617",
    surfaceAlt: "#232526",
    text: "#eff1f2",
    textMuted: "#b0b4b8",
    border: "#3b3d3e",
    borderStrong: "#77797a",
    primary: "#ff7a1a",
    onPrimary: "#0b0c0d",
    accent: "#e8eaec",
    onAccent: "#0b0c0d",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#0b0c0d",
    focus: "#e8eaec",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Coda\", system-ui, sans-serif",
    fontBody: "\"Barlow\", system-ui, sans-serif",
    fontMono: "\"JetBrains Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 800,
    trackingDisplay: "0",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "8px",
    radiusControl: "3px",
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

export default carbon;
