import { defineTheme } from "@dsh/core";

/** Pastels. Soft chalk pastels: powdery strokes on tinted Ingres paper (light only). */
export const pastels = defineTheme({
  meta: {
    id: "pastels",
    name: "Pastels",
    tagline: "Blend with a fingertip.",
    description:
      "A soft-pastel system: the page is tinted Ingres paper with fine laid lines, raised cards carry a powdery pastel stroke across one corner, filled cards are blended pastel washes in peach, lilac and mint, avatars are wrapped pastel sticks, buttons are chalky and matte, badges are paper labels and dividers are a soft broken pastel stroke. Peach, lilac, mint and warm grey paper. Light only. Built for art supplies, gentle wellbeing apps, illustration portfolios and children's books.",
    keywords: ["soft", "artistic", "powdery", "gentle"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Love+Ya+Like+A+Sister&family=Nunito+Sans:wght@400;700&family=Fira+Mono&display=swap",
  },
  color: {
    bg: "#efeae4",
    surface: "#faf7f3",
    surfaceAlt: "#eeeae7",
    text: "#2a2430",
    textMuted: "#544c58",
    border: "#d9d5d4",
    borderStrong: "#9c989b",
    primary: "#6a3a7a",
    onPrimary: "#ffffff",
    accent: "#e8986a",
    onAccent: "#111111",
    success: "#2f6b3a",
    warning: "#8a5a00",
    danger: "#b3261e",
    info: "#2b5f93",
    onStatus: "#ffffff",
    focus: "#e8986a",
    overlay: "rgba(42, 36, 48, 0.5)",
  },
  type: {
    fontDisplay: "\"Love Ya Like A Sister\", cursive",
    fontBody: "\"Nunito Sans\", system-ui, sans-serif",
    fontMono: "\"Fira Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.06em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "8px",
    radiusLg: "14px",
    radiusControl: "8px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(42,36,48,0.12)",
    shadowMd: "0 8px 20px -10px rgba(42,36,48,0.28)",
    shadowLg: "0 22px 44px -20px rgba(42,36,48,0.34)",
    shadowControl: "none",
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

export default pastels;
