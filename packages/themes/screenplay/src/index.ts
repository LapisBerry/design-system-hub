import { defineTheme } from "@dsh/core";

/** Screenplay. Screenplays: sluglines, brass brads, index cards (light only). */
export const screenplay = defineTheme({
  meta: {
    id: "screenplay",
    name: "Screenplay",
    tagline: "INT. COFFEE SHOP - DAY.",
    description:
      "A screenplay-manuscript system: headings are set like scene sluglines in all-caps typewriter type, raised cards are script pages held by two brass brads in the margin, filled cards are index cards from a story wall with a red top rule, avatars are character-name cues in a box, dividers read like a CUT TO transition, badges are revision-colour tabs and progress is a page count. Typewriter black and revision blue on bond paper. Built for writing tools, film schools, production offices and storytelling platforms.",
    keywords: ["literary", "cinematic", "typewritten", "minimal"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Courier+Prime:ital,wght@0,400;0,700;1,400&family=IBM+Plex+Sans:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fcfcf8",
    surface: "#ffffff",
    surfaceAlt: "#f1f1ea",
    text: "#1f1f1f",
    textMuted: "#4f4f4a",
    border: "#d9d9cf",
    borderStrong: "#1f1f1f",
    primary: "#1f1f1f",
    onPrimary: "#ffffff",
    accent: "#2a7de1",
    onAccent: "#ffffff",
    success: "#2e7d32",
    warning: "#8a5900",
    danger: "#c41e3a",
    info: "#2a7de1",
    onStatus: "#ffffff",
    focus: "#2a7de1",
    overlay: "rgba(31, 31, 31, 0.5)",
  },
  type: {
    fontDisplay: '"Courier Prime", "Courier New", monospace',
    fontBody: '"IBM Plex Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.2,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 700,
    trackingDisplay: "0em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "2px",
    radiusLg: "3px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 1px rgba(31,31,31,0.12)",
    shadowMd: "0 8px 18px -10px rgba(31,31,31,0.25)",
    shadowLg: "0 22px 40px -16px rgba(31,31,31,0.3)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.3, 1)",
    pressScale: 0.98,
  },
});

export default screenplay;
