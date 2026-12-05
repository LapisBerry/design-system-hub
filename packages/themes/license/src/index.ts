import { defineTheme } from "@dsh/core";

/** License. Licence plates: embossed characters, bolt holes, registration stickers (light only). */
export const license = defineTheme({
  meta: {
    id: "license",
    name: "License",
    tagline: "Registered and road legal.",
    description:
      "A licence-plate system: raised cards are pressed aluminium plates with a raised rim, a bolt hole in each top corner and a slogan strip along the bottom, filled cards are a reflective sheeting pattern, avatars are round registration stickers with a year and a month punched out, buttons have embossed lettering with a painted top face, badges are state-code tabs, dividers are a row of embossed dots, progress is a renewal sticker peeling across and headings are a tall, narrow plate-stamp face. Plate white with highway blue, renewal amber and stamp red. Built for automotive and parking apps, road trips and travel, transport services and retro merch.",
    keywords: ["official", "americana", "sturdy", "retro"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Saira+Extra+Condensed:wght@500;600;700&family=Public+Sans:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#eef0f4",
    surface: "#fbfbfc",
    surfaceAlt: "#e0e3e7",
    text: "#141b2b",
    textMuted: "#485164",
    border: "#c8ced8",
    borderStrong: "#1b3478",
    primary: "#1b3478",
    onPrimary: "#ffffff",
    accent: "#b06a00",
    onAccent: "#ffffff",
    success: "#2f6e3a",
    warning: "#8a5a00",
    danger: "#a8252a",
    info: "#1b3478",
    onStatus: "#ffffff",
    focus: "#b06a00",
    overlay: "rgba(20, 27, 43, 0.5)",
  },
  type: {
    fontDisplay: '"Saira Extra Condensed", "Arial Narrow", sans-serif',
    fontBody: '"Public Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 700,
    trackingDisplay: "0.04em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "14px",
    radiusControl: "6px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(20,27,43,0.12)",
    shadowMd: "0 10px 22px -12px rgba(20,27,43,0.28)",
    shadowLg: "0 24px 48px -22px rgba(20,27,43,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "100ms",
    durationBase: "200ms",
    durationSlow: "340ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.1, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default license;
