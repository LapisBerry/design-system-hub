import { defineTheme } from "@dsh/core";

/** Orrery. Brass orreries: planetary arms, concentric orbits, engraved star dials (dark only). */
export const orrery = defineTheme({
  meta: {
    id: "orrery",
    name: "Orrery",
    tagline: "The heavens, wound by hand.",
    description:
      "An orrery system: the page is a midnight study with faint engraved orbit rings, raised cards are brass-framed plates with an arc of orbit lines in one corner, filled cards show planets riding concentric brass tracks, avatars are small enamel planets on a brass arm, buttons are polished brass, badges are engraved zodiac tags and dividers are a graduated degree scale. Midnight blue, brass, verdigris and ivory. Dark only. Built for astronomy and science education, planetariums, clockmakers and curious brands.",
    keywords: ["scientific", "antique", "mechanical", "nocturnal"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Glass+Antiqua&family=Cormorant+Garamond:wght@500;700&family=Courier+Prime&display=swap",
  },
  color: {
    bg: "#0b0f1c",
    surface: "#121829",
    surfaceAlt: "#222736",
    text: "#f2eedf",
    textMuted: "#b8b6aa",
    border: "#3a3f4a",
    borderStrong: "#77787b",
    primary: "#e0b86a",
    onPrimary: "#0b0f1c",
    accent: "#5ac0a8",
    onAccent: "#0b0f1c",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#0b0f1c",
    focus: "#5ac0a8",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Glass Antiqua\", Georgia, serif",
    fontBody: "\"Cormorant Garamond\", Georgia, serif",
    fontMono: "\"Courier Prime\", ui-monospace, monospace",
    baseSize: 17,
    scaleRatio: 1.33,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.14em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "8px",
    radiusLg: "14px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 0 0 1px rgba(224,184,106,0.25), 0 0 8px rgba(224,184,106,0.18)",
    shadowMd: "0 0 0 1px rgba(224,184,106,0.3), 0 0 20px rgba(224,184,106,0.22)",
    shadowLg: "0 0 0 1px rgba(224,184,106,0.35), 0 0 44px rgba(224,184,106,0.28)",
    shadowControl: "0 0 12px rgba(224,184,106,0.3)",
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

export default orrery;
