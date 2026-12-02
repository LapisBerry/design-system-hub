import { defineTheme } from "@dsh/core";

/** Pennant. College pennants: felt flags, chenille letters, bunting (light only). */
export const pennant = defineTheme({
  meta: {
    id: "pennant",
    name: "Pennant",
    tagline: "Go team. Rah.",
    description:
      "A college-pennant system: badges are felt triangle pennants with a stitched edge, avatars are chenille varsity letters in a gold outline, filled cards are wool felt, raised cards are stitched with a running seam, dividers are a string of little triangle flags and headings are cut in a collegiate block face. Forest green and gold on pennant felt cream. Built for schools and alumni, sports clubs, campus events and team merch.",
    keywords: ["collegiate", "spirited", "felt", "nostalgic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Alumni+Sans+Collegiate+One&family=Hanken+Grotesk:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f0f2ec",
    surface: "#fbfcf8",
    surfaceAlt: "#e3e7dc",
    text: "#15211b",
    textMuted: "#44514a",
    border: "#cdd5c6",
    borderStrong: "#15211b",
    primary: "#0e4a3a",
    onPrimary: "#ffffff",
    accent: "#f2b134",
    onAccent: "#15211b",
    success: "#2e7d32",
    warning: "#8a5900",
    danger: "#b3261e",
    info: "#24618a",
    onStatus: "#ffffff",
    focus: "#f2b134",
    overlay: "rgba(21, 33, 27, 0.55)",
  },
  type: {
    fontDisplay: '"Alumni Sans Collegiate One", "Arial Narrow", sans-serif',
    fontBody: '"Hanken Grotesk", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.36,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "3px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(21,33,27,0.15)",
    shadowMd: "0 10px 22px -12px rgba(21,33,27,0.3)",
    shadowLg: "0 26px 50px -20px rgba(21,33,27,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "110ms",
    durationBase: "200ms",
    durationSlow: "340ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.3, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default pennant;
