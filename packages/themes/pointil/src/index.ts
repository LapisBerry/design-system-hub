import { defineTheme } from "@dsh/core";

/** Pointil. Pointillism: stippled colour dots, optical mixing, sunlit parks (light only). */
export const pointil = defineTheme({
  meta: {
    id: "pointil",
    name: "Pointil",
    tagline: "Step back to see it.",
    description:
      "A pointillist system: every fill is built from tiny dots of pure colour that blend at a distance, raised cards are stippled with a halo of complementary dots that thins towards the centre, filled cards are a dense field of warm and cool dots like sunlit grass, avatars are stippled discs, buttons are solid with a shimmer of dots on hover, dividers are a dotted line in alternating hues, progress fills dot by dot and headings are a display face built entirely of dots. Cobalt, vermilion, chrome yellow and viridian on canvas white. Built for galleries and art education, creative studios, summer events and colour-rich brands.",
    keywords: ["luminous", "patient", "artistic", "sunny"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Codystar:wght@400&family=Karla:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f8f7f2",
    surface: "#ffffff",
    surfaceAlt: "#eeeee6",
    text: "#1a1d26",
    textMuted: "#4b4f5c",
    border: "#d9d9cf",
    borderStrong: "#1f45a8",
    primary: "#1e7050",
    onPrimary: "#ffffff",
    accent: "#c23a14",
    onAccent: "#ffffff",
    success: "#1e7050",
    warning: "#8a5a00",
    danger: "#b8302a",
    info: "#1f45a8",
    onStatus: "#ffffff",
    focus: "#c23a14",
    overlay: "rgba(26, 29, 38, 0.5)",
  },
  type: {
    fontDisplay: '"Codystar", system-ui, sans-serif',
    fontBody: '"Karla", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.04em",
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
    shadowSm: "0 1px 2px rgba(26,29,38,0.12)",
    shadowMd: "0 10px 22px -12px rgba(26,29,38,0.28)",
    shadowLg: "0 24px 48px -22px rgba(26,29,38,0.32)",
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

export default pointil;
