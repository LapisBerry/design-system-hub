import { defineTheme } from "@dsh/core";

/** Runway. Airfields: runway centrelines, approach lights, taxi signs (dark only). */
export const runway = defineTheme({
  meta: {
    id: "runway",
    name: "Runway",
    tagline: "Cleared for take-off.",
    description:
      "An airport-airfield system: dividers are the dashed centreline of a runway with threshold bars, progress runs along a line of approach lights that brighten toward the end, raised cards carry a taxiway sign in yellow on black, avatars are round apron markers, badges are airfield signs, headings are a crisp aviation sans and the page glows with edge lights after dark. Taxiway yellow and approach blue on night tarmac. Dark only. Built for travel and airlines, logistics, drone and aviation tools, and flight trackers.",
    keywords: ["aviation", "precise", "nocturnal", "technical"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Kanit:wght@400;500;700&family=Barlow:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#0d1117",
    surface: "#151b23",
    surfaceAlt: "#1d242e",
    text: "#eef2f6",
    textMuted: "#a4afbd",
    border: "#2a333f",
    borderStrong: "#5b6676",
    primary: "#ffd23f",
    onPrimary: "#0d1117",
    accent: "#33c3ff",
    onAccent: "#0d1117",
    success: "#4ade80",
    warning: "#ffd23f",
    danger: "#ff6b6b",
    info: "#33c3ff",
    onStatus: "#0d1117",
    focus: "#ffd23f",
    overlay: "rgba(0, 0, 0, 0.8)",
  },
  type: {
    fontDisplay: '"Kanit", "Arial", sans-serif',
    fontBody: '"Barlow", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 700,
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
    shadowSm: "0 1px 2px rgba(0,0,0,0.6)",
    shadowMd: "0 10px 24px -12px rgba(0,0,0,0.85)",
    shadowLg: "0 28px 56px -20px rgba(0,0,0,0.95)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "90ms",
    durationBase: "180ms",
    durationSlow: "300ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default runway;
