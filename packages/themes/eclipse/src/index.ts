import { defineTheme } from "@dsh/core";

/** Eclipse. Total eclipse: black disc, pearly corona, diamond ring flash, totality hush (dark only). */
export const eclipse = defineTheme({
  meta: {
    id: "eclipse",
    name: "Eclipse",
    tagline: "Two minutes of totality.",
    description:
      "A total-eclipse system: the page is a deep indigo sky at totality, raised cards are black moon discs edged by a pearly corona glow, filled cards show the diamond-ring flash breaking at one edge, avatars are moons partly covering the sun, buttons are corona white with a soft halo, the spinner traces the moon's passage and dividers are thin eclipse sequences. Corona pearl, solar gold and indigo black. Dark only. Built for astronomy and science, launch events, premium dark products and meditation apps.",
    keywords: ["dramatic", "celestial", "minimal", "luminous"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Wire+One&family=Outfit:wght@300;400;700&family=Geist+Mono&display=swap",
  },
  color: {
    bg: "#06070e",
    surface: "#0e1018",
    surfaceAlt: "#1e2027",
    text: "#f2f0ea",
    textMuted: "#b6b4c4",
    border: "#37383e",
    borderStrong: "#757577",
    primary: "#f6eedc",
    onPrimary: "#06070e",
    accent: "#ffb648",
    onAccent: "#06070e",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#06070e",
    focus: "#ffb648",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Wire One\", system-ui, sans-serif",
    fontBody: "\"Outfit\", system-ui, sans-serif",
    fontMono: "\"Geist Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.45,
    lineHeight: 1.6,
    weightBody: 300,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.04em",
    trackingLabel: "0.3em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "999px",
    radiusMd: "999px",
    radiusLg: "28px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "1px",
  },
  elevation: {
    shadowSm: "0 0 0 1px rgba(246,238,220,0.25), 0 0 8px rgba(246,238,220,0.18)",
    shadowMd: "0 0 0 1px rgba(246,238,220,0.3), 0 0 20px rgba(246,238,220,0.22)",
    shadowLg: "0 0 0 1px rgba(246,238,220,0.35), 0 0 44px rgba(246,238,220,0.28)",
    shadowControl: "0 0 12px rgba(246,238,220,0.3)",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "220ms",
    durationBase: "420ms",
    durationSlow: "720ms",
    easing: "cubic-bezier(0.45, 0, 0.25, 1)",
    easingEnter: "cubic-bezier(0.22, 0.8, 0.3, 1)",
    pressScale: 0.99,
  },
});

export default eclipse;
