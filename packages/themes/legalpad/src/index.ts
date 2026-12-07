import { defineTheme } from "@dsh/core";

/** Legal Pad. Yellow legal pads: blue rules, red double margin, torn perforated tops (light only). */
export const legalpad = defineTheme({
  meta: {
    id: "legalpad",
    name: "Legal Pad",
    tagline: "Take it down, word for word.",
    description:
      "A legal-pad system: the page is canary yellow ruled paper, raised cards are torn sheets with a perforated top edge and the red double margin line, filled cards are the cardboard backing, avatars are paperclip loops, buttons are ballpoint blue with a pressed-in feel, badges are sticky flags and dividers are a ruled blue line. Canary yellow, ballpoint blue and margin red. Light only. Built for note-taking and task apps, legal and consulting, meeting tools and drafts.",
    keywords: ["practical", "ruled", "familiar", "office"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Annie+Use+Your+Telescope&family=Source+Sans+3:wght@400;700&family=IBM+Plex+Mono&display=swap",
  },
  color: {
    bg: "#fbf2a8",
    surface: "#fffbd4",
    surfaceAlt: "#f1eeca",
    text: "#18202e",
    textMuted: "#4a4c40",
    border: "#dad8b9",
    borderStrong: "#979889",
    primary: "#1f3fa0",
    onPrimary: "#ffffff",
    accent: "#c8242a",
    onAccent: "#ffffff",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#c8242a",
    overlay: "rgba(24, 32, 46, 0.5)",
  },
  type: {
    fontDisplay: "\"Annie Use Your Telescope\", cursive",
    fontBody: "\"Source Sans 3\", system-ui, sans-serif",
    fontMono: "\"IBM Plex Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.35,
    lineHeight: 1.7,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.04em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "1px",
    radiusMd: "2px",
    radiusLg: "2px",
    radiusControl: "3px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(24,32,46,0.12)",
    shadowMd: "0 8px 20px -10px rgba(24,32,46,0.28)",
    shadowLg: "0 22px 44px -20px rgba(24,32,46,0.34)",
    shadowControl: "none",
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

export default legalpad;
