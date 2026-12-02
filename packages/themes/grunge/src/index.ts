import { defineTheme } from "@dsh/core";

/** Grunge. 90s grunge: dripping paint, duct tape, flannel (dark only). */
export const grunge = defineTheme({
  meta: {
    id: "grunge",
    name: "Grunge",
    tagline: "Loud, torn and plugged in.",
    description:
      "A nineties-grunge system: headings drip with wet paint, raised cards are taped down with strips of silver duct tape at the corners, filled cards are flannel plaid, avatars are pin-back badges held with a safety pin, dividers are a strip of duct tape, buttons are scuffed and the page is a scratched, smoky stage. Bone and blood red on stage black. Dark only. Built for bands and gigs, skate and streetwear, indie record labels and alternative culture.",
    keywords: ["raw", "rebellious", "loud", "textured"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Rubik+Wet+Paint&family=Work+Sans:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#181614",
    surface: "#211e1b",
    surfaceAlt: "#2a2622",
    text: "#ece6dc",
    textMuted: "#b0a796",
    border: "#3a342d",
    borderStrong: "#6e6556",
    primary: "#c8b88a",
    onPrimary: "#181614",
    accent: "#d64545",
    onAccent: "#ffffff",
    success: "#8fc98a",
    warning: "#e6c35c",
    danger: "#ff7a6a",
    info: "#8ab0d8",
    onStatus: "#181614",
    focus: "#d64545",
    overlay: "rgba(0, 0, 0, 0.8)",
  },
  type: {
    fontDisplay: '"Rubik Wet Paint", "Impact", sans-serif',
    fontBody: '"Work Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 12px 26px -12px rgba(0,0,0,0.85)",
    shadowLg: "0 30px 60px -20px rgba(0,0,0,0.95)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.3, 0.4, 1)",
    pressScale: 0.96,
  },
});

export default grunge;
