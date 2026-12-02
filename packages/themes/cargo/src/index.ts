import { defineTheme } from "@dsh/core";

/** Cargo. Shipping containers: corrugated doors, codes, stacks (light only). */
export const cargo = defineTheme({
  meta: {
    id: "cargo",
    name: "Cargo",
    tagline: "Stacked, sealed and shipped.",
    description:
      "A shipping-container system: raised cards are corrugated container doors with locking bars, filled cards are stacked boxes in mixed container colours, avatars are round seal tags, badges are stencilled container codes, dividers are a striped dock edge, progress is a stack of containers filling a quay and headings are tall stencilled port lettering. Harbour blue and container orange on steel grey. Built for logistics and freight, supply-chain dashboards, warehousing and trade platforms.",
    keywords: ["industrial", "logistical", "sturdy", "stencilled"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Big+Shoulders+Stencil+Display:wght@600;700;800&family=IBM+Plex+Sans:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#e9edf0",
    surface: "#f7f9fa",
    surfaceAlt: "#dde3e8",
    text: "#16202b",
    textMuted: "#45515e",
    border: "#c5cfd8",
    borderStrong: "#16202b",
    primary: "#1d4f91",
    onPrimary: "#ffffff",
    accent: "#e05a1b",
    onAccent: "#ffffff",
    success: "#2e7d32",
    warning: "#8a5900",
    danger: "#c62828",
    info: "#1d4f91",
    onStatus: "#ffffff",
    focus: "#e05a1b",
    overlay: "rgba(22, 32, 43, 0.55)",
  },
  type: {
    fontDisplay: '"Big Shoulders Stencil Display", "Impact", sans-serif',
    fontBody: '"IBM Plex Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 800,
    trackingDisplay: "0.02em",
    trackingLabel: "0.1em",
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
    shadowSm: "0 1px 2px rgba(22,32,43,0.15)",
    shadowMd: "0 10px 20px -10px rgba(22,32,43,0.35)",
    shadowLg: "0 26px 50px -20px rgba(22,32,43,0.4)",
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

export default cargo;
