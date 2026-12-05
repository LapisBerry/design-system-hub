import { defineTheme } from "@dsh/core";

/** Passport. Passport pages: entry stamps, machine-readable lines, visas (light only). */
export const passport = defineTheme({
  meta: {
    id: "passport",
    name: "Passport",
    tagline: "Present this page at the gate.",
    description:
      "A passport system: raised cards are visa pages with a fine security wave in the background and a machine-readable zone of chevroned mono text along the bottom, filled cards are the embossed cover, avatars are photo-page portraits with a ghosted second image, badges are inked entry stamps set at an angle, dividers are a row of chevrons, progress is a page counter and headings are a formal Thai-Latin serif. Burgundy cover, visa teal and stamp violet on guilloche cream. Built for travel booking, identity and verification, immigration services and loyalty programmes.",
    keywords: ["official", "worldly", "secure", "formal"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Trirong:wght@500;600;700&family=Sarala:wght@400;700&family=Overpass+Mono&display=swap",
  },
  color: {
    bg: "#efeadb",
    surface: "#fbf8ef",
    surfaceAlt: "#e6dfca",
    text: "#1f1e2a",
    textMuted: "#4f4d5c",
    border: "#d9d1ba",
    borderStrong: "#7b1e3a",
    primary: "#7b1e3a",
    onPrimary: "#ffffff",
    accent: "#2a6f8f",
    onAccent: "#ffffff",
    success: "#2f6e3c",
    warning: "#8a5a00",
    danger: "#a82c2c",
    info: "#3d5f8c",
    onStatus: "#ffffff",
    focus: "#1f6b6b",
    overlay: "rgba(31, 30, 42, 0.5)",
  },
  type: {
    fontDisplay: '"Trirong", Georgia, serif',
    fontBody: '"Sarala", system-ui, sans-serif',
    fontMono: '"Overpass Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.24,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 600,
    trackingDisplay: "0.04em",
    trackingLabel: "0.18em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "8px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(31,30,42,0.12)",
    shadowMd: "0 10px 22px -12px rgba(31,30,42,0.28)",
    shadowLg: "0 24px 48px -22px rgba(31,30,42,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "440ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.35, 1)",
    pressScale: 0.97,
  },
});

export default passport;
