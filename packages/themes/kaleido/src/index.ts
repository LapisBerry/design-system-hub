import { defineTheme } from "@dsh/core";

/** Kaleido. Kaleidoscopes: mirrored discs, reflected triangles (light only). */
export const kaleido = defineTheme({
  meta: {
    id: "kaleido",
    name: "Kaleido",
    tagline: "Turn it once more.",
    description:
      "A kaleidoscope system: avatars are mirrored kaleidoscope discs with sixfold symmetry, filled cards are tessellated with reflected triangles, raised cards are framed in a mirrored chevron band, dividers are a run of reflected chevrons, the spinner is a turning mandala and headings are a round, cheerful display face. Ultraviolet and hot magenta on warm white. Built for creative tools, kids' play, festivals and colourful consumer apps.",
    keywords: ["psychedelic", "symmetric", "joyful", "vivid"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Coiny&family=Outfit:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fff8f0",
    surface: "#ffffff",
    surfaceAlt: "#fdecd9",
    text: "#1f1430",
    textMuted: "#514566",
    border: "#ecd8c4",
    borderStrong: "#1f1430",
    primary: "#6a00f4",
    onPrimary: "#ffffff",
    accent: "#ff006e",
    onAccent: "#ffffff",
    success: "#2e7d32",
    warning: "#8a5900",
    danger: "#c2185b",
    info: "#1f5f99",
    onStatus: "#ffffff",
    focus: "#ff006e",
    overlay: "rgba(31, 20, 48, 0.5)",
  },
  type: {
    fontDisplay: '"Coiny", "Arial Rounded MT Bold", sans-serif',
    fontBody: '"Outfit", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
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
    shadowSm: "0 1px 2px rgba(31,20,48,0.12)",
    shadowMd: "0 10px 22px -10px rgba(31,20,48,0.28)",
    shadowLg: "0 26px 50px -20px rgba(31,20,48,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "460ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.3, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default kaleido;
