import { defineTheme } from "@dsh/core";

/** Specials. Café chalkboard: specials board, chalk lettering, wooden frame, doodles (dark only). */
export const specials = defineTheme({
  meta: {
    id: "specials",
    name: "Specials",
    tagline: "Today's soup is on the board.",
    description:
      "A caf\u00e9-chalkboard system: the page is a dusty black slate with faint eraser swirls, raised cards are smaller boards in a pine frame, filled cards carry ghosted half-erased chalk, avatars are chalk-drawn coffee cups in a circle, buttons are a block of coloured chalk with a dusty edge, badges are chalk-circled prices, dividers are a hand-drawn chalk squiggle, progress is chalk shading across and headings are a loose, brushy chalk script. Slate black, chalk white, pastel yellow, pink and mint. Dark only. Built for caf\u00e9s and restaurants, menus and specials, farmers' markets and cosy community sites.",
    keywords: ["casual", "friendly", "handmade", "dusty"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Caveat+Brush&family=Patrick+Hand:wght@400&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#20231f",
    surface: "#282c27",
    surfaceAlt: "#31362f",
    text: "#f2f1ea",
    textMuted: "#c3c4b8",
    border: "#3e443c",
    borderStrong: "#7e8478",
    primary: "#f2e48a",
    onPrimary: "#20231f",
    accent: "#f2a8c0",
    onAccent: "#20231f",
    success: "#a8e0b0",
    warning: "#f2d47a",
    danger: "#ff9a94",
    info: "#9cc8f0",
    onStatus: "#20231f",
    focus: "#f2a8c0",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Caveat Brush", cursive',
    fontBody: '"Patrick Hand", cursive',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.3,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 400,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.06em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "6px",
    radiusLg: "8px",
    radiusControl: "6px",
    borderWidth: "1.5px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "none",
    shadowMd: "none",
    shadowLg: "none",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "440ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.35, 1)",
    pressScale: 0.97,
  },
});

export default specials;
