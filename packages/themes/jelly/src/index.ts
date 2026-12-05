import { defineTheme } from "@dsh/core";

/** Jelly. Party jelly: wobbly translucent moulds, glossy highlights, fruit inside (light only). */
export const jelly = defineTheme({
  meta: {
    id: "jelly",
    name: "Jelly",
    tagline: "Wibble, wobble, serve.",
    description:
      "A party-jelly system: raised cards are translucent jelly moulds with a glossy highlight streak and a gentle wobble on hover, filled cards are a layered rainbow jelly in see-through bands, avatars are domed jellies with a bright shine spot, buttons are squishy and glossy and jiggle when pressed, badges are cherries on top, dividers are a fluted mould edge, the spinner wobbles, progress fills like a mould setting and headings are a squishy, gummy rounded face. Raspberry, lime and orange jelly on cream. Built for kids and parties, desserts and sweet shops, games and playful product launches.",
    keywords: ["wobbly", "glossy", "playful", "sweet"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Sour+Gummy:wght@400;600;800&family=Baloo+2:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#fff6f4",
    surface: "#fffbfa",
    surfaceAlt: "#fbe6e2",
    text: "#2e1a1e",
    textMuted: "#5e4248",
    border: "#f2d2cc",
    borderStrong: "#b08890",
    primary: "#c4164a",
    onPrimary: "#ffffff",
    accent: "#2f7a14",
    onAccent: "#ffffff",
    success: "#2f7a14",
    warning: "#8a5a00",
    danger: "#b01a3a",
    info: "#3a5aa8",
    onStatus: "#ffffff",
    focus: "#c4164a",
    overlay: "rgba(46, 26, 30, 0.5)",
  },
  type: {
    fontDisplay: '"Sour Gummy", system-ui, sans-serif',
    fontBody: '"Baloo 2", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.06em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "12px",
    radiusMd: "18px",
    radiusLg: "28px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(46,26,30,0.12)",
    shadowMd: "0 10px 22px -12px rgba(46,26,30,0.28)",
    shadowLg: "0 24px 48px -22px rgba(46,26,30,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "120ms",
    durationBase: "240ms",
    durationSlow: "420ms",
    easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    easingEnter: "cubic-bezier(0.34, 1.7, 0.5, 1)",
    pressScale: 0.92,
  },
});

export default jelly;
