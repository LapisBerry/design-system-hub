import { defineTheme } from "@dsh/core";

/** Camo. Military surplus: camo blobs, stencils, dog tags (light only). */
export const camo = defineTheme({
  meta: {
    id: "camo",
    name: "Camo",
    tagline: "Field-ready. Mission-built.",
    description:
      "A military-surplus system: filled cards are printed in woodland camouflage blobs, headings are spray-stencilled with the bridges left in, avatars are stamped dog tags with a notch and chain hole, raised cards close with a pair of ammo-box latches, dividers are canvas webbing with a buckle, progress is olive webbing with stitch marks and badges are stencilled patches. Olive drab and coyote brown on khaki. Built for outdoor and survival gear, airsoft and paintball, fitness bootcamps and rugged products.",
    keywords: ["rugged", "tactical", "outdoorsy", "utilitarian"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Black+Ops+One&family=Barlow+Semi+Condensed:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#dcdcc8",
    surface: "#ebebdc",
    surfaceAlt: "#cfcfb8",
    text: "#1c1e14",
    textMuted: "#474a38",
    border: "#b8b89c",
    borderStrong: "#1c1e14",
    primary: "#4b5320",
    onPrimary: "#ffffff",
    accent: "#8a6d3b",
    onAccent: "#ffffff",
    success: "#3e6b2e",
    warning: "#7a5400",
    danger: "#a3261b",
    info: "#3a5a6a",
    onStatus: "#ffffff",
    focus: "#c46a1a",
    overlay: "rgba(28, 30, 20, 0.6)",
  },
  type: {
    fontDisplay: '"Black Ops One", "Impact", sans-serif',
    fontBody: '"Barlow Semi Condensed", "Arial Narrow", sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.04em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(28,30,20,0.2)",
    shadowMd: "0 8px 18px -10px rgba(28,30,20,0.4)",
    shadowLg: "0 24px 44px -16px rgba(28,30,20,0.45)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "90ms",
    durationBase: "180ms",
    durationSlow: "300ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default camo;
