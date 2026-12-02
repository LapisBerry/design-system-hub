import { defineTheme } from "@dsh/core";

/** VHS. Videotape: on-screen display, tracking noise, chroma bleed (dark only). */
export const vhs = defineTheme({
  meta: {
    id: "vhs",
    name: "VHS",
    tagline: "Press PLAY to continue.",
    description:
      "A videotape system: headings carry a red and cyan chroma bleed, labels are set like an on-screen display with a PLAY triangle, a band of tracking noise drifts across raised cards, badges blink like a REC light, progress is a tape counter and dialogs flash up on a blue screen. Off-black with OSD white, REC red and signal cyan, in monospace. Dark only. Built for video and streaming tools, retro horror games, music videos and nostalgic campaigns.",
    keywords: ["retro", "video", "glitchy", "osd"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;1,400&display=swap",
  },
  color: {
    bg: "#0a0a12",
    surface: "#12121e",
    surfaceAlt: "#1b1b2b",
    text: "#f2f2f7",
    textMuted: "#b3b3c6",
    border: "#2c2c44",
    borderStrong: "#f2f2f7",
    primary: "#f2f2f7",
    onPrimary: "#0a0a12",
    accent: "#ff3b3b",
    onAccent: "#0a0a12",
    success: "#5cf27a",
    warning: "#ffd23f",
    danger: "#ff5a5a",
    info: "#4fb8ff",
    onStatus: "#0a0a12",
    focus: "#4fb8ff",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: '"Share Tech Mono", ui-monospace, monospace',
    fontBody: '"IBM Plex Mono", ui-monospace, monospace',
    fontMono: '"Share Tech Mono", ui-monospace, monospace',
    baseSize: 15,
    scaleRatio: 1.25,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.04em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "0px",
    radiusLg: "0px",
    radiusControl: "0px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "none",
    shadowMd: "0 0 0 1px rgba(242, 242, 247, 0.08), 0 18px 40px -18px rgba(0, 0, 0, 0.9)",
    shadowLg: "0 0 0 1px rgba(242, 242, 247, 0.12), 0 30px 60px -20px rgba(0, 0, 0, 0.95)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 50 },
  motion: {
    durationFast: "60ms",
    durationBase: "140ms",
    durationSlow: "260ms",
    easing: "steps(4, end)",
    easingEnter: "steps(3, end)",
    pressScale: 1,
  },
});

export default vhs;
