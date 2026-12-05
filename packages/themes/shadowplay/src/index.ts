import { defineTheme } from "@dsh/core";

/** Shadowplay. Shadow puppets: glowing amber screen, black lacy silhouettes, lamp flicker (light only). */
export const shadowplay = defineTheme({
  meta: {
    id: "shadowplay",
    name: "Shadowplay",
    tagline: "The lamp is lit, the story begins.",
    description:
      "A shadow-puppet system: the page is a glowing amber screen lit from behind with a warm hotspot in the middle, raised cards are taut stretched screens in a carved dark frame, filled cards carry a lacy silhouette pattern punched through like a puppet's leather, avatars are black profile silhouettes, buttons are deep shadow black with a lamp-lit edge, badges are punched-leather tags, dividers are a delicate cut-out lace border, the spinner flickers like an oil lamp and headings are a strong, carved-feeling display face. Lamp amber, shadow black and a cinnabar red. Built for storytelling and theatre, cultural festivals, children's books and atmospheric games.",
    keywords: ["theatrical", "warm", "mysterious", "storytelling"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Marko+One&family=Lato:wght@400;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f6cf86",
    surface: "#fae2b4",
    surfaceAlt: "#f0c472",
    text: "#1a120a",
    textMuted: "#4d3a22",
    border: "#d8ac64",
    borderStrong: "#8a6a3a",
    primary: "#1a120a",
    onPrimary: "#f6cf86",
    accent: "#b0381a",
    onAccent: "#ffffff",
    success: "#2f5e2a",
    warning: "#7a4a00",
    danger: "#a0281a",
    info: "#2a4a7a",
    onStatus: "#ffffff",
    focus: "#b0381a",
    overlay: "rgba(26, 18, 10, 0.5)",
  },
  type: {
    fontDisplay: '"Marko One", system-ui, sans-serif',
    fontBody: '"Lato", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "8px",
    radiusControl: "4px",
    borderWidth: "1.5px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(26,18,10,0.12)",
    shadowMd: "0 10px 22px -12px rgba(26,18,10,0.28)",
    shadowLg: "0 24px 48px -22px rgba(26,18,10,0.32)",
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

export default shadowplay;
