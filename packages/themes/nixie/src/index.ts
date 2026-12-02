import { defineTheme } from "@dsh/core";

/** Nixie. Nixie tubes: glowing orange numerals behind anode mesh (dark only). */
export const nixie = defineTheme({
  meta: {
    id: "nixie",
    name: "Nixie",
    tagline: "Numbers glowing in the glass.",
    description:
      "A cold-cathode display system: headings glow orange like neon numerals inside glass tubes, avatars are smoked-glass tubes with a honeycomb anode mesh behind the initials, badges and progress are lit segments, cards are smoked glass panels over a fine mesh, and a copper rule runs through every divider. Dark only. Built for clocks and timers, audio gear, maker projects and data readouts with warmth.",
    keywords: ["glowing", "vintage tech", "warm", "precise"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Nixie+One&family=Nunito+Sans:wght@400;600;800&family=Share+Tech+Mono&display=swap",
  },
  color: {
    bg: "#0f0c0a",
    surface: "#1a1512",
    surfaceAlt: "#241d18",
    text: "#f3e6d6",
    textMuted: "#b8a38c",
    border: "#3a2f27",
    borderStrong: "#ff8a2a",
    primary: "#ff7a1a",
    onPrimary: "#0f0c0a",
    accent: "#c98b5a",
    onAccent: "#0f0c0a",
    success: "#9bd77a",
    warning: "#ffc04d",
    danger: "#ff5a3d",
    info: "#8cc6ff",
    onStatus: "#0f0c0a",
    focus: "#ffc04d",
    overlay: "rgba(0, 0, 0, 0.75)",
  },
  type: {
    fontDisplay: '"Nixie One", "Courier New", monospace',
    fontBody: '"Nunito Sans", system-ui, sans-serif',
    fontMono: '"Share Tech Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.04em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 10px 24px -10px rgba(0,0,0,0.85)",
    shadowLg: "0 28px 56px -20px rgba(0,0,0,0.95)",
    shadowControl: "0 0 14px -2px rgba(255,122,26,0.45)",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "120ms",
    durationBase: "240ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    pressScale: 0.97,
  },
});

export default nixie;
