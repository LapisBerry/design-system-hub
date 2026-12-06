import { defineTheme } from "@dsh/core";

/** Absinthe. Belle Époque absinthe: green fairy posters, slotted spoons, louche swirl (dark only). */
export const absinthe = defineTheme({
  meta: {
    id: "absinthe",
    name: "Absinthe",
    tagline: "Pour slowly over the sugar.",
    description:
      "A Belle Époque absinthe-bar system: the page is a dim café wall with a faint green louche cloud, raised cards are poster panels with whiplash borders and a gilt rule, filled cards swirl like water clouding into green spirit, avatars are reservoir glasses with a sugar cube, buttons are emerald with a gold edge, badges are slotted-spoon tags and dividers are the spoon's filigree. Wormwood green, gilt and opal on velvet black. Dark only. Built for cocktail bars, nightlife and events, art galleries and theatrical brands.",
    keywords: ["decadent", "nocturnal", "ornate", "mysterious"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Gwendolyn:wght@700&family=Tienne:wght@400;700&family=Xanh+Mono&display=swap",
  },
  color: {
    bg: "#0c120e",
    surface: "#131c16",
    surfaceAlt: "#222b24",
    text: "#eaf2e0",
    textMuted: "#b2c0a6",
    border: "#3a433a",
    borderStrong: "#747c71",
    primary: "#9ee07a",
    onPrimary: "#0c120e",
    accent: "#e0b860",
    onAccent: "#0c120e",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#0c120e",
    focus: "#e0b860",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Gwendolyn\", serif",
    fontBody: "\"Tienne\", Georgia, serif",
    fontMono: "\"Xanh Mono\", ui-monospace, monospace",
    baseSize: 17,
    scaleRatio: 1.35,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "0.01em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "6px",
    radiusLg: "14px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 0 0 1px rgba(158,224,122,0.25), 0 0 8px rgba(158,224,122,0.18)",
    shadowMd: "0 0 0 1px rgba(158,224,122,0.3), 0 0 20px rgba(158,224,122,0.22)",
    shadowLg: "0 0 0 1px rgba(158,224,122,0.35), 0 0 44px rgba(158,224,122,0.28)",
    shadowControl: "0 0 12px rgba(158,224,122,0.3)",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "220ms",
    durationBase: "420ms",
    durationSlow: "720ms",
    easing: "cubic-bezier(0.45, 0, 0.25, 1)",
    easingEnter: "cubic-bezier(0.22, 0.8, 0.3, 1)",
    pressScale: 0.99,
  },
});

export default absinthe;
