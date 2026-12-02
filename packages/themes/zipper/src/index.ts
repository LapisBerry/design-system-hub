import { defineTheme } from "@dsh/core";

/** Zipper. Zip fasteners: interlocking teeth, pulls, canvas (light only). */
export const zipper = defineTheme({
  meta: {
    id: "zipper",
    name: "Zipper",
    tagline: "Pull the tab, open it up.",
    description:
      "A zip-fastener system: dividers are interlocking metal zipper teeth with a pull tab at one end, raised cards are pockets edged with a zip along the top, avatars are round zipper pulls with a ring, progress zips closed tooth by tooth, filled cards are heavy canvas with a stitched seam, headings are a tall condensed sans and buttons carry a gunmetal edge. Rust orange and denim slate on canvas grey. Built for outdoor gear, bags and apparel, travel and luggage, and utility brands.",
    keywords: ["utilitarian", "tactile", "outdoorsy", "sturdy"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Mohave:wght@400;500;700&family=Work+Sans:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#eef0f2",
    surface: "#ffffff",
    surfaceAlt: "#e2e5e8",
    text: "#1b2228",
    textMuted: "#49525a",
    border: "#c8cdd2",
    borderStrong: "#1b2228",
    primary: "#a84c19",
    onPrimary: "#ffffff",
    accent: "#4a5b8c",
    onAccent: "#ffffff",
    success: "#2e7d32",
    warning: "#8a5900",
    danger: "#c62828",
    info: "#2f5f86",
    onStatus: "#ffffff",
    focus: "#a84c19",
    overlay: "rgba(27, 34, 40, 0.55)",
  },
  type: {
    fontDisplay: '"Mohave", "Arial Narrow", sans-serif',
    fontBody: '"Work Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.32,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 700,
    trackingDisplay: "0.02em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(27,34,40,0.15)",
    shadowMd: "0 10px 20px -10px rgba(27,34,40,0.32)",
    shadowLg: "0 26px 50px -20px rgba(27,34,40,0.38)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "90ms",
    durationBase: "180ms",
    durationSlow: "300ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.1, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default zipper;
