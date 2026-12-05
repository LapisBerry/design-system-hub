import { defineTheme } from "@dsh/core";

/** Evidence. Forensics: evidence bags, chain-of-custody tags, crime-scene tape (light only). */
export const evidence = defineTheme({
  meta: {
    id: "evidence",
    name: "Evidence",
    tagline: "Chain of custody, signed and sealed.",
    description:
      "A forensics system: raised cards are clear evidence bags with a red tamper-seal strip across the top and a white write-on block, filled cards are fingerprint-dusting powder with a faint whorl, avatars are numbered evidence markers in yellow tent shapes, buttons are sealed with a perforated tear strip, badges are case-number tags, dividers are yellow-and-black scene tape, progress is a chain-of-custody log filling signature by signature and headings are a sturdy, typewritten slab. Scene-tape yellow, seal red and evidence-bag brown on manila. Built for legal and compliance tools, true crime and podcasts, puzzle and mystery games, and audit apps.",
    keywords: ["procedural", "serious", "investigative", "precise"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Glegoo:wght@400;700&family=Roboto:wght@400;500;700&family=Cutive+Mono&display=swap",
  },
  color: {
    bg: "#e8e4d8",
    surface: "#ffffff",
    surfaceAlt: "#ddd8ca",
    text: "#15191e",
    textMuted: "#485058",
    border: "#c8cfd6",
    borderStrong: "#1f2a36",
    primary: "#3a2a1a",
    onPrimary: "#ffffff",
    accent: "#8a1e1e",
    onAccent: "#ffffff",
    success: "#2e6e3a",
    warning: "#8a5a00",
    danger: "#b0141e",
    info: "#1f4f8a",
    onStatus: "#ffffff",
    focus: "#8a1e1e",
    overlay: "rgba(21, 25, 30, 0.5)",
  },
  type: {
    fontDisplay: '"Glegoo", Georgia, serif',
    fontBody: '"Roboto", system-ui, sans-serif',
    fontMono: '"Cutive Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "0.01em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "3px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(21,25,30,0.12)",
    shadowMd: "0 10px 22px -12px rgba(21,25,30,0.28)",
    shadowLg: "0 24px 48px -22px rgba(21,25,30,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "cubic-bezier(0.3, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.3, 1)",
    pressScale: 0.96,
  },
});

export default evidence;
