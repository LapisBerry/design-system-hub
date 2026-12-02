import { defineTheme } from "@dsh/core";

/** Disco. Disco: mirror balls, light spots, lit dance floors (dark only). */
export const disco = defineTheme({
  meta: {
    id: "disco",
    name: "Disco",
    tagline: "Under the mirror ball till dawn.",
    description:
      "A disco-floor system: avatars are mirror balls of tiny faceted tiles that glint as they turn, the page is scattered with reflected light spots, buttons glitter with a sweep of sparkle, raised cards stand on an underlit dance floor of glowing squares, dividers are a row of light-up floor tiles and progress chases coloured lights. Lilac and hot pink on a velvet night. Dark only. Built for nightlife and parties, music events, celebrations and fun social apps.",
    keywords: ["glam", "sparkly", "nightlife", "retro"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Rampart+One&family=Outfit:wght@400;600;800&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#120a1f",
    surface: "#1c1230",
    surfaceAlt: "#261a40",
    text: "#f6eeff",
    textMuted: "#bfaee0",
    border: "#3a2a5c",
    borderStrong: "#e6c2ff",
    primary: "#e6c2ff",
    onPrimary: "#120a1f",
    accent: "#ff4fd8",
    onAccent: "#120a1f",
    success: "#6ff0b0",
    warning: "#ffd84d",
    danger: "#ff6b8b",
    info: "#6fd8ff",
    onStatus: "#120a1f",
    focus: "#ffd84d",
    overlay: "rgba(6, 0, 14, 0.78)",
  },
  type: {
    fontDisplay: '"Rampart One", "Arial Black", sans-serif',
    fontBody: '"Outfit", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 800,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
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
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 12px 28px -12px rgba(0,0,0,0.85)",
    shadowLg: "0 30px 60px -20px rgba(0,0,0,0.95)",
    shadowControl: "0 0 18px -4px rgba(255,79,216,0.55)",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 50 },
  motion: {
    durationFast: "120ms",
    durationBase: "240ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.4, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default disco;
