import { defineTheme } from "@dsh/core";

/** Balloon. Hot-air balloons: striped envelopes, baskets, clouds (light only). */
export const balloon = defineTheme({
  meta: {
    id: "balloon",
    name: "Balloon",
    tagline: "Up, up and drifting east.",
    description:
      "A hot-air-balloon system: avatars are striped balloon envelopes with a tiny wicker basket beneath, raised cards float with a gentle bob and hang from rope lines, the page is a pale morning sky with soft clouds, dividers are a row of distant balloons, progress climbs like an altitude gauge, headings are a bouncy brush script and badges are wicker tags. Burner orange and dusk violet on dawn cream. Built for travel and experiences, festivals, gifts and celebration brands.",
    keywords: ["airy", "adventurous", "cheerful", "whimsical"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Leckerli+One&family=Nunito:wght@400;600;800&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fdf3e7",
    surface: "#fffaf3",
    surfaceAlt: "#f6e5cf",
    text: "#241f2e",
    textMuted: "#564e5e",
    border: "#ead6bd",
    borderStrong: "#241f2e",
    primary: "#c8401f",
    onPrimary: "#ffffff",
    accent: "#6b4c9a",
    onAccent: "#ffffff",
    success: "#2e7d4f",
    warning: "#8a5900",
    danger: "#b3261e",
    info: "#2f5f86",
    onStatus: "#ffffff",
    focus: "#e4572e",
    overlay: "rgba(36, 31, 46, 0.5)",
  },
  type: {
    fontDisplay: '"Leckerli One", "Brush Script MT", cursive',
    fontBody: '"Nunito", system-ui, sans-serif',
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
    radiusSm: "6px",
    radiusMd: "14px",
    radiusLg: "22px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(36,31,46,0.12)",
    shadowMd: "0 14px 26px -14px rgba(36,31,46,0.3)",
    shadowLg: "0 30px 56px -22px rgba(36,31,46,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "180ms",
    durationBase: "340ms",
    durationSlow: "600ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.2, 0.5, 1)",
    pressScale: 0.97,
  },
});

export default balloon;
