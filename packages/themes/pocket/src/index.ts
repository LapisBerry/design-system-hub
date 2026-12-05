import { defineTheme } from "@dsh/core";

/** Pocket. Handheld console LCD: four shades of pea green, pixel sprites (light only). */
export const pocket = defineTheme({
  meta: {
    id: "pocket",
    name: "Pocket",
    tagline: "Press start to continue.",
    description:
      "A handheld-console system: everything is drawn in four shades of pea-soup green on a reflective LCD, raised cards are the screen set in a grey bezel with a little battery lamp, filled cards carry the faint pixel grid of the display, avatars are 8x8 sprite faces, buttons are rubbery purple-grey A and B keys, dividers are a dotted pixel line, progress is a chunky segmented health bar and headings are a crisp dot-matrix pixel face. Four LCD greens with a magenta button accent. Built for retro games, indie game studios, toys and playful dashboards.",
    keywords: ["retro", "pixelated", "playful", "nostalgic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=DotGothic16&family=Atkinson+Hyperlegible:wght@400;700&family=Share+Tech+Mono&display=swap",
  },
  color: {
    bg: "#c4cfa1",
    surface: "#d4ddb2",
    surfaceAlt: "#b3c08c",
    text: "#1f2a14",
    textMuted: "#3f4d2a",
    border: "#8b9a66",
    borderStrong: "#2f3d1f",
    primary: "#2f3d1f",
    onPrimary: "#d4ddb2",
    accent: "#8a2a6a",
    onAccent: "#ffffff",
    success: "#2f3d1f",
    warning: "#5a4a00",
    danger: "#8a2a2a",
    info: "#2f3d1f",
    onStatus: "#ffffff",
    focus: "#8a2a6a",
    overlay: "rgba(31, 42, 20, 0.5)",
  },
  type: {
    fontDisplay: '"DotGothic16", system-ui, sans-serif',
    fontBody: '"Atkinson Hyperlegible", system-ui, sans-serif',
    fontMono: '"Share Tech Mono", ui-monospace, monospace',
    baseSize: 15,
    scaleRatio: 1.25,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.04em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "2px",
    radiusLg: "4px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "none",
    shadowMd: "none",
    shadowLg: "none",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "90ms",
    durationBase: "180ms",
    durationSlow: "320ms",
    easing: "steps(3, end)",
    easingEnter: "steps(4, end)",
    pressScale: 0.97,
  },
});

export default pocket;
