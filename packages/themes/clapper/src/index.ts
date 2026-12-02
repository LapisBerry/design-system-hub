import { defineTheme } from "@dsh/core";

/** Clapper. Clapperboards: striped sticks, chalk slates, film (dark only). */
export const clapper = defineTheme({
  meta: {
    id: "clapper",
    name: "Clapper",
    tagline: "Scene one, take one. Action.",
    description:
      "A film-set clapperboard system: raised cards wear the black-and-white striped clapstick across the top, filled cards are chalked slates with scene and take fields, headings are tall condensed chalk-white capitals, avatars are chalk-circled crew initials, dividers are a run of clapper stripes, progress runs along sprocket-holed film and badges are gaffer tape. Chalk white and slate yellow on studio black. Dark only. Built for film and video production, festivals, casting tools and media studios.",
    keywords: ["cinematic", "production", "bold", "studio"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Six+Caps&family=Work+Sans:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#141414",
    surface: "#1d1d1d",
    surfaceAlt: "#262626",
    text: "#f2f2f2",
    textMuted: "#a9a9a9",
    border: "#363636",
    borderStrong: "#7a7a7a",
    primary: "#f2f2f2",
    onPrimary: "#141414",
    accent: "#ffcc00",
    onAccent: "#141414",
    success: "#6fd38a",
    warning: "#ffcc00",
    danger: "#ff6b5e",
    info: "#6fb8ff",
    onStatus: "#141414",
    focus: "#ffcc00",
    overlay: "rgba(0, 0, 0, 0.8)",
  },
  type: {
    fontDisplay: '"Six Caps", "Arial Narrow", sans-serif',
    fontBody: '"Work Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.36,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.03em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 12px 26px -12px rgba(0,0,0,0.85)",
    shadowLg: "0 30px 60px -20px rgba(0,0,0,0.95)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.7, 0, 0.2, 1.3)",
    pressScale: 0.97,
  },
});

export default clapper;
