import { defineTheme } from "@dsh/core";

/** Suds. Laundromats: porthole avatars, soap bubbles, clotheslines (light only). */
export const suds = defineTheme({
  meta: {
    id: "suds",
    name: "Suds",
    tagline: "Wash, rinse, spin.",
    description:
      "A laundromat system: avatars are washing-machine portholes with a chrome ring and churning suds, soap bubbles with an oily rainbow sheen drift around the page, raised cards hang from a clothesline by wooden pegs, dividers are the clothesline itself, the spinner is a spin cycle and badges are rounded control-panel buttons. Rinse blue and fabric-softener pink on lavender white. Built for laundry and cleaning services, household apps, utilities and friendly booking flows.",
    keywords: ["clean", "bubbly", "domestic", "friendly"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Sniglet:wght@400;800&family=Quicksand:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#eef0fb",
    surface: "#ffffff",
    surfaceAlt: "#e1e5f7",
    text: "#161a33",
    textMuted: "#474d6b",
    border: "#cdd2ec",
    borderStrong: "#161a33",
    primary: "#0077a8",
    onPrimary: "#ffffff",
    accent: "#ff8fab",
    onAccent: "#161a33",
    success: "#2e7d4f",
    warning: "#8a5900",
    danger: "#b3263b",
    info: "#2f5aa8",
    onStatus: "#ffffff",
    focus: "#ff8fab",
    overlay: "rgba(22, 26, 51, 0.5)",
  },
  type: {
    fontDisplay: '"Sniglet", "Comic Sans MS", sans-serif',
    fontBody: '"Quicksand", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.26,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 800,
    trackingDisplay: "0em",
    trackingLabel: "0.06em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "8px",
    radiusMd: "16px",
    radiusLg: "24px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(22,26,51,0.12)",
    shadowMd: "0 10px 22px -10px rgba(22,26,51,0.28)",
    shadowLg: "0 26px 50px -20px rgba(22,26,51,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "140ms",
    durationBase: "260ms",
    durationSlow: "460ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.3, 1.3, 0.5, 1)",
    pressScale: 0.96,
  },
});

export default suds;
