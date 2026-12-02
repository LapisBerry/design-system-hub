import { defineTheme } from "@dsh/core";

/** Dossier. Classified files: manila folders, stamps, redaction bars (light only). */
export const dossier = defineTheme({
  meta: {
    id: "dossier",
    name: "Dossier",
    tagline: "Eyes only. Burn after reading.",
    description:
      "A classified-file system: cards are manila folders with a tab on top, headings are stamped in red, sensitive text can be hidden under black redaction bars, badges are rubber-stamped CLASSIFIED style boxes, a paper clip pins raised cards, avatars are mugshot-style ID photos with a height chart and dividers are a perforated tear-off line. Slate ink and stamp red on manila. Built for mystery and spy games, investigative journalism, security tools and puzzle hunts.",
    keywords: ["secretive", "bureaucratic", "stamped", "intriguing"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Cutive+Mono&family=IBM+Plex+Sans+Condensed:wght@400;600;700&display=swap",
  },
  color: {
    bg: "#ecdcae",
    surface: "#fbf3dc",
    surfaceAlt: "#e2cf9c",
    text: "#1f2a44",
    textMuted: "#4d4a3c",
    border: "#cdb886",
    borderStrong: "#1f2a44",
    primary: "#1f2a44",
    onPrimary: "#ffffff",
    accent: "#d62828",
    onAccent: "#ffffff",
    success: "#2e6b3a",
    warning: "#8a5900",
    danger: "#b0201c",
    info: "#2f4f7f",
    onStatus: "#ffffff",
    focus: "#d62828",
    overlay: "rgba(31, 42, 68, 0.55)",
  },
  type: {
    fontDisplay: '"Cutive Mono", "Courier New", monospace',
    fontBody: '"IBM Plex Sans Condensed", "Arial Narrow", sans-serif',
    fontMono: '"Cutive Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "3px",
    radiusLg: "4px",
    radiusControl: "2px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 1px rgba(31,42,68,0.2)",
    shadowMd: "2px 3px 0 rgba(31,42,68,0.12), 0 10px 20px -12px rgba(31,42,68,0.35)",
    shadowLg: "0 24px 44px -18px rgba(31,42,68,0.4)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "100ms",
    durationBase: "200ms",
    durationSlow: "340ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.4, 0.4, 1)",
    pressScale: 0.97,
  },
});

export default dossier;
