import { defineTheme } from "@dsh/core";

/** Nebula. Deep-space nebulae: glowing gas clouds, star nurseries, Hubble palettes (dark only). */
export const nebula = defineTheme({
  meta: {
    id: "nebula",
    name: "Nebula",
    tagline: "Where stars are born.",
    description:
      "A deep-space nebula system: the page drifts with magenta and teal gas clouds pricked by young stars, raised cards are dark glass with a faint pillar of dust along the edge, filled cards are star nurseries in rose and cyan, avatars are glowing protostars with diffraction spikes, buttons are hot magenta plasma, badges are catalogue numbers and dividers are scattered starfields. Hydrogen rose, oxygen teal and sulphur gold. Dark only. Built for space and science education, games, music artists and creative portfolios.",
    keywords: ["cosmic", "vivid", "dreamy", "luminous"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Orbit&family=Golos+Text:wght@400;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#0a0716",
    surface: "#140f24",
    surfaceAlt: "#241f33",
    text: "#f2eefc",
    textMuted: "#bcb4d6",
    border: "#3c374b",
    borderStrong: "#787385",
    primary: "#ff6ec7",
    onPrimary: "#0a0716",
    accent: "#4fe0d8",
    onAccent: "#0a0716",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#0a0716",
    focus: "#4fe0d8",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Orbit\", system-ui, sans-serif",
    fontBody: "\"Golos Text\", system-ui, sans-serif",
    fontMono: "\"Space Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.33,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "14px",
    radiusLg: "22px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 0 0 1px rgba(255,110,199,0.25), 0 0 8px rgba(255,110,199,0.18)",
    shadowMd: "0 0 0 1px rgba(255,110,199,0.3), 0 0 20px rgba(255,110,199,0.22)",
    shadowLg: "0 0 0 1px rgba(255,110,199,0.35), 0 0 44px rgba(255,110,199,0.28)",
    shadowControl: "0 0 12px rgba(255,110,199,0.3)",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "220ms",
    durationBase: "420ms",
    durationSlow: "720ms",
    easing: "cubic-bezier(0.45, 0, 0.25, 1)",
    easingEnter: "cubic-bezier(0.22, 0.8, 0.3, 1)",
    pressScale: 0.99,
  },
});

export default nebula;
