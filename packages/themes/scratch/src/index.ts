import { defineTheme } from "@dsh/core";

/** Scratch. Scratch-off tickets: silver foil, stubs, starbursts (light only). */
export const scratch = defineTheme({
  meta: {
    id: "scratch",
    name: "Scratch",
    tagline: "Scratch here to reveal.",
    description:
      "A scratch-off ticket system: filled cards are coated in silver foil with scratched-away streaks, raised cards are lottery tickets with a perforated stub edge, avatars are lucky coins, badges are starburst prize stickers, headings are fat celebratory display letters and dividers are the zigzag edge of a torn ticket. Lucky violet and jackpot pink on ticket cream. Built for promotions and giveaways, rewards and loyalty, games and contests.",
    keywords: ["lucky", "exciting", "promotional", "flashy"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Sigmar+One&family=Public+Sans:wght@400;600;800&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fff8e1",
    surface: "#ffffff",
    surfaceAlt: "#fdefc4",
    text: "#241a2e",
    textMuted: "#574a62",
    border: "#ecdcae",
    borderStrong: "#241a2e",
    primary: "#6a1b9a",
    onPrimary: "#ffffff",
    accent: "#e91e63",
    onAccent: "#ffffff",
    success: "#2e7d32",
    warning: "#8a5900",
    danger: "#b3261e",
    info: "#1565c0",
    onStatus: "#ffffff",
    focus: "#e91e63",
    overlay: "rgba(36, 26, 46, 0.55)",
  },
  type: {
    fontDisplay: '"Sigmar One", "Arial Black", sans-serif',
    fontBody: '"Public Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 800,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.08em",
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
    shadowSm: "0 1px 2px rgba(36,26,46,0.12)",
    shadowMd: "0 10px 22px -10px rgba(36,26,46,0.3)",
    shadowLg: "0 26px 50px -20px rgba(36,26,46,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "100ms",
    durationBase: "200ms",
    durationSlow: "340ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.5, 0.5, 1)",
    pressScale: 0.95,
  },
});

export default scratch;
