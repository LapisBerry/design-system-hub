import { defineTheme } from "@dsh/core";

/** Leopard. Animal print fashion: leopard rosettes, patent, gold (light only). */
export const leopard = defineTheme({
  meta: {
    id: "leopard",
    name: "Leopard",
    tagline: "Spotted, and not sorry.",
    description:
      "An animal-print fashion system: filled cards are covered in leopard rosettes, avatars sit in a leopard-print frame, buttons are glossy black patent with a gold edge, dividers are a gold curb chain, badges are small gold tags, headings are a high-contrast fashion serif and progress shines like gold leaf. Espresso and honey gold on champagne. Built for fashion and boutiques, beauty, nightlife and bold lifestyle brands.",
    keywords: ["fierce", "glamorous", "fashion", "bold"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Rufina:wght@400;700&family=Jost:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f6ead8",
    surface: "#fffaf1",
    surfaceAlt: "#eedcc0",
    text: "#241a12",
    textMuted: "#574634",
    border: "#dcc6a4",
    borderStrong: "#241a12",
    primary: "#3d2314",
    onPrimary: "#ffffff",
    accent: "#e2a03f",
    onAccent: "#241a12",
    success: "#3e6b35",
    warning: "#8a5900",
    danger: "#a3261b",
    info: "#2f5f86",
    onStatus: "#ffffff",
    focus: "#e2a03f",
    overlay: "rgba(36, 26, 18, 0.55)",
  },
  type: {
    fontDisplay: '"Rufina", "Didot", serif',
    fontBody: '"Jost", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 700,
    trackingDisplay: "0em",
    trackingLabel: "0.16em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "8px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(36,26,18,0.12)",
    shadowMd: "0 12px 26px -14px rgba(36,26,18,0.35)",
    shadowLg: "0 28px 54px -22px rgba(36,26,18,0.4)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "460ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default leopard;
