import { defineTheme } from "@dsh/core";

/** Picado. Papel picado: cut tissue flags, punched banners (light only). */
export const picado = defineTheme({
  meta: {
    id: "picado",
    name: "Picado",
    tagline: "String it up for the fiesta.",
    description:
      "A cut-tissue banner system: dividers are strings of scalloped paper flags, raised cards hang a punched tissue banner along the top, avatars are little picado flags with cut-out holes, badges are pinked paper tags and buttons flutter when hovered. Hot pink, turquoise, marigold and violet on a blush page. Built for celebrations and events, restaurants and cafés, community festivals and invitations.",
    keywords: ["festive", "papercut", "bright", "handmade"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Chela+One&family=Mulish:wght@400;600;800&family=Space+Mono:wght@400;700&display=swap",
  },
  color: {
    bg: "#fdf3f7",
    surface: "#ffffff",
    surfaceAlt: "#fbe4ee",
    text: "#2a1430",
    textMuted: "#5e4a63",
    border: "#f0c9d8",
    borderStrong: "#2a1430",
    primary: "#c2187a",
    onPrimary: "#ffffff",
    accent: "#0a8f8a",
    onAccent: "#ffffff",
    success: "#24803a",
    warning: "#9a5a00",
    danger: "#c21a1a",
    info: "#5b2bb5",
    onStatus: "#ffffff",
    focus: "#ff8a00",
    overlay: "rgba(42, 20, 48, 0.5)",
  },
  type: {
    fontDisplay: '"Chela One", "Arial Black", sans-serif',
    fontBody: '"Mulish", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 800,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.04em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "8px",
    radiusLg: "12px",
    radiusControl: "6px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(120,20,80,0.15)",
    shadowMd: "0 8px 18px -8px rgba(120,20,80,0.3)",
    shadowLg: "0 22px 44px -16px rgba(120,20,80,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "360ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.5, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default picado;
