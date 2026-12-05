import { defineTheme } from "@dsh/core";

/** Forge. Blacksmith forge: hot iron glow, anvil black, hammered scale (dark only). */
export const forge = defineTheme({
  meta: {
    id: "forge",
    name: "Forge",
    tagline: "Strike while it glows.",
    description:
      "A blacksmith system: the page is soot black with a coal-glow vignette low on the edges, raised cards are hammered iron plates with peened dimples and rivets at the corners, filled cards glow orange from a bed of coals beneath, avatars are glowing hot ingots, buttons are quenched steel that flash orange-hot on hover, badges are stamped maker's marks, dividers are a hammered iron bar, progress is metal heating from dull red to white-hot and headings are a gothic, wrought-iron display face. Soot, iron grey and forge orange. Dark only. Built for crafts and makers, game studios and fantasy titles, tools and hardware, and bold product pages.",
    keywords: ["fiery", "rugged", "crafted", "heavy"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=New+Rocker&family=Barlow:wght@400;500;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#100d0b",
    surface: "#1a1613",
    surfaceAlt: "#241e1a",
    text: "#f3ebe2",
    textMuted: "#c2b6aa",
    border: "#352d27",
    borderStrong: "#6e625a",
    primary: "#ff7a1e",
    onPrimary: "#100d0b",
    accent: "#f2c14a",
    onAccent: "#100d0b",
    success: "#9fd2a0",
    warning: "#f2c14a",
    danger: "#ff8670",
    info: "#92b8e6",
    onStatus: "#100d0b",
    focus: "#ff7a1e",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"New Rocker", system-ui, sans-serif',
    fontBody: '"Barlow", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.28,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.12em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "3px",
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
    durationFast: "100ms",
    durationBase: "200ms",
    durationSlow: "340ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.1, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default forge;
