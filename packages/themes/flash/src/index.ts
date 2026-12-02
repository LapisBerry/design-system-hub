import { defineTheme } from "@dsh/core";

/** Flash. Tattoo flash: bold outlines, banner scrolls, stipple shading (light only). */
export const flash = defineTheme({
  meta: {
    id: "flash",
    name: "Flash",
    tagline: "Bold will hold.",
    description:
      "A tattoo-flash system: everything is drawn with a bold black outline, headings sit on a curling banner scroll, badges are swallowtail ribbons, raised cards are flash sheets with stipple shading in the corner, avatars are bold-ringed with a yellow sun and progress fills with solid traditional red. Traditional red, green and yellow on aged sheet paper, with a heavy blackletter display. Light only. Built for tattoo and barber shops, music merch, streetwear and bold personal brands.",
    keywords: ["tattoo", "bold", "outlined", "traditional"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Pirata+One&family=Bitter:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Courier+Prime:wght@400;700&display=swap",
  },
  color: {
    bg: "#f1e7d2",
    surface: "#fbf4e4",
    surfaceAlt: "#eadcc0",
    text: "#141210",
    textMuted: "#4f463c",
    border: "#b9a888",
    borderStrong: "#141210",
    primary: "#b3201f",
    onPrimary: "#ffffff",
    accent: "#1f6b3a",
    onAccent: "#ffffff",
    success: "#1f6b3a",
    warning: "#8a5a00",
    danger: "#b3201f",
    info: "#1f4f8f",
    onStatus: "#ffffff",
    focus: "#1f4f8f",
    overlay: "rgba(20, 18, 16, 0.5)",
  },
  type: {
    fontDisplay: '"Pirata One", "Old English Text MT", serif',
    fontBody: '"Bitter", Georgia, serif',
    fontMono: '"Courier Prime", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.06em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "8px",
    radiusLg: "12px",
    radiusControl: "6px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "2px 2px 0 #141210",
    shadowMd: "4px 4px 0 #141210",
    shadowLg: "6px 6px 0 #141210",
    shadowControl: "3px 3px 0 #141210",
  },
  space: { unit: 4, controlSm: 34, controlMd: 42, controlLg: 52 },
  motion: {
    durationFast: "90ms",
    durationBase: "180ms",
    durationSlow: "320ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    pressScale: 0.97,
  },
});

export default flash;
