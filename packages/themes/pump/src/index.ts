import { defineTheme } from "@dsh/core";

/** Pump. Vintage filling station: glass pump globes, oil cans, round porcelain signs (light only). */
export const pump = defineTheme({
  meta: {
    id: "pump",
    name: "Pump",
    tagline: "Fill her up and check the oil.",
    description:
      "A vintage filling-station system: raised cards are tall pump bodies with a rounded glass globe sitting on top, filled cards are oil-can tin with a bold printed band, avatars are round porcelain station signs, buttons are glossy enamel with a chrome rim, the progress bar is a mechanical gallon counter, badges are price wedges and dividers are the hose's coiled rubber. Enamel red, cream and teal with chrome. Light only. Built for automotive and garages, roadside diners, retro merch and travel guides.",
    keywords: ["retro", "roadside", "glossy", "americana"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Bigshot+One&family=Kumbh+Sans:wght@400;700&family=Overpass+Mono&display=swap",
  },
  color: {
    bg: "#f6e8d0",
    surface: "#fffaf1",
    surfaceAlt: "#f1ede4",
    text: "#1c1a18",
    textMuted: "#605d59",
    border: "#dbd6ce",
    borderStrong: "#99958f",
    primary: "#0f6a62",
    onPrimary: "#ffffff",
    accent: "#d0281e",
    onAccent: "#ffffff",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#d0281e",
    overlay: "rgba(28, 26, 24, 0.5)",
  },
  type: {
    fontDisplay: "\"Bigshot One\", serif",
    fontBody: "\"Kumbh Sans\", system-ui, sans-serif",
    fontMono: "\"Overpass Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "12px",
    radiusLg: "24px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 0 rgba(28,26,24,0.14)",
    shadowMd: "0 2px 0 rgba(28,26,24,0.12), 0 6px 14px -6px rgba(28,26,24,0.22)",
    shadowLg: "0 3px 0 rgba(28,26,24,0.12), 0 18px 36px -16px rgba(28,26,24,0.3)",
    shadowControl: "0 1px 0 rgba(28,26,24,0.2)",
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

export default pump;
