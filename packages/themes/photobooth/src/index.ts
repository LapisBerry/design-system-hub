import { defineTheme } from "@dsh/core";

/** Photobooth. Photo booths: four-frame strips, velvet curtains, flash (light only). */
export const photobooth = defineTheme({
  meta: {
    id: "photobooth",
    name: "Photobooth",
    tagline: "Four frames. Strike a pose.",
    description:
      "A vintage photo-booth system: raised cards are strips of four frames with rounded corners, avatars are tiny black-and-white snapshots with a white border, a curtain of pleated velvet hangs behind filled cards, buttons flash white when pressed, dividers are the perforated edge of a film strip, headings are a slanted, punchy display face and badges are coin-slot labels. Velvet plum and flash red on darkroom cream. Built for events and weddings, party rentals, social sharing and retro brands.",
    keywords: ["playful", "retro", "social", "snappy"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Fugaz+One&family=DM+Sans:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f3ece0",
    surface: "#fbf7f0",
    surfaceAlt: "#e8dfcf",
    text: "#221a1e",
    textMuted: "#554950",
    border: "#d7cbb6",
    borderStrong: "#221a1e",
    primary: "#6b2d5c",
    onPrimary: "#ffffff",
    accent: "#e8423f",
    onAccent: "#ffffff",
    success: "#2e6b45",
    warning: "#8a5900",
    danger: "#b3261e",
    info: "#2f5f86",
    onStatus: "#ffffff",
    focus: "#e8423f",
    overlay: "rgba(34, 26, 30, 0.6)",
  },
  type: {
    fontDisplay: '"Fugaz One", "Arial Black", sans-serif',
    fontBody: '"DM Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "14px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(34,26,30,0.15)",
    shadowMd: "0 10px 22px -10px rgba(34,26,30,0.3)",
    shadowLg: "0 26px 50px -20px rgba(34,26,30,0.38)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "300ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.3, 0.4, 1)",
    pressScale: 0.96,
  },
});

export default photobooth;
