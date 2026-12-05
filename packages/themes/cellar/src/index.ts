import { defineTheme } from "@dsh/core";

/** Cellar. Wine cellar: barrel staves, foil-capped labels, cork rounds (dark only). */
export const cellar = defineTheme({
  meta: {
    id: "cellar",
    name: "Cellar",
    tagline: "Laid down, waiting for its year.",
    description:
      "A wine-cellar system: the page is dark barrel-vault brick by candlelight, raised cards are wine labels with a deckled edge and a fine engraved frame, filled cards are oak barrel staves bound by an iron hoop, avatars are cork ends stamped with a vintage, buttons are foil capsules in claret, badges are vintage years, dividers are a wine-stained ring trail, progress pours from ros\u00e9 to deep red and headings are a classical small-capital serif. Claret, cork and old gold on cellar dark. Dark only. Built for wineries and wine shops, sommeliers and tastings, fine dining and gifting.",
    keywords: ["refined", "aged", "intimate", "luxurious"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Marcellus+SC&family=Cormorant:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#1a1214",
    surface: "#241a1c",
    surfaceAlt: "#2e2124",
    text: "#f3e9df",
    textMuted: "#cbb9b2",
    border: "#45313a",
    borderStrong: "#8a6a5a",
    primary: "#e8b8c0",
    onPrimary: "#1a1214",
    accent: "#d9b46a",
    onAccent: "#1a1214",
    success: "#a8cf9a",
    warning: "#e8c46a",
    danger: "#ff8e94",
    info: "#a4c0e2",
    onStatus: "#1a1214",
    focus: "#d9b46a",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Marcellus SC", Georgia, serif',
    fontBody: '"Cormorant", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 18,
    scaleRatio: 1.24,
    lineHeight: 1.55,
    weightBody: 500,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.1em",
    trackingLabel: "0.22em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "3px",
    borderWidth: "1px",
    borderWidthStrong: "1.5px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.5)",
    shadowMd: "0 10px 22px -12px rgba(0,0,0,0.8)",
    shadowLg: "0 24px 48px -22px rgba(0,0,0,0.9)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "200ms",
    durationBase: "380ms",
    durationSlow: "640ms",
    easing: "cubic-bezier(0.45, 0, 0.25, 1)",
    easingEnter: "cubic-bezier(0.22, 0.8, 0.3, 1)",
    pressScale: 0.99,
  },
});

export default cellar;
