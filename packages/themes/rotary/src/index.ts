import { defineTheme } from "@dsh/core";

/** Rotary. Rotary telephones: finger dials, Bakelite, coiled cords (light only). */
export const rotary = defineTheme({
  meta: {
    id: "rotary",
    name: "Rotary",
    tagline: "Dial it in, one number at a time.",
    description:
      "A rotary-telephone system: avatars are finger-wheel dials with holes around the rim, raised cards are glossy Bakelite with a coiled cord trailing from the corner, dividers are a curly telephone cord, buttons are rounded handset-shaped pills, badges are paper number cards in the dial centre, progress is a dial returning around its arc and headings are a soft, rounded sans. Princess pink and graphite on powder cream. Built for contact pages, support and call centres, retro products and friendly communication apps.",
    keywords: ["retro", "friendly", "glossy", "communicative"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Varela+Round&family=Nunito+Sans:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fdf0e6",
    surface: "#fffaf5",
    surfaceAlt: "#f6e2d4",
    text: "#2a1a1f",
    textMuted: "#5c4850",
    border: "#ecd0c0",
    borderStrong: "#2a1a1f",
    primary: "#c2185b",
    onPrimary: "#ffffff",
    accent: "#4a4a4a",
    onAccent: "#ffffff",
    success: "#2e7d4f",
    warning: "#8a5900",
    danger: "#b3261e",
    info: "#1f5f99",
    onStatus: "#ffffff",
    focus: "#c2185b",
    overlay: "rgba(42, 26, 31, 0.5)",
  },
  type: {
    fontDisplay: '"Varela Round", "Arial Rounded MT Bold", sans-serif',
    fontBody: '"Nunito Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.26,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "18px",
    radiusLg: "28px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(42,26,31,0.12)",
    shadowMd: "0 10px 22px -10px rgba(42,26,31,0.28)",
    shadowLg: "0 26px 50px -20px rgba(42,26,31,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "460ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.2, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default rotary;
