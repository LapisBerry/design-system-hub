import { defineTheme } from "@dsh/core";

/** Lowpoly. Low-poly 3D: flat-shaded facets, chamfers, gems (light only). */
export const lowpoly = defineTheme({
  meta: {
    id: "lowpoly",
    name: "Lowpoly",
    tagline: "Every surface, a facet.",
    description:
      "A low-poly 3D system: the page is a faceted landscape of flat-shaded triangles, raised cards are chamfered slabs with a lit top facet, avatars are faceted gems shaded with flat triangles, dividers are a strip of alternating lit and shaded triangles, buttons carry a split highlight like a bevelled polygon, headings are a squared technical display face and progress is a faceted bar. Indigo and teal on cool grey. Built for games and 3D tools, tech startups, data viz and modern brands.",
    keywords: ["geometric", "faceted", "modern", "techy"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Quantico:wght@400;700&family=Inter:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#eef2f7",
    surface: "#ffffff",
    surfaceAlt: "#e1e7f0",
    text: "#151b2e",
    textMuted: "#464f66",
    border: "#c9d2e1",
    borderStrong: "#151b2e",
    primary: "#3949ab",
    onPrimary: "#ffffff",
    accent: "#00acc1",
    onAccent: "#151b2e",
    success: "#2e7d32",
    warning: "#8a5900",
    danger: "#c62828",
    info: "#1f5f99",
    onStatus: "#ffffff",
    focus: "#00acc1",
    overlay: "rgba(21, 27, 46, 0.5)",
  },
  type: {
    fontDisplay: '"Quantico", "Arial", sans-serif',
    fontBody: '"Inter", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 700,
    trackingDisplay: "0.01em",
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
    shadowSm: "0 1px 2px rgba(21,27,46,0.12)",
    shadowMd: "0 10px 22px -10px rgba(21,27,46,0.28)",
    shadowLg: "0 26px 50px -20px rgba(21,27,46,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "110ms",
    durationBase: "200ms",
    durationSlow: "340ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.1, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default lowpoly;
