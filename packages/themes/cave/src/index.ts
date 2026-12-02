import { defineTheme } from "@dsh/core";

/** Cave. Cave paintings: rock walls, ochre hands, tally marks (light only). */
export const cave = defineTheme({
  meta: {
    id: "cave",
    name: "Cave",
    tagline: "Leave your mark on the wall.",
    description:
      "A cave-painting system: the page is a mottled rock wall stained with ochre, avatars are sprayed-pigment hand marks with soft blown edges, headings are daubed in a rough brush, cards are smooth rock faces with charcoal outlines, dividers are rows of finger-dotted marks, progress counts in tally strokes and the spinner is a painted spiral. Red ochre and charcoal on limestone. Built for prehistory and archaeology, outdoor adventure, kids' learning and earthy craft brands.",
    keywords: ["primitive", "earthy", "handmade", "ancient"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Barriecito&family=Archivo:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#e8dccb",
    surface: "#f3eadc",
    surfaceAlt: "#ddcfba",
    text: "#231c17",
    textMuted: "#554739",
    border: "#c9b8a0",
    borderStrong: "#231c17",
    primary: "#8b3a1e",
    onPrimary: "#ffffff",
    accent: "#2b2420",
    onAccent: "#f3eadc",
    success: "#4a6b35",
    warning: "#8a5900",
    danger: "#a3261b",
    info: "#3a5a7a",
    onStatus: "#ffffff",
    focus: "#8b3a1e",
    overlay: "rgba(35, 28, 23, 0.6)",
  },
  type: {
    fontDisplay: '"Barriecito", "Impact", sans-serif',
    fontBody: '"Archivo", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "12px",
    radiusLg: "20px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(35,28,23,0.15)",
    shadowMd: "0 10px 22px -12px rgba(35,28,23,0.35)",
    shadowLg: "0 26px 50px -20px rgba(35,28,23,0.4)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "460ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.1, 0.5, 1)",
    pressScale: 0.97,
  },
});

export default cave;
