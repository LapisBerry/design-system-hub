import { defineTheme } from "@dsh/core";

/** Narrowboat. Canal boat art: roses and castles, painted panels, lock-gate black (light only). */
export const narrowboat = defineTheme({
  meta: {
    id: "narrowboat",
    name: "Narrowboat",
    tagline: "Four miles an hour, all the way.",
    description:
      "A canal-narrowboat system: raised cards are painted cabin panels with a deep green field, a red-and-yellow border band and a little bunch of roses in the corner, filled cards are diamond-and-stripe paintwork, avatars are bold painted roses with white highlights, buttons are lock-beam black and white, badges are scrolled name panels, dividers are a rope fender line, progress travels lock by lock and headings are a shaded, fairground-style display face. Bottle green, pillar-box red, mustard and lock black. Built for heritage and tourism, pubs and breweries, folk and craft brands, and slow-travel blogs.",
    keywords: ["folk", "cheerful", "heritage", "painted"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Smokum&family=Source+Sans+3:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#efe6cc",
    surface: "#fbf8ef",
    surfaceAlt: "#e6dbbc",
    text: "#1e2420",
    textMuted: "#4f5650",
    border: "#d8d0b6",
    borderStrong: "#8a826a",
    primary: "#0f3d2a",
    onPrimary: "#ffffff",
    accent: "#c0262a",
    onAccent: "#ffffff",
    success: "#2f6e3a",
    warning: "#8a5a00",
    danger: "#b0262a",
    info: "#2f5a86",
    onStatus: "#ffffff",
    focus: "#c0262a",
    overlay: "rgba(30, 36, 32, 0.5)",
  },
  type: {
    fontDisplay: '"Smokum", system-ui, sans-serif',
    fontBody: '"Source Sans 3", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "5px",
    radiusLg: "8px",
    radiusControl: "4px",
    borderWidth: "2px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(30,36,32,0.12)",
    shadowMd: "0 10px 22px -12px rgba(30,36,32,0.28)",
    shadowLg: "0 24px 48px -22px rgba(30,36,32,0.32)",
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

export default narrowboat;
