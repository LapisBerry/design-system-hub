import { defineTheme } from "@dsh/core";

/** Triplicate. Carbon-copy forms: stacked pink and yellow copies (light only). */
export const triplicate = defineTheme({
  meta: {
    id: "triplicate",
    name: "Triplicate",
    tagline: "Press hard, three copies.",
    description:
      "A carbon-copy form system: raised cards are stacked white, pink and yellow copies peeking out behind each other, inputs are boxed form fields with a typed label strip, headings are set in a sturdy office slab, avatars are inked rubber-stamp circles in carbon blue, dividers are a perforated tear-here line with a pair of scissors and progress fills like a carbon smudge. Carbon blue and copy pink on form white. Built for admin tools, invoicing and receipts, logistics and back-office apps.",
    keywords: ["clerical", "orderly", "paper", "office"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@400;600;800&family=Work+Sans:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f6f6f8",
    surface: "#ffffff",
    surfaceAlt: "#ececf1",
    text: "#1a1d2e",
    textMuted: "#4a4e63",
    border: "#d3d5df",
    borderStrong: "#1a1d2e",
    primary: "#22358c",
    onPrimary: "#ffffff",
    accent: "#e86a9a",
    onAccent: "#1a1d2e",
    success: "#2e7046",
    warning: "#8a5900",
    danger: "#b3263b",
    info: "#2a5d9e",
    onStatus: "#ffffff",
    focus: "#e86a9a",
    overlay: "rgba(26, 29, 46, 0.5)",
  },
  type: {
    fontDisplay: '"Roboto Slab", Rockwell, serif',
    fontBody: '"Work Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 800,
    trackingDisplay: "-0.01em",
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
    shadowSm: "0 1px 1px rgba(26,29,46,0.12)",
    shadowMd: "0 8px 18px -10px rgba(26,29,46,0.3)",
    shadowLg: "0 22px 40px -16px rgba(26,29,46,0.35)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "100ms",
    durationBase: "180ms",
    durationSlow: "300ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 0.9, 0.3, 1)",
    pressScale: 0.98,
  },
});

export default triplicate;
