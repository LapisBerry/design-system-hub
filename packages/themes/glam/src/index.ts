import { defineTheme } from "@dsh/core";

/** Glam. Glam rock: glitter platforms, lightning bolts, lamé and stage lights (dark only). */
export const glam = defineTheme({
  meta: {
    id: "glam",
    name: "Glam",
    tagline: "All that glitters.",
    description:
      "A glam-rock system: the page is a dark stage under coloured spotlights, raised cards are lamé panels with a glitter edge, filled cards carry a lightning-bolt flash across glitter, avatars are mirror-ball faces, buttons are metallic platform-shoe shine, badges are star stickers and dividers are a run of glitter sparkles. Silver lamé, electric blue, hot pink and gold glitter. Dark only. Built for music and nightlife, cosmetics, fashion campaigns and party events.",
    keywords: ["glittery", "theatrical", "bold", "dark"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Emblema+One&family=Josefin+Sans:wght@400;600&family=Major+Mono+Display&display=swap",
  },
  color: {
    bg: "#0e0a16",
    surface: "#181224",
    surfaceAlt: "#282233",
    text: "#f6f0ff",
    textMuted: "#c0b6d0",
    border: "#403a4b",
    borderStrong: "#7c7687",
    primary: "#ff5ac8",
    onPrimary: "#0e0a16",
    accent: "#5ac8ff",
    onAccent: "#0e0a16",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#0e0a16",
    focus: "#5ac8ff",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Emblema One\", system-ui, sans-serif",
    fontBody: "\"Josefin Sans\", system-ui, sans-serif",
    fontMono: "\"Major Mono Display\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.36,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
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
    shadowSm: "0 0 0 1px rgba(255,90,200,0.25), 0 0 8px rgba(255,90,200,0.18)",
    shadowMd: "0 0 0 1px rgba(255,90,200,0.3), 0 0 20px rgba(255,90,200,0.22)",
    shadowLg: "0 0 0 1px rgba(255,90,200,0.35), 0 0 44px rgba(255,90,200,0.28)",
    shadowControl: "0 0 12px rgba(255,90,200,0.3)",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "380ms",
    easing: "cubic-bezier(0.5, 1.4, 0.5, 1)",
    easingEnter: "cubic-bezier(0.3, 1.5, 0.5, 1)",
    pressScale: 0.95,
  },
});

export default glam;
