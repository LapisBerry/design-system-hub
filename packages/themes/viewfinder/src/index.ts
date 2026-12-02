import { defineTheme } from "@dsh/core";

/** Viewfinder. Camera viewfinders: focus brackets, REC dot, thirds grid (dark only). */
export const viewfinder = defineTheme({
  meta: {
    id: "viewfinder",
    name: "Viewfinder",
    tagline: "Focus. Expose. Shoot.",
    description:
      "A camera-viewfinder system: raised cards are framed by focus brackets at the corners, filled cards show a rule-of-thirds grid, avatars are autofocus points that lock in yellow, badges blink like the red REC dot, dividers are an exposure scale from minus two to plus two, progress is a segmented battery meter and the spinner is an aperture iris. Focus yellow and record red on a black screen. Dark only. Built for photo and video apps, creator tools, camera gear and film festivals.",
    keywords: ["technical", "hud", "precise", "cinematic"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Sometype+Mono:wght@400;500;700&family=Inter:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#121314",
    surface: "#1b1c1e",
    surfaceAlt: "#242528",
    text: "#f2f2f0",
    textMuted: "#a8a9ab",
    border: "#333438",
    borderStrong: "#6a6b70",
    primary: "#ffd60a",
    onPrimary: "#121314",
    accent: "#ff3b30",
    onAccent: "#ffffff",
    success: "#34c759",
    warning: "#ffd60a",
    danger: "#ff6b60",
    info: "#64b5ff",
    onStatus: "#121314",
    focus: "#ffd60a",
    overlay: "rgba(0, 0, 0, 0.78)",
  },
  type: {
    fontDisplay: '"Sometype Mono", ui-monospace, monospace',
    fontBody: '"Inter", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 15,
    scaleRatio: 1.27,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 500,
    trackingDisplay: "0em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "3px",
    radiusLg: "4px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 10px 24px -12px rgba(0,0,0,0.85)",
    shadowLg: "0 28px 56px -20px rgba(0,0,0,0.95)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 30, controlMd: 38, controlLg: 46 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default viewfinder;
