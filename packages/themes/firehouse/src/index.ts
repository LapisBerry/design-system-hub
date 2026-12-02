import { defineTheme } from "@dsh/core";

/** Firehouse. Vintage fire engines: gold pinstripes, shields, chrome (dark only). */
export const firehouse = defineTheme({
  meta: {
    id: "firehouse",
    name: "Firehouse",
    tagline: "Engine 9, ready to roll.",
    description:
      "A vintage-fire-engine system: raised cards are edged with gold-leaf pinstriping and a scrolled corner, filled cards are diamond-plate steel, avatars are firefighter shield badges in red and gold, dividers are a polished chrome grab rail, progress climbs ladder rungs, headings are a wide engraved gold-leaf face and buttons are glossy engine-red enamel. Engine red and gold leaf on night-shift black. Dark only. Built for emergency services, community volunteers, safety training and heritage museums.",
    keywords: ["heroic", "vintage", "polished", "bold"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Diplomata+SC&family=Barlow+Semi+Condensed:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#161212",
    surface: "#201a1a",
    surfaceAlt: "#2a2222",
    text: "#f5eee8",
    textMuted: "#b8aaa4",
    border: "#3a2e2e",
    borderStrong: "#7a6a66",
    primary: "#ff5a4f",
    onPrimary: "#161212",
    accent: "#e0b84a",
    onAccent: "#161212",
    success: "#7fd18a",
    warning: "#f2cf73",
    danger: "#ff8a80",
    info: "#8ab8ff",
    onStatus: "#161212",
    focus: "#e0b84a",
    overlay: "rgba(0, 0, 0, 0.8)",
  },
  type: {
    fontDisplay: '"Diplomata SC", Georgia, serif',
    fontBody: '"Barlow Semi Condensed", "Arial Narrow", sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.22,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.12em",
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
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 12px 26px -12px rgba(0,0,0,0.85)",
    shadowLg: "0 30px 60px -20px rgba(0,0,0,0.95)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "90ms",
    durationBase: "180ms",
    durationSlow: "300ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.1, 0.3, 1)",
    pressScale: 0.96,
  },
});

export default firehouse;
