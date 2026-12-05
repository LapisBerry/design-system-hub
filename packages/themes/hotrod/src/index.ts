import { defineTheme } from "@dsh/core";

/** Hot Rod. Kustom car: licking flames, metalflake, chrome and whitewalls (dark only). */
export const hotrod = defineTheme({
  meta: {
    id: "hotrod",
    name: "Hot Rod",
    tagline: "Flames on, foot down.",
    description:
      "A hot-rod system: raised cards are glossy black panels with licking orange-to-yellow flames rising from the bottom edge and a chrome trim line, filled cards are deep candy metalflake, avatars are whitewall tyres with a chrome hubcap, buttons are candy-apple red with a hard gloss highlight, badges are chrome club plaques, dividers are a thin chrome strip, progress is a tachometer bar sweeping into the red and headings are a brushy, fast sign-painter script. Candy red, flame orange and chrome on black lacquer. Dark only. Built for car culture and garages, rockabilly and music events, bold merch and gaming.",
    keywords: ["loud", "rebellious", "glossy", "fast"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Knewave&family=Archivo:wght@400;600;800&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#0c0b0d",
    surface: "#161417",
    surfaceAlt: "#201c21",
    text: "#f6f1ea",
    textMuted: "#c4bbb2",
    border: "#2e2a30",
    borderStrong: "#6a646e",
    primary: "#d41c24",
    onPrimary: "#ffffff",
    accent: "#ff9a1a",
    onAccent: "#0c0b0d",
    success: "#8fd39a",
    warning: "#ffc94a",
    danger: "#ff7f6e",
    info: "#8ab8f0",
    onStatus: "#0c0b0d",
    focus: "#ff9a1a",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Knewave", system-ui, sans-serif',
    fontBody: '"Archivo", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 800,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "8px",
    radiusLg: "12px",
    radiusControl: "8px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(0,0,0,0.5)",
    shadowMd: "0 10px 22px -12px rgba(0,0,0,0.8)",
    shadowLg: "0 24px 48px -22px rgba(0,0,0,0.9)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "280ms",
    easing: "cubic-bezier(0.3, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.3, 1)",
    pressScale: 0.96,
  },
});

export default hotrod;
