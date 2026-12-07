import { defineTheme } from "@dsh/core";

/** Galley. Printer's galley proofs: long slips, proof marks, margin corrections (light only). */
export const galley = defineTheme({
  meta: {
    id: "galley",
    name: "Galley",
    tagline: "Proof it before it prints.",
    description:
      "A galley-proof system: the page is a long newsprint slip with column rules, raised cards are proof slips with a narrow correction margin down one side, filled cards carry typeset lines struck through in proofreader's red, avatars are inked monogram stamps, buttons are confident red pencil, badges are proof marks like stet and caps and dividers are a line of caret marks. Newsprint, ink black and correction red. Light only. Built for publishers and editors, writing tools, journalism and review workflows.",
    keywords: ["editorial", "literary", "precise", "classic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Goudy+Bookletter+1911&family=Source+Serif+4:wght@400;700&family=Courier+Prime&display=swap",
  },
  color: {
    bg: "#f2efe6",
    surface: "#fcfbf6",
    surfaceAlt: "#eeede8",
    text: "#1a1814",
    textMuted: "#4e4a42",
    border: "#d8d7d2",
    borderStrong: "#969590",
    primary: "#b0451a",
    onPrimary: "#ffffff",
    accent: "#2a2824",
    onAccent: "#ffffff",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#2a2824",
    overlay: "rgba(26, 24, 20, 0.5)",
  },
  type: {
    fontDisplay: "\"Goudy Bookletter 1911\", Georgia, serif",
    fontBody: "\"Source Serif 4\", Georgia, serif",
    fontMono: "\"Courier Prime\", ui-monospace, monospace",
    baseSize: 17,
    scaleRatio: 1.33,
    lineHeight: 1.65,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "1px",
    radiusLg: "2px",
    radiusControl: "2px",
    borderWidth: "1px",
    borderWidthStrong: "1px",
  },
  elevation: {
    shadowSm: "0 1px 0 rgba(26,24,20,0.14)",
    shadowMd: "0 2px 0 rgba(26,24,20,0.12), 0 6px 14px -6px rgba(26,24,20,0.22)",
    shadowLg: "0 3px 0 rgba(26,24,20,0.12), 0 18px 36px -16px rgba(26,24,20,0.3)",
    shadowControl: "0 1px 0 rgba(26,24,20,0.2)",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "160ms",
    durationBase: "280ms",
    durationSlow: "480ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    pressScale: 0.98,
  },
});

export default galley;
