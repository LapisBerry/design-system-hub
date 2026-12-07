import { defineTheme } from "@dsh/core";

/** Drive-In. Drive-in movies: big screens under stars, window speakers, intermission ads (dark only). */
export const drivein = defineTheme({
  meta: {
    id: "drivein",
    name: "Drive-In",
    tagline: "Tune your radio. The show starts at dusk.",
    description:
      "A drive-in theatre system: the page is a deep dusk sky with pin stars, raised cards are glowing outdoor screens on a dark frame, filled cards are intermission slides with a hot-dog-stand gradient, avatars are window speakers with a grille, buttons are glowing snack-bar signs, badges are row-and-space tickets and dividers are rows of parking stalls. Dusk navy, screen white and intermission tangerine. Dark only. Built for film events and cinemas, nostalgic food brands, summer festivals and streaming fun.",
    keywords: ["nostalgic", "nightlife", "cinematic", "warm"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Fontdiner+Swanky&family=Expletus+Sans:wght@400;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#0f1430",
    surface: "#171d3e",
    surfaceAlt: "#272c4a",
    text: "#f6f2e6",
    textMuted: "#bcc0da",
    border: "#3f435c",
    borderStrong: "#7b7d8a",
    primary: "#ffb347",
    onPrimary: "#111111",
    accent: "#ff6a8a",
    onAccent: "#111111",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#0f1430",
    focus: "#ff6a8a",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Fontdiner Swanky\", serif",
    fontBody: "\"Expletus Sans\", system-ui, sans-serif",
    fontMono: "\"Space Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "8px",
    radiusLg: "14px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 0 0 1px rgba(255,233,176,0.25), 0 0 8px rgba(255,233,176,0.18)",
    shadowMd: "0 0 0 1px rgba(255,233,176,0.3), 0 0 20px rgba(255,233,176,0.22)",
    shadowLg: "0 0 0 1px rgba(255,233,176,0.35), 0 0 44px rgba(255,233,176,0.28)",
    shadowControl: "0 0 12px rgba(255,233,176,0.3)",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "160ms",
    durationBase: "280ms",
    durationSlow: "480ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    pressScale: 0.98,
  },
});

export default drivein;
