import { defineTheme } from "@dsh/core";

/** Gilt. Sign-painter gold leaf: outlined, shaded, on glass (dark only). */
export const gilt = defineTheme({
  meta: {
    id: "gilt",
    name: "Gilt",
    tagline: "Hand-lettered in gold, on the glass.",
    description:
      "A sign-painter's gold-leaf system: headings are lettered in burnished gold leaf with a dark outline and a cast shade, buttons are gilded panels that catch a light sweep on hover, cards are dark glass with a bevelled edge and a fine gold keyline, dividers are pinstripe flourishes and avatars are gold-ringed rondels. Gold leaf and vermilion shade on black glass. Dark only. Built for barbers and bars, tattoo studios, craft brands and premium storefronts.",
    keywords: ["gold leaf", "hand-lettered", "storefront", "dramatic"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Lily+Script+One&family=Josefin+Slab:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#0f1114",
    surface: "#171a1f",
    surfaceAlt: "#20242b",
    text: "#f6efdc",
    textMuted: "#b9b29e",
    border: "#2d3240",
    borderStrong: "#d4af5a",
    primary: "#d4af5a",
    onPrimary: "#0f1114",
    accent: "#e8735a",
    onAccent: "#0f1114",
    success: "#8fcf9a",
    warning: "#e8c46a",
    danger: "#ff7a6b",
    info: "#8fc0e0",
    onStatus: "#0f1114",
    focus: "#f6efdc",
    overlay: "rgba(0, 0, 0, 0.78)",
  },
  type: {
    fontDisplay: '"Lily Script One", "Brush Script MT", cursive',
    fontBody: '"Josefin Slab", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "8px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 10px 24px -10px rgba(0,0,0,0.85)",
    shadowLg: "0 28px 56px -20px rgba(0,0,0,0.95)",
    shadowControl: "inset 0 1px 0 rgba(255,255,255,0.4), 0 2px 0 rgba(0,0,0,0.6)",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "140ms",
    durationBase: "280ms",
    durationSlow: "600ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    pressScale: 0.98,
  },
});

export default gilt;
