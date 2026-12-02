import { defineTheme } from "@dsh/core";

/** Spine. Bookshelves: spines, cloth bands, marbled endpapers (light only). */
export const spine = defineTheme({
  meta: {
    id: "spine",
    name: "Spine",
    tagline: "Judge it by its spine.",
    description:
      "A bookshelf system: dividers are a shelf of book spines in varied heights and cloth colours, avatars are spine ends stamped in gold with initials, raised cards are hardback covers with a cloth spine band down the left edge, filled cards are marbled endpapers, headings are refined bookplate small caps, badges are library call-number labels and progress fills like a bookmark ribbon. Library navy and burgundy cloth on bookshelf cream. Built for libraries, bookshops, reading apps and publishers.",
    keywords: ["literary", "scholarly", "classic", "cosy"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Cormorant+SC:wght@500;600;700&family=Source+Serif+4:ital,wght@0,400;0,600;1,400&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#ece6da",
    surface: "#f8f4ec",
    surfaceAlt: "#e1d9c8",
    text: "#1c222a",
    textMuted: "#4a4f57",
    border: "#cfc5b0",
    borderStrong: "#1c222a",
    primary: "#2c3e50",
    onPrimary: "#ffffff",
    accent: "#8e3b46",
    onAccent: "#ffffff",
    success: "#3e6b35",
    warning: "#8a5900",
    danger: "#a3261b",
    info: "#2f5f86",
    onStatus: "#ffffff",
    focus: "#8e3b46",
    overlay: "rgba(28, 34, 42, 0.55)",
  },
  type: {
    fontDisplay: '"Cormorant SC", Georgia, serif',
    fontBody: '"Source Serif 4", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 17,
    scaleRatio: 1.27,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 600,
    trackingDisplay: "0.02em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(28,34,42,0.12)",
    shadowMd: "0 10px 22px -12px rgba(28,34,42,0.32)",
    shadowLg: "0 26px 50px -20px rgba(28,34,42,0.38)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "160ms",
    durationBase: "300ms",
    durationSlow: "520ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.25, 0.9, 0.3, 1)",
    pressScale: 0.98,
  },
});

export default spine;
