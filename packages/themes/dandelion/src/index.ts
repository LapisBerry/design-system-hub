import { defineTheme } from "@dsh/core";

/** Dandelion. Dandelion clocks: drifting seed parachutes, yellow heads, meadow grass (light only). */
export const dandelion = defineTheme({
  meta: {
    id: "dandelion",
    name: "Dandelion",
    tagline: "Make a wish and blow.",
    description:
      "A dandelion system: the page is a breezy meadow with seeds drifting across, raised cards carry a fluffy seed clock in one corner, filled cards are a yellow dandelion head with ray florets, avatars are seed parachutes, buttons are sunny yellow on green stems, badges are leaf tags and dividers are a line of drifting seeds. Dandelion yellow, meadow green, seed white and sky. Light only. Built for kids' learning, wellbeing and journaling apps, gardens and gentle brands.",
    keywords: ["light", "whimsical", "natural", "hopeful"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Delius&family=Atkinson+Hyperlegible:wght@400;700&family=Ubuntu+Mono&display=swap",
  },
  color: {
    bg: "#f2f6ea",
    surface: "#fdfef8",
    surfaceAlt: "#eff1ea",
    text: "#18200e",
    textMuted: "#4a5238",
    border: "#d8dad3",
    borderStrong: "#969a8f",
    primary: "#3a6a1a",
    onPrimary: "#ffffff",
    accent: "#f0c418",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#f0c418",
    overlay: "rgba(24, 32, 14, 0.5)",
  },
  type: {
    fontDisplay: "\"Delius\", system-ui, sans-serif",
    fontBody: "\"Atkinson Hyperlegible\", system-ui, sans-serif",
    fontMono: "\"Ubuntu Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0",
    trackingLabel: "0.06em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "12px",
    radiusLg: "20px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(24,32,14,0.12)",
    shadowMd: "0 8px 20px -10px rgba(24,32,14,0.28)",
    shadowLg: "0 22px 44px -20px rgba(24,32,14,0.34)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "380ms",
    easing: "cubic-bezier(0.5, 1.4, 0.5, 1)",
    easingEnter: "cubic-bezier(0.3, 1.5, 0.5, 1)",
    pressScale: 0.95,
  },
});

export default dandelion;
