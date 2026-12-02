import { defineTheme } from "@dsh/core";

/** Pulp. Pulp magazines: yellowed paper, price roundels, shouts (light only). */
export const pulp = defineTheme({
  meta: {
    id: "pulp",
    name: "Pulp",
    tagline: "Thrilling tales, ten cents.",
    description:
      "A pulp-magazine system: the page is cheap yellowed newsprint with rough edges, big headings shout in fat brushy capitals with a dramatic drop shadow, raised cards carry a red price roundel in the corner, avatars are lurid two-colour cover portraits, dividers are a starred rule and badges are bold banner tags. Lurid red and midnight blue on yellowed pulp. Built for fiction and storytelling, podcasts, retro games and entertainment brands.",
    keywords: ["sensational", "retro", "dramatic", "bold"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Luckiest+Guy&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#f4e3b5",
    surface: "#fbf0cf",
    surfaceAlt: "#ead6a0",
    text: "#20160c",
    textMuted: "#54442b",
    border: "#d6c18c",
    borderStrong: "#20160c",
    primary: "#c8261c",
    onPrimary: "#ffffff",
    accent: "#1a3d7c",
    onAccent: "#ffffff",
    success: "#2e6b2a",
    warning: "#7a5400",
    danger: "#a3191b",
    info: "#1a3d7c",
    onStatus: "#ffffff",
    focus: "#1a3d7c",
    overlay: "rgba(32, 22, 12, 0.6)",
  },
  type: {
    fontDisplay: '"Luckiest Guy", "Impact", sans-serif',
    fontBody: '"Libre Baskerville", Georgia, serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.08em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "999px",
    borderWidth: "2px",
    borderWidthStrong: "3px",
  },
  elevation: {
    shadowSm: "0 1px 2px rgba(32,22,12,0.2)",
    shadowMd: "4px 4px 0 rgba(32,22,12,0.85)",
    shadowLg: "8px 8px 0 #1a3d7c",
    shadowControl: "none",
  },
  space: { unit: 4, controlSm: 32, controlMd: 40, controlLg: 48 },
  motion: {
    durationFast: "90ms",
    durationBase: "180ms",
    durationSlow: "300ms",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingEnter: "cubic-bezier(0.2, 1.3, 0.4, 1)",
    pressScale: 0.96,
  },
});

export default pulp;
