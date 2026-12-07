import { defineTheme } from "@dsh/core";

/** Storyboard. Film storyboards: marker-sketch panels, camera arrows, shot numbers (light only). */
export const storyboard = defineTheme({
  meta: {
    id: "storyboard",
    name: "Storyboard",
    tagline: "Frame by frame, before the camera rolls.",
    description:
      "A storyboard system: the page is a pinned production board, raised cards are storyboard panels with a thick black frame and a shot number tab, filled cards are grey marker washes with a camera-move arrow, avatars are thumbnail character sketches, buttons are bold marker strokes, badges are scene and take slates and dividers are a dashed cut line with scissors. Marker grey, ink black, director red and paper white. Light only. Built for film and video production, creative agencies, pitch decks and planning tools.",
    keywords: ["creative", "sketchy", "cinematic", "planned"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Grape+Nuts&family=Inter+Tight:wght@400;600&family=Courier+Prime&display=swap",
  },
  color: {
    bg: "#e8e6e2",
    surface: "#fdfcfa",
    surfaceAlt: "#efeeec",
    text: "#141414",
    textMuted: "#4a4846",
    border: "#d8d7d5",
    borderStrong: "#949493",
    primary: "#141414",
    onPrimary: "#ffffff",
    accent: "#e2180c",
    onAccent: "#ffffff",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#e2180c",
    overlay: "rgba(20, 20, 20, 0.5)",
  },
  type: {
    fontDisplay: "\"Grape Nuts\", cursive",
    fontBody: "\"Inter Tight\", system-ui, sans-serif",
    fontMono: "\"Courier Prime\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.33,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "1px",
    radiusMd: "2px",
    radiusLg: "3px",
    radiusControl: "3px",
    borderWidth: "3px",
    borderWidthStrong: "4px",
  },
  elevation: {
    shadowSm: "0 1px 0 rgba(20,20,20,0.14)",
    shadowMd: "0 2px 0 rgba(20,20,20,0.12), 0 6px 14px -6px rgba(20,20,20,0.22)",
    shadowLg: "0 3px 0 rgba(20,20,20,0.12), 0 18px 36px -16px rgba(20,20,20,0.3)",
    shadowControl: "0 1px 0 rgba(20,20,20,0.2)",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "90ms",
    durationBase: "160ms",
    durationSlow: "260ms",
    easing: "cubic-bezier(0.2, 0, 0, 1)",
    easingEnter: "cubic-bezier(0.1, 0.9, 0.2, 1)",
    pressScale: 0.97,
  },
});

export default storyboard;
