import { defineTheme } from "@dsh/core";

/** Vault. Bank vault: round steel doors, locking bolts, spoked wheel handles (dark only). */
export const vault = defineTheme({
  meta: {
    id: "vault",
    name: "Vault",
    tagline: "Twelve bolts, one combination.",
    description:
      "A bank-vault system: raised cards are brushed-steel vault panels with a ring of locking bolts around the edge, filled cards are rows of safe-deposit box doors with tiny keyholes, avatars are spoked vault wheel handles, buttons are machined steel that clunk into place, badges are engraved box numbers, dividers are a line of bolt heads, the spinner is a turning combination dial, progress is the vault door swinging open bolt by bolt and headings are a squared, engineered display face. Brushed steel, brass and vault-light green. Dark only. Built for finance and security, password and storage apps, premium memberships and fintech.",
    keywords: ["secure", "heavy", "precise", "premium"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Sarpanch:wght@500;600;700&family=Barlow:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#121518",
    surface: "#1b1f23",
    surfaceAlt: "#23282d",
    text: "#eef1f3",
    textMuted: "#b4bcc3",
    border: "#333a41",
    borderStrong: "#6a747d",
    primary: "#d9b45a",
    onPrimary: "#121518",
    accent: "#6ad8a8",
    onAccent: "#121518",
    success: "#6ad8a8",
    warning: "#f2c95c",
    danger: "#ff8080",
    info: "#8ab8f0",
    onStatus: "#121518",
    focus: "#6ad8a8",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Sarpanch", system-ui, sans-serif',
    fontBody: '"Barlow", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.27,
    lineHeight: 1.5,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 600,
    trackingDisplay: "0.06em",
    trackingLabel: "0.18em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "6px",
    radiusLg: "10px",
    radiusControl: "4px",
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

export default vault;
