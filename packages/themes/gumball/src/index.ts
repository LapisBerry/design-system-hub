import { defineTheme } from "@dsh/core";

/** Gumball. Gumball machines: glass globes, glossy candy balls (light only). */
export const gumball = defineTheme({
  meta: {
    id: "gumball",
    name: "Gumball",
    tagline: "One coin, one surprise.",
    description:
      "A gumball-machine system: the page is sprinkled with glossy gumballs, raised cards are a glass globe with a rounded dome top over a red metal base, avatars are shiny gumballs in candy colours, progress fills with a row of gumballs, buttons are chunky red coin-mechanism knobs and dividers are a chrome coin slot. Cherry and blueberry on strawberry milk. Built for candy shops, kids' rewards, loyalty programmes and playful games.",
    keywords: ["candy", "playful", "glossy", "fun"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Bubblegum+Sans&family=Nunito:wght@400;600;800&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fff5f5",
    surface: "#ffffff",
    surfaceAlt: "#fde7ea",
    text: "#26141c",
    textMuted: "#5c4450",
    border: "#f1d1d8",
    borderStrong: "#26141c",
    primary: "#d81b55",
    onPrimary: "#ffffff",
    accent: "#1e88e5",
    onAccent: "#ffffff",
    success: "#2e7d4f",
    warning: "#8a5900",
    danger: "#b3261e",
    info: "#1565c0",
    onStatus: "#ffffff",
    focus: "#1e88e5",
    overlay: "rgba(38, 20, 28, 0.5)",
  },
  type: {
    fontDisplay: '"Bubblegum Sans", "Comic Sans MS", sans-serif',
    fontBody: '"Nunito", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 800,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.06em",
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
    shadowSm: "0 1px 2px rgba(38,20,28,0.12)",
    shadowMd: "0 10px 22px -10px rgba(38,20,28,0.28)",
    shadowLg: "0 26px 50px -20px rgba(38,20,28,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "380ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.6, 0.5, 1)",
    pressScale: 0.94,
  },
});

export default gumball;
