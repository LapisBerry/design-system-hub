import { defineTheme } from "@dsh/core";

/** Wrap. Packaging: bubble wrap, FRAGILE tape, squishy buttons (light only). */
export const wrap = defineTheme({
  meta: {
    id: "wrap",
    name: "Wrap",
    tagline: "Handle with care. Pop responsibly.",
    description:
      "A packaging system: filled cards are sheets of bubble wrap with glossy domes, raised cards are taped shut with a FRAGILE strip across the corner, avatars are single plump bubbles and the popped ones flatten, buttons squish down like a bubble when pressed, dividers are a strip of packing tape and progress pops bubbles as it fills. Courier blue and parcel green on polythene grey. Built for shipping and e-commerce, delivery tracking, moving services and playful product launches.",
    keywords: ["playful", "tactile", "packaging", "bouncy"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Rubik+Bubbles&family=DM+Sans:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#eef1f4",
    surface: "#ffffff",
    surfaceAlt: "#e1e6ec",
    text: "#161b26",
    textMuted: "#475063",
    border: "#cbd3de",
    borderStrong: "#161b26",
    primary: "#3b5bdb",
    onPrimary: "#ffffff",
    accent: "#12b886",
    onAccent: "#161b26",
    success: "#2b8a3e",
    warning: "#8a5900",
    danger: "#c92a2a",
    info: "#1c7ed6",
    onStatus: "#ffffff",
    focus: "#12b886",
    overlay: "rgba(22, 27, 38, 0.5)",
  },
  type: {
    fontDisplay: '"Rubik Bubbles", "Arial Rounded MT Bold", sans-serif',
    fontBody: '"DM Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "16px",
    radiusLg: "22px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(22,27,38,0.12)",
    shadowMd: "0 10px 22px -10px rgba(22,27,38,0.28)",
    shadowLg: "0 26px 50px -20px rgba(22,27,38,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "90ms",
    durationBase: "180ms",
    durationSlow: "320ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.6, 0.5, 1)",
    pressScale: 0.9,
  },
});

export default wrap;
