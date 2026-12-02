import { defineTheme } from "@dsh/core";

/** Streamline. Streamline moderne: speed lines, capsules, chrome (light only). */
export const streamline = defineTheme({
  meta: {
    id: "streamline",
    name: "Streamline",
    tagline: "Speed is the new elegance.",
    description:
      "A streamline-moderne system: raised cards are long rounded capsules trailing three speed lines, avatars are rounded portholes with a chrome ring, dividers are triple speed stripes, buttons have a teardrop-curved end, headings are a geometric 1930s sans with wide tracking, progress is a chrome tube and badges are rounded chrome nameplates. Ocean-liner teal and sunset amber on travel-poster cream. Built for travel and transport, hospitality, architecture and design-led brands.",
    keywords: ["moderne", "streamlined", "elegant", "travel"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@300;400;600;700&family=Mulish:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f1ece2",
    surface: "#fbf8f2",
    surfaceAlt: "#e6dfd1",
    text: "#182429",
    textMuted: "#48535a",
    border: "#d3cab8",
    borderStrong: "#182429",
    primary: "#1f4e5f",
    onPrimary: "#ffffff",
    accent: "#f2a541",
    onAccent: "#182429",
    success: "#2e6b45",
    warning: "#8a5900",
    danger: "#a3263b",
    info: "#2f5f86",
    onStatus: "#ffffff",
    focus: "#f2a541",
    overlay: "rgba(24, 36, 41, 0.5)",
  },
  type: {
    fontDisplay: '"Josefin Sans", "Futura", sans-serif',
    fontBody: '"Mulish", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 600,
    trackingDisplay: "0.04em",
    trackingLabel: "0.2em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "6px",
    radiusMd: "14px",
    radiusLg: "28px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(24,36,41,0.12)",
    shadowMd: "0 10px 24px -12px rgba(24,36,41,0.3)",
    shadowLg: "0 26px 50px -20px rgba(24,36,41,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 50 },
  motion: {
    durationFast: "160ms",
    durationBase: "300ms",
    durationSlow: "520ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.2, 1)",
    pressScale: 0.98,
  },
});

export default streamline;
