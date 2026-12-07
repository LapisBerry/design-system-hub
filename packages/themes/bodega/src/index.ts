import { defineTheme } from "@dsh/core";

/** Bodega. Corner store: striped awnings, hand-lettered price signs, deli tickets (light only). */
export const bodega = defineTheme({
  meta: {
    id: "bodega",
    name: "Bodega",
    tagline: "Open 24 hours. Ask for the special.",
    description:
      "A corner-store system: raised cards hang under a striped awning valance, filled cards are fluorescent poster-board signs with hand-lettered prices, avatars are round deli 'now serving' numbers, buttons are bright lit signs with a dark outline, badges are price-gun stickers and dividers are shelf edges with tag clips. Awning green, poster yellow and cherry red on fridge white. Light only. Built for neighbourhood shops, food delivery, city guides and street-smart brands.",
    keywords: ["urban", "bold", "handmade", "friendly"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Bahianita&family=Work+Sans:wght@400;700&family=Red+Hat+Mono&display=swap",
  },
  color: {
    bg: "#f4f4ee",
    surface: "#ffffff",
    surfaceAlt: "#f1f1f1",
    text: "#141714",
    textMuted: "#5b5d5b",
    border: "#d9dad9",
    borderStrong: "#959795",
    primary: "#0f6a3a",
    onPrimary: "#ffffff",
    accent: "#e8241f",
    onAccent: "#ffffff",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#e8241f",
    overlay: "rgba(20, 23, 20, 0.5)",
  },
  type: {
    fontDisplay: "\"Bahianita\", Impact, sans-serif",
    fontBody: "\"Work Sans\", system-ui, sans-serif",
    fontMono: "\"Red Hat Mono\", ui-monospace, monospace",
    baseSize: 17,
    scaleRatio: 1.35,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.03em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "4px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "2px 2px 0 #141714",
    shadowMd: "4px 4px 0 #141714",
    shadowLg: "8px 8px 0 #141714",
    shadowControl: "2px 2px 0 #141714",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "90ms",
    durationBase: "160ms",
    durationSlow: "260ms",
    easing: "cubic-bezier(0.2, 0, 0, 1)",
    easingEnter: "cubic-bezier(0.1, 0.9, 0.2, 1)",
    pressScale: 0.97,
  },
});

export default bodega;
