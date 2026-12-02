import { defineTheme } from "@dsh/core";

/** Exam. Answer sheets: timing marks, pencil bubbles, red pen (light only). */
export const exam = defineTheme({
  meta: {
    id: "exam",
    name: "Exam",
    tagline: "Use a No. 2 pencil.",
    description:
      "A test-paper system: the page carries the black timing marks of a machine-read answer sheet down its edge, avatars are answer bubbles shaded in with graphite, dividers are a row of empty bubbles, headings get a teacher's red-pen tick, filled cards are lined exam booklets with a ruled margin, progress counts timing marks and badges are circled grades. Exam green and red-pen coral on answer-sheet paper. Built for education and testing, quizzes and surveys, study tools and certification apps.",
    keywords: ["academic", "structured", "scholastic", "precise"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Chivo+Mono:wght@400;600;700&family=Chivo:wght@400;600;700&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f3f5ec",
    surface: "#ffffff",
    surfaceAlt: "#e7ebdc",
    text: "#1a1f17",
    textMuted: "#4a5144",
    border: "#cfd6c1",
    borderStrong: "#1a1f17",
    primary: "#2e7d4f",
    onPrimary: "#ffffff",
    accent: "#e8706a",
    onAccent: "#1a1f17",
    success: "#2e7d4f",
    warning: "#8a5900",
    danger: "#b3261e",
    info: "#2f5f86",
    onStatus: "#ffffff",
    focus: "#e8706a",
    overlay: "rgba(26, 31, 23, 0.5)",
  },
  type: {
    fontDisplay: '"Chivo Mono", ui-monospace, monospace',
    fontBody: '"Chivo", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 700,
    trackingDisplay: "-0.01em",
    trackingLabel: "0.1em",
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
    shadowSm: "0 1px 1px rgba(26,31,23,0.12)",
    shadowMd: "0 8px 18px -10px rgba(26,31,23,0.28)",
    shadowLg: "0 22px 40px -16px rgba(26,31,23,0.32)",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "100ms",
    durationBase: "180ms",
    durationSlow: "300ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1, 0.3, 1)",
    pressScale: 0.97,
  },
});

export default exam;
