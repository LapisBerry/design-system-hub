import { defineTheme } from "@dsh/core";

/** Reactor. Control room: mint-green consoles, annunciator tiles, toggle guards (light only). */
export const reactor = defineTheme({
  meta: {
    id: "reactor",
    name: "Reactor",
    tagline: "All readings nominal.",
    description:
      "A control-room system: raised cards are mint-green steel console panels with engraved labels and a bevelled lip, filled cards are an annunciator grid of backlit tiles, avatars are round indicator lamps with a chrome bezel, buttons are chunky square push-buttons under a hinged safety guard, badges are engraved tag plates, dividers are a hazard-taped rule, progress is an analogue bar meter with a red zone and headings are a clean, technical sans. Console mint, lamp amber and alarm red on equipment grey. Built for monitoring and operations dashboards, infrastructure and energy, industrial software and simulation games.",
    keywords: ["technical", "reliable", "mid-century", "serious"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Share+Tech&family=Barlow:wght@400;500;600&family=Share+Tech+Mono&display=swap",
  },
  color: {
    bg: "#d6e3dc",
    surface: "#e8f1ec",
    surfaceAlt: "#c8d8cf",
    text: "#17221e",
    textMuted: "#44544d",
    border: "#a9bfb3",
    borderStrong: "#2d4a3e",
    primary: "#2d4a3e",
    onPrimary: "#ffffff",
    accent: "#9a5a00",
    onAccent: "#ffffff",
    success: "#2e7a3e",
    warning: "#8a5a00",
    danger: "#b8231e",
    info: "#2a5a86",
    onStatus: "#ffffff",
    focus: "#9a5a00",
    overlay: "rgba(23, 34, 30, 0.5)",
  },
  type: {
    fontDisplay: '"Share Tech", system-ui, sans-serif',
    fontBody: '"Barlow", system-ui, sans-serif',
    fontMono: '"Share Tech Mono", ui-monospace, monospace',
    baseSize: 15,
    scaleRatio: 1.25,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.06em",
    trackingLabel: "0.16em",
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
    shadowSm: "0 1px 2px rgba(23,34,30,0.12)",
    shadowMd: "0 10px 22px -12px rgba(23,34,30,0.28)",
    shadowLg: "0 24px 48px -22px rgba(23,34,30,0.32)",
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

export default reactor;
