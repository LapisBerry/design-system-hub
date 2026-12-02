import { defineTheme } from "@dsh/core";

/** Tackle. Tackle boxes: compartments, bobbers, lures, reels (light only). */
export const tackle = defineTheme({
  meta: {
    id: "tackle",
    name: "Tackle",
    tagline: "Something's biting.",
    description:
      "A fishing-tackle-box system: filled cards are tackle trays split into compartments, avatars are red-and-white bobbers with a band, buttons are glossy lure-bodied pills with a scale pattern, dividers are fishing line with a hook at the end, the spinner is a reel spool and progress unwinds line. Lure pink and spinner gold on pond green. Built for outdoor hobbies, fishing and boating, local guides and weekend-adventure apps.",
    keywords: ["outdoorsy", "playful", "hobby", "lakeside"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Ranchers&family=Asap:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#e6eee9",
    surface: "#f6faf7",
    surfaceAlt: "#d8e3dc",
    text: "#14211b",
    textMuted: "#43544b",
    border: "#bccbc2",
    borderStrong: "#14211b",
    primary: "#c2185b",
    onPrimary: "#ffffff",
    accent: "#f9a825",
    onAccent: "#14211b",
    success: "#2e7046",
    warning: "#8a5900",
    danger: "#b3261e",
    info: "#24618a",
    onStatus: "#ffffff",
    focus: "#c2185b",
    overlay: "rgba(20, 33, 27, 0.55)",
  },
  type: {
    fontDisplay: '"Ranchers", "Arial Black", sans-serif',
    fontBody: '"Asap", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "16px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(20,33,27,0.15)",
    shadowMd: "0 8px 18px -8px rgba(20,33,27,0.3)",
    shadowLg: "0 24px 44px -16px rgba(20,33,27,0.4)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "380ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.4, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default tackle;
