import { defineTheme } from "@dsh/core";

/** Tear-Off. Desk calendars: tear-off day pages, ring bindings, big date numerals (light only). */
export const tearoff = defineTheme({
  meta: {
    id: "tearoff",
    name: "Tear-Off",
    tagline: "Today, in big red numbers.",
    description:
      "A tear-off desk-calendar system: raised cards are day pages with a ring binding along the top and a ragged torn stub left from the previous page, headings are huge bold numerals like the date of the day, filled cards are a month grid with weekend columns tinted, avatars are day-of-week roundels, badges are holiday flags, buttons have a perforated tear line along one edge, dividers are a row of punched binding holes, progress is the year ticking away week by week and headings are a variable, sturdy grotesque. Sunday red, weekday black and holiday blue on newsprint. Built for planning and scheduling, booking and events, habit trackers and reminders.",
    keywords: ["daily", "organised", "bold", "practical"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Changa:wght@500;700;800&family=Inter:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f2f2f4",
    surface: "#ffffff",
    surfaceAlt: "#ebe7dc",
    text: "#141414",
    textMuted: "#4a4844",
    border: "#d6d2c6",
    borderStrong: "#141414",
    primary: "#c41e2a",
    onPrimary: "#ffffff",
    accent: "#1f5a96",
    onAccent: "#ffffff",
    success: "#2f6e3a",
    warning: "#8a5a00",
    danger: "#c41e2a",
    info: "#2a5a96",
    onStatus: "#ffffff",
    focus: "#1f5a96",
    overlay: "rgba(20, 20, 20, 0.5)",
  },
  type: {
    fontDisplay: '"Changa", system-ui, sans-serif',
    fontBody: '"Inter", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.4,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 800,
    trackingDisplay: "-0.02em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "4px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(20,20,20,0.12)",
    shadowMd: "0 10px 22px -12px rgba(20,20,20,0.28)",
    shadowLg: "0 24px 48px -22px rgba(20,20,20,0.32)",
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

export default tearoff;
