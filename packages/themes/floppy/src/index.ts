import { defineTheme } from "@dsh/core";

/** Floppy. Floppy disks: metal shutters, labels, pixel type (light only). */
export const floppy = defineTheme({
  meta: {
    id: "floppy",
    name: "Floppy",
    tagline: "Insert disk two of nine.",
    description:
      "A floppy-disk system: raised cards are disks with a sliding metal shutter at the top and a lined paper label, avatars are tiny disks with their shutter and hub, headings are blocky pixel letters, buttons carry a write-protect notch in the corner, dividers are the ruled lines of a disk label and progress copies block by block. Charcoal plastic and label orange on beige casing. Built for retro computing, file tools, archives and nostalgic portfolios.",
    keywords: ["retro", "digital", "nostalgic", "techy"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#e8e8e4",
    surface: "#f6f6f3",
    surfaceAlt: "#dcdcd6",
    text: "#1c1c1e",
    textMuted: "#4a4a4e",
    border: "#c5c5be",
    borderStrong: "#1c1c1e",
    primary: "#2b2b2b",
    onPrimary: "#ffffff",
    accent: "#e85d04",
    onAccent: "#ffffff",
    success: "#2e7d32",
    warning: "#8a5900",
    danger: "#c62828",
    info: "#2f5aa8",
    onStatus: "#ffffff",
    focus: "#e85d04",
    overlay: "rgba(28, 28, 30, 0.55)",
  },
  type: {
    fontDisplay: '"Pixelify Sans", "Courier New", monospace',
    fontBody: '"IBM Plex Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 600,
    trackingDisplay: "0em",
    trackingLabel: "0.08em",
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
    shadowSm: "0 1px 1px rgba(28,28,30,0.15)",
    shadowMd: "0 2px 0 #b8b8b0, 0 10px 20px -12px rgba(28,28,30,0.35)",
    shadowLg: "0 4px 0 #b8b8b0, 0 26px 50px -20px rgba(28,28,30,0.4)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "60ms",
    durationBase: "120ms",
    durationSlow: "240ms",
    easing: "steps(4, end)",
    easingEnter: "steps(3, end)",
    pressScale: 0.98,
  },
});

export default floppy;
