import { defineTheme } from "@dsh/core";

/** Campfire. Summer camp: crackling embers, felt patches, pine silhouettes (dark only). */
export const campfire = defineTheme({
  meta: {
    id: "campfire",
    name: "Campfire",
    tagline: "Pull up a log.",
    description:
      "A summer-camp system: the page is a dark forest night with pine silhouettes along the bottom and drifting embers, raised cards are canvas tent panels warmed by firelight from below, filled cards are a plaid wool blanket, avatars are embroidered camp patches with a merrowed edge, buttons glow like embers on hover, dividers are a split-log rail, the spinner is a flickering flame and headings are a rough hand-lettered marker face. Ember orange, pine green and marshmallow cream on night. Dark only. Built for camps and outdoor education, scouting, festivals and adventure brands.",
    keywords: ["cosy", "adventurous", "nostalgic", "warm"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Rock+Salt&family=Fira+Sans:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#121a16",
    surface: "#1a241f",
    surfaceAlt: "#212e28",
    text: "#f6eedd",
    textMuted: "#c6bca8",
    border: "#33443a",
    borderStrong: "#6b7f6a",
    primary: "#ff9447",
    onPrimary: "#121a16",
    accent: "#f2e1b8",
    onAccent: "#121a16",
    success: "#9fd49a",
    warning: "#f6c85a",
    danger: "#ff8270",
    info: "#9cc6e4",
    onStatus: "#121a16",
    focus: "#ff9447",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Rock Salt", cursive',
    fontBody: '"Fira Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "8px",
    radiusLg: "14px",
    radiusControl: "8px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.5)",
    shadowMd: "0 10px 22px -12px rgba(0,0,0,0.8)",
    shadowLg: "0 24px 48px -22px rgba(0,0,0,0.9)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "440ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.35, 1)",
    pressScale: 0.97,
  },
});

export default campfire;
