import { defineTheme } from "@dsh/core";

/** QR. QR codes: finder squares, module tiles, timing patterns (light only). */
export const qr = defineTheme({
  meta: {
    id: "qr",
    name: "QR",
    tagline: "Scan me.",
    description:
      "A QR-code system: raised cards carry the three square finder patterns in their corners, avatars are tiles of scrambled black-and-white modules around the initials, dividers are the alternating timing pattern of a code, progress fills one module at a time, badges are tiny alignment squares, headings are an angular monospaced face and everything sits on crisp scanner white. Ink black and scan blue on pure white. Built for ticketing and check-in, payments, packaging and event apps.",
    keywords: ["graphic", "digital", "crisp", "minimal"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Syne+Mono&family=Inter:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#ffffff",
    surface: "#ffffff",
    surfaceAlt: "#f2f2f2",
    text: "#111111",
    textMuted: "#4a4a4a",
    border: "#d6d6d6",
    borderStrong: "#111111",
    primary: "#111111",
    onPrimary: "#ffffff",
    accent: "#0057ff",
    onAccent: "#ffffff",
    success: "#1e7d32",
    warning: "#8a5900",
    danger: "#c62828",
    info: "#0057ff",
    onStatus: "#ffffff",
    focus: "#0057ff",
    overlay: "rgba(17, 17, 17, 0.55)",
  },
  type: {
    fontDisplay: '"Syne Mono", ui-monospace, monospace',
    fontBody: '"Inter", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 15,
    scaleRatio: 1.27,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.1em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "0px",
    radiusLg: "0px",
    radiusControl: "0px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 0 0 1px #111111",
    shadowMd: "0 0 0 2px #111111",
    shadowLg: "6px 6px 0 #111111",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "60ms",
    durationBase: "120ms",
    durationSlow: "200ms",
    easing: "steps(3, end)",
    easingEnter: "steps(4, end)",
    pressScale: 0.98,
  },
});

export default qr;
