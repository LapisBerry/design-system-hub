import { defineTheme } from "@dsh/core";

/** Nile. Papyrus and faience: reed fibers, cartouche avatars, block friezes (light only). */
export const nile = defineTheme({
  meta: {
    id: "nile",
    name: "Nile",
    tagline: "Written in reed, fired in faience.",
    description:
      "An ancient-Egyptian-inspired system: the page is woven papyrus with crossing reed fibers, avatars are cartouches with a base bar, dividers are a frieze of alternating colored blocks, raised cards carry a block-frieze band along the top and buttons are glazed faience with a soft sheen. Lapis blue, faience turquoise, ochre and red on papyrus, with a crisp inscriptional display face. Light only. Built for museums and education, travel and tours, history games and archives.",
    keywords: ["ancient", "papyrus", "ochre", "inscribed"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Aboreto&family=Lustria&family=Fragment+Mono&display=swap",
  },
  color: {
    bg: "#eadfc4",
    surface: "#f6eed9",
    surfaceAlt: "#e3d4b2",
    text: "#1f1810",
    textMuted: "#574a37",
    border: "#c9b58e",
    borderStrong: "#1f1810",
    primary: "#1f3f8a",
    onPrimary: "#ffffff",
    accent: "#0d7a74",
    onAccent: "#ffffff",
    success: "#3e6b2a",
    warning: "#8a5800",
    danger: "#a3301f",
    info: "#1f3f8a",
    onStatus: "#ffffff",
    focus: "#a3301f",
    overlay: "rgba(31, 24, 16, 0.5)",
  },
  type: {
    fontDisplay: '"Aboreto", "Trajan Pro", serif',
    fontBody: '"Lustria", Georgia, serif',
    fontMono: '"Fragment Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.65,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.08em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(87, 74, 55, 0.08)",
    shadowMd: "0 10px 24px -12px rgba(87, 74, 55, 0.18)",
    shadowLg: "0 26px 50px -20px rgba(87, 74, 55, 0.24)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 50 },
  motion: {
    durationFast: "120ms",
    durationBase: "240ms",
    durationSlow: "440ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    pressScale: 0.98,
  },
});

export default nile;
