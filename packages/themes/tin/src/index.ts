import { defineTheme } from "@dsh/core";

/** Tin. Wind-up tin toys: rolled edges, litho print, keys (light only). */
export const tin = defineTheme({
  meta: {
    id: "tin",
    name: "Tin",
    tagline: "Wind it up and let it go.",
    description:
      "A wind-up tin-toy system: raised cards have a rolled tin edge, headings print with a lithographic misregistration, avatars are embossed tin lids with pressed rings, the switch thumb carries a little wind-up key, buttons are pressed metal domes and the spinner turns in clockwork ticks. Toy blue and sunny yellow lithograph on pale tinplate. Built for toy shops, kids' games, retro brands and playful product pages.",
    keywords: ["toy", "retro", "lithographed", "playful"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Erica+One&family=Prompt:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#eef0f2",
    surface: "#fbfbfc",
    surfaceAlt: "#e2e5e9",
    text: "#1b1d22",
    textMuted: "#4f525a",
    border: "#c4c9d0",
    borderStrong: "#1b1d22",
    primary: "#1c62a8",
    onPrimary: "#ffffff",
    accent: "#e0a800",
    onAccent: "#1b1d22",
    success: "#2e8b57",
    warning: "#8a5900",
    danger: "#c0392b",
    info: "#1f7ab8",
    onStatus: "#ffffff",
    focus: "#e0a800",
    overlay: "rgba(27, 29, 34, 0.5)",
  },
  type: {
    fontDisplay: '"Erica One", "Arial Black", sans-serif',
    fontBody: '"Prompt", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.05em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "10px",
    radiusLg: "14px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 0 rgba(255,255,255,0.8), 0 1px 3px rgba(27,29,34,0.25)",
    shadowMd: "0 2px 0 rgba(27,29,34,0.12), 0 10px 18px -10px rgba(27,29,34,0.4)",
    shadowLg: "0 24px 44px -18px rgba(27,29,34,0.45)",
    shadowControl: "inset 0 2px 0 rgba(255,255,255,0.45), inset 0 -3px 0 rgba(0,0,0,0.2)",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "90ms",
    durationBase: "180ms",
    durationSlow: "320ms",
    easing: "steps(6, end)",
    easingEnter: "cubic-bezier(0.3, 1.5, 0.5, 1)",
    pressScale: 0.95,
  },
});

export default tin;
