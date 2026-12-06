import { defineTheme } from "@dsh/core";

/** Regalia. Crown jewels: ermine trim, faceted gems, velvet cushions, gold filigree (dark only). */
export const regalia = defineTheme({
  meta: {
    id: "regalia",
    name: "Regalia",
    tagline: "Kept under glass, worn once a reign.",
    description:
      "A crown-jewels system: the page is deep purple velvet, raised cards are edged with white ermine spotted with black tails, filled cards are faceted gemstones catching light in ruby and sapphire, avatars are cut gems in gold claw settings, buttons are burnished gold, badges are tiny enamel orders and dividers are a gold filigree band. Royal purple, ermine white, ruby, sapphire and gold. Dark only. Built for luxury brands, heritage sites, ceremonial events and premium memberships.",
    keywords: ["regal", "opulent", "ceremonial", "dark"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Vidaloka&family=Cormorant:wght@500;700&family=Cutive+Mono&display=swap",
  },
  color: {
    bg: "#140a1e",
    surface: "#1e112c",
    surfaceAlt: "#2d203b",
    text: "#f6eefc",
    textMuted: "#c0b4cc",
    border: "#453951",
    borderStrong: "#7f748a",
    primary: "#f0c85a",
    onPrimary: "#140a1e",
    accent: "#e85090",
    onAccent: "#140a1e",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#140a1e",
    focus: "#e85090",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Vidaloka\", Georgia, serif",
    fontBody: "\"Cormorant\", Georgia, serif",
    fontMono: "\"Cutive Mono\", ui-monospace, monospace",
    baseSize: 17,
    scaleRatio: 1.36,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.18em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 0 0 1px rgba(240,200,90,0.25), 0 0 8px rgba(240,200,90,0.18)",
    shadowMd: "0 0 0 1px rgba(240,200,90,0.3), 0 0 20px rgba(240,200,90,0.22)",
    shadowLg: "0 0 0 1px rgba(240,200,90,0.35), 0 0 44px rgba(240,200,90,0.28)",
    shadowControl: "0 0 12px rgba(240,200,90,0.3)",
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

export default regalia;
