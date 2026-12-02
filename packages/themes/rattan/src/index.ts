import { defineTheme } from "@dsh/core";

/** Rattan. Rattan furniture: cane webbing, woven discs, bindings (light only). */
export const rattan = defineTheme({
  meta: {
    id: "rattan",
    name: "Rattan",
    tagline: "Woven slow in the shade.",
    description:
      "A rattan-furniture system: filled cards are cane webbing with its open octagonal weave, avatars are tightly coiled woven discs, raised cards are framed in a bent-cane band, dividers are a wrapped binding, headings are a gentle bookish serif and progress is a plaited strip. Cane brown and palm green on sun-bleached linen. Built for interiors and furniture, resorts and holiday homes, cafés and slow-living brands.",
    keywords: ["woven", "natural", "tropical", "relaxed"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Lustria&family=Nunito+Sans:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f4ead5",
    surface: "#fcf7ea",
    surfaceAlt: "#eadcc0",
    text: "#241c14",
    textMuted: "#54473a",
    border: "#d6c4a2",
    borderStrong: "#241c14",
    primary: "#6b4423",
    onPrimary: "#ffffff",
    accent: "#4a7c59",
    onAccent: "#ffffff",
    success: "#3e6b35",
    warning: "#8a5900",
    danger: "#a3261b",
    info: "#2f5f86",
    onStatus: "#ffffff",
    focus: "#4a7c59",
    overlay: "rgba(36, 28, 20, 0.55)",
  },
  type: {
    fontDisplay: '"Lustria", Georgia, serif',
    fontBody: '"Nunito Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "16px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(36,28,20,0.12)",
    shadowMd: "0 10px 22px -12px rgba(36,28,20,0.3)",
    shadowLg: "0 26px 50px -20px rgba(36,28,20,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "160ms",
    durationBase: "300ms",
    durationSlow: "520ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.3, 1)",
    pressScale: 0.98,
  },
});

export default rattan;
