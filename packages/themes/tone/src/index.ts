import { defineTheme } from "@dsh/core";

/** Tone. Manga: screentone dots, speed lines, thick panel borders (light only). */
export const tone = defineTheme({
  meta: {
    id: "tone",
    name: "Tone",
    tagline: "Cut to the next panel.",
    description:
      "A manga-page system: every card is a panel with a heavy ink border and white gutters, filled cards and avatars are shaded with screentone dots, interactive cards burst with speed lines on hover, headings get an angled sound-effect slant and dialogs open like a splash panel. Pure black ink on white paper with gray tones, in a bold Japanese gothic. Light only. Built for comics and webtoon readers, fan communities, games and storytelling apps.",
    keywords: ["manga", "monochrome", "ink", "dynamic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=M+PLUS+1p:wght@400;500;700;800&family=M+PLUS+1+Code:wght@400;600&display=swap",
  },
  color: {
    bg: "#f4f4f2",
    surface: "#ffffff",
    surfaceAlt: "#e6e6e3",
    text: "#0d0d0d",
    textMuted: "#474747",
    border: "#bcbcbc",
    borderStrong: "#0d0d0d",
    primary: "#0d0d0d",
    onPrimary: "#ffffff",
    accent: "#3d3d3d",
    onAccent: "#ffffff",
    success: "#2d6a36",
    warning: "#8a5a00",
    danger: "#b3202c",
    info: "#1f4f8a",
    onStatus: "#ffffff",
    focus: "#1f4f8a",
    overlay: "rgba(13, 13, 13, 0.5)",
  },
  type: {
    fontDisplay: '"Dela Gothic One", "Arial Black", sans-serif',
    fontBody: '"M PLUS 1p", system-ui, sans-serif',
    fontMono: '"M PLUS 1 Code", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.04em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "0px",
    radiusLg: "0px",
    radiusControl: "0px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "none",
    shadowMd: "none",
    shadowLg: "6px 6px 0 #0d0d0d",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 50 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "300ms",
    easing: "cubic-bezier(0.7, 0, 0.3, 1)",
    easingEnter: "cubic-bezier(0.2, 1.4, 0.4, 1)",
    pressScale: 0.96,
  },
});

export default tone;
