import { defineTheme } from "@dsh/core";

/** Tintype. Tintype studio: dark metal plates, sepia vignettes, brass mats (dark only). */
export const tintype = defineTheme({
  meta: {
    id: "tintype",
    name: "Tintype",
    tagline: "Hold still for the plate.",
    description:
      "A tintype-photography system: the page is a dark japanned iron plate, raised cards sit in an embossed brass mat with an arched window, filled cards carry the silvery collodion sheen with soft vignetting, avatars are oval portraits fading to black at the edge, dividers are a stamped brass beading, buttons are brass push-plates and headings are a crisp Victorian small-capital serif. Silver, brass and sepia on iron black. Dark only. Built for photographers, heritage and history, whiskey and barbershops, and storytelling.",
    keywords: ["antique", "moody", "patient", "crafted"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Sedan+SC&family=Spectral:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#16130f",
    surface: "#1f1b16",
    surfaceAlt: "#29231c",
    text: "#ece3d2",
    textMuted: "#bfb19a",
    border: "#3a3127",
    borderStrong: "#8c7a5a",
    primary: "#d7b46a",
    onPrimary: "#16130f",
    accent: "#c99a9a",
    onAccent: "#16130f",
    success: "#a7c99a",
    warning: "#e6c06a",
    danger: "#ff8f7e",
    info: "#a9b8c4",
    onStatus: "#16130f",
    focus: "#d7b46a",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Sedan SC", Georgia, serif',
    fontBody: '"Spectral", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.25,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.08em",
    trackingLabel: "0.2em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "8px",
    radiusControl: "3px",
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
    durationFast: "200ms",
    durationBase: "380ms",
    durationSlow: "640ms",
    easing: "cubic-bezier(0.45, 0, 0.25, 1)",
    easingEnter: "cubic-bezier(0.22, 0.8, 0.3, 1)",
    pressScale: 0.99,
  },
});

export default tintype;
