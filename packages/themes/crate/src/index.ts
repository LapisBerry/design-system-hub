import { defineTheme } from "@dsh/core";

/** Crate. Fruit-crate labels: pine slats, sunrise rays, citrus (light only). */
export const crate = defineTheme({
  meta: {
    id: "crate",
    name: "Crate",
    tagline: "Fresh from the grove, packed by hand.",
    description:
      "A fruit-crate-label system: the page is planed pine slats, cards are lithographed paper labels with a double inset frame, filled cards glow with a sunrise of rays, avatars are cut citrus slices, badges are oval brand seals and headings print with an offset outline. Label blue and orange on sun-faded pine. Built for grocers and farm brands, juice bars, markets and packaging mockups.",
    keywords: ["vintage label", "sunny", "agricultural", "lithographed"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Bevan:ital@0;1&family=Arimo:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#e9d5b0",
    surface: "#fff8e8",
    surfaceAlt: "#f6e7c6",
    text: "#2a1a0e",
    textMuted: "#5e4a35",
    border: "#d6b98a",
    borderStrong: "#2a1a0e",
    primary: "#1f4f8a",
    onPrimary: "#ffffff",
    accent: "#e86a10",
    onAccent: "#2a1a0e",
    success: "#3f7a2a",
    warning: "#8a5800",
    danger: "#b8261c",
    info: "#1f4f8a",
    onStatus: "#ffffff",
    focus: "#b8261c",
    overlay: "rgba(42, 26, 14, 0.55)",
  },
  type: {
    fontDisplay: '"Bevan", Rockwell, serif',
    fontBody: '"Arimo", Arial, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(42,26,14,0.2)",
    shadowMd: "0 3px 0 rgba(42,26,14,0.15), 0 10px 18px -10px rgba(42,26,14,0.4)",
    shadowLg: "0 26px 44px -18px rgba(42,26,14,0.5)",
    shadowControl: "0 2px 0 rgba(42,26,14,0.3)",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "120ms",
    durationBase: "220ms",
    durationSlow: "360ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.2, 0.5, 1)",
    pressScale: 0.97,
  },
});

export default crate;
