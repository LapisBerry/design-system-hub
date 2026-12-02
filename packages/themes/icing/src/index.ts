import { defineTheme } from "@dsh/core";

/** Icing. Patisserie: piped icing beads, macarons, rosettes (light only). */
export const icing = defineTheme({
  meta: {
    id: "icing",
    name: "Icing",
    tagline: "Piped, glazed and a little bit extra.",
    description:
      "A pâtisserie system: raised cards are edged with piped royal-icing beads, buttons are glazed with a bead border, avatars are macarons with two shells and a cream filling, dividers are a row of piped rosettes, progress fills with sprinkles and the spinner is a turning swirl of meringue. Raspberry and pistachio on a strawberry-milk page. Built for bakeries and cafés, recipe sites, gifting, parties and sweet little shops.",
    keywords: ["sweet", "pastel", "piped", "playful"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Playball&family=Nunito:wght@400;600;800&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fdf2f4",
    surface: "#ffffff",
    surfaceAlt: "#fbe5ea",
    text: "#3b2431",
    textMuted: "#6e5462",
    border: "#f0d4dc",
    borderStrong: "#3b2431",
    primary: "#b0336a",
    onPrimary: "#ffffff",
    accent: "#6fae8a",
    onAccent: "#2a1f26",
    success: "#3b7a52",
    warning: "#8a5900",
    danger: "#b62b3c",
    info: "#5f56b0",
    onStatus: "#ffffff",
    focus: "#5f56b0",
    overlay: "rgba(59, 36, 49, 0.45)",
  },
  type: {
    fontDisplay: '"Playball", "Brush Script MT", cursive',
    fontBody: '"Nunito", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 800,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.03em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "10px",
    radiusMd: "18px",
    radiusLg: "26px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(176,51,106,0.12)",
    shadowMd: "0 8px 20px -10px rgba(176,51,106,0.3)",
    shadowLg: "0 24px 48px -18px rgba(176,51,106,0.35)",
    shadowControl: "0 3px 0 rgba(176,51,106,0.25)",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.5, 0.5, 1)",
    pressScale: 0.95,
  },
});

export default icing;
