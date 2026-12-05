import { defineTheme } from "@dsh/core";

/** Cubist. Cubism: fractured planes, faceted shading, muted ochre and grey (light only). */
export const cubist = defineTheme({
  meta: {
    id: "cubist",
    name: "Cubist",
    tagline: "Every side at once.",
    description:
      "A cubist system: raised cards are broken into overlapping angular planes in muted ochre, grey and sage, each shaded on one side, filled cards are a faceted still-life pattern of tilted triangles, avatars are portraits split down the middle into two offset halves, buttons have a slanted facet across one corner, badges are tilted planes, dividers are a jagged run of intersecting lines, progress is a bar of shifting facets and headings are a geometric, stencil-like display face. Ochre, slate, sage and charcoal on canvas. Built for galleries and art schools, architecture, editorial and thoughtful brands.",
    keywords: ["fractured", "intellectual", "muted", "artistic"],
    fontsHref: "https://fonts.googleapis.com/css2?family=Poller+One&family=Albert+Sans:wght@400;500;600&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#ebe7dd",
    surface: "#f7f4ec",
    surfaceAlt: "#e0d9c8",
    text: "#22201c",
    textMuted: "#524d44",
    border: "#cec6b2",
    borderStrong: "#3a3832",
    primary: "#7a5a10",
    onPrimary: "#ffffff",
    accent: "#3a4a6a",
    onAccent: "#ffffff",
    success: "#3f6a3a",
    warning: "#8a5a00",
    danger: "#a3322a",
    info: "#3a5a7a",
    onStatus: "#ffffff",
    focus: "#7a5a10",
    overlay: "rgba(34, 32, 28, 0.5)",
  },
  type: {
    fontDisplay: '"Poller One", system-ui, sans-serif',
    fontBody: '"Albert Sans", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.55,
    weightBody: 400,
    weightStrong: 600,
    weightDisplay: 400,
    trackingDisplay: "0.02em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "0px",
    radiusMd: "2px",
    radiusLg: "3px",
    radiusControl: "2px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "none",
    shadowMd: "none",
    shadowLg: "none",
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

export default cubist;
