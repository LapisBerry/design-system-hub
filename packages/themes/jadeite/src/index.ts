import { defineTheme } from "@dsh/core";

/** Jadeite. Carved jade: translucent green stone, mutton-fat white, gold mounts (dark only). */
export const jadeite = defineTheme({
  meta: {
    id: "jadeite",
    name: "Jadeite",
    tagline: "Polished for a thousand years.",
    description:
      "A carved-jade system: the page is dark rosewood, raised cards are translucent jade plaques with a soft inner glow and a gold mount line, filled cards are imperial green stone with milky veining, avatars are jade bi discs with a centre hole, buttons are glowing polished jade, badges are gold-leaf seals and dividers are a carved cloud scroll. Imperial jade, mutton-fat white, rosewood and gold. Dark only. Built for jewellery and luxury goods, tea and wellness, cultural institutions and premium gifting.",
    keywords: ["precious", "luminous", "refined", "dark"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Vollkorn+SC:wght@600&family=Noto+Serif:wght@400;700&family=Noto+Sans+Mono&display=swap",
  },
  color: {
    bg: "#120c0a",
    surface: "#1c1410",
    surfaceAlt: "#2b231f",
    text: "#f2ece2",
    textMuted: "#c0b4a6",
    border: "#433b36",
    borderStrong: "#7c756f",
    primary: "#5ad89a",
    onPrimary: "#120c0a",
    accent: "#e8c46a",
    onAccent: "#120c0a",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#120c0a",
    focus: "#e8c46a",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Vollkorn SC\", Georgia, serif",
    fontBody: "\"Noto Serif\", Georgia, serif",
    fontMono: "\"Noto Sans Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.65,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 600,
    trackingDisplay: "0.01em",
    trackingLabel: "0.14em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "18px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 0 0 1px rgba(90,216,154,0.25), 0 0 8px rgba(90,216,154,0.18)",
    shadowMd: "0 0 0 1px rgba(90,216,154,0.3), 0 0 20px rgba(90,216,154,0.22)",
    shadowLg: "0 0 0 1px rgba(90,216,154,0.35), 0 0 44px rgba(90,216,154,0.28)",
    shadowControl: "0 0 12px rgba(90,216,154,0.3)",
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

export default jadeite;
