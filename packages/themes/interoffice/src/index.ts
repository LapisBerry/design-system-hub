import { defineTheme } from "@dsh/core";

/** Interoffice. Interoffice mail: string-tie envelopes, crossed-out routing grids (light only). */
export const interoffice = defineTheme({
  meta: {
    id: "interoffice",
    name: "Interoffice",
    tagline: "Cross out the last name, pass it on.",
    description:
      "An interoffice-mail system: raised cards are manila routing envelopes with a grid of names and departments, each one crossed out but the last, and a red string-and-button tie on the flap, filled cards are the punched holes on the back of the envelope, avatars are the cardboard tie buttons with a coil of string, buttons are rubber-stamped with a DELIVER mark, badges are department codes, dividers are a row of ruled routing lines with a pen strike, progress moves down the routing list and headings are a utilitarian typed mono. Manila, routing red and carbon blue. Built for internal tools and HR, workflow and approvals apps, office humour and admin dashboards.",
    keywords: ["bureaucratic", "orderly", "wry", "analogue"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Nova+Mono&family=IBM+Plex+Sans:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#efe4c8",
    surface: "#fbf7ec",
    surfaceAlt: "#e7dcc4",
    text: "#221e18",
    textMuted: "#554c3e",
    border: "#d6c8a8",
    borderStrong: "#3a3326",
    primary: "#7a2a1a",
    onPrimary: "#ffffff",
    accent: "#24448a",
    onAccent: "#ffffff",
    success: "#2f6e3a",
    warning: "#8a5a00",
    danger: "#a8251e",
    info: "#24448a",
    onStatus: "#ffffff",
    focus: "#24448a",
    overlay: "rgba(34, 30, 24, 0.5)",
  },
  type: {
    fontDisplay: '"Nova Mono", ui-monospace, monospace',
    fontBody: '"IBM Plex Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 15,
    scaleRatio: 1.22,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "3px",
    radiusLg: "4px",
    radiusControl: "2px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(34,30,24,0.12)",
    shadowMd: "0 10px 22px -12px rgba(34,30,24,0.28)",
    shadowLg: "0 24px 48px -22px rgba(34,30,24,0.32)",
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

export default interoffice;
