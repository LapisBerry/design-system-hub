import { defineTheme } from "@dsh/core";

/** Highway. Interstate signs: green guide panels, route shields, exit tabs (light only). */
export const highway = defineTheme({
  meta: {
    id: "highway",
    name: "Highway",
    tagline: "Exit 42, two miles.",
    description:
      "A highway-signage system: raised cards are green guide signs with a white reflective border, rounded corners and an exit-number tab on the top edge, filled cards are blacktop with a dashed lane line, avatars are route shields with a red crown band, buttons are reflective white with a green edge, badges are mile markers, dividers are dashed lane markings, progress is the distance to the next exit and headings are a wide, highly legible highway sans. Guide green, shield blue and reflective white. Built for maps and navigation, transport and logistics, road trips and clear wayfinding interfaces.",
    keywords: ["legible", "directional", "americana", "clear"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Encode+Sans+Semi+Condensed:wght@500;600;700&family=Overpass:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#e6eaf0",
    surface: "#ffffff",
    surfaceAlt: "#d9dee6",
    text: "#121a16",
    textMuted: "#45514b",
    border: "#c6d0ca",
    borderStrong: "#0e6b3e",
    primary: "#00704a",
    onPrimary: "#ffffff",
    accent: "#0a3a7a",
    onAccent: "#ffffff",
    success: "#00704a",
    warning: "#8a5a00",
    danger: "#b8232a",
    info: "#0a3a7a",
    onStatus: "#ffffff",
    focus: "#0a3a7a",
    overlay: "rgba(18, 26, 22, 0.5)",
  },
  type: {
    fontDisplay: '"Encode Sans Semi Condensed", system-ui, sans-serif',
    fontBody: '"Overpass", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "0.01em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "14px",
    radiusControl: "8px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(18,26,22,0.12)",
    shadowMd: "0 10px 22px -12px rgba(18,26,22,0.28)",
    shadowLg: "0 24px 48px -22px rgba(18,26,22,0.32)",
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

export default highway;
