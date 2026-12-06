import { defineTheme } from "@dsh/core";

/** VFD. Vacuum fluorescent displays: cyan segments, smoked glass, grid mesh (dark only). */
export const vfd = defineTheme({
  meta: {
    id: "vfd",
    name: "VFD",
    tagline: "Glowing in teal since 1978.",
    description:
      "A vacuum-fluorescent-display system: the page is smoked glass with a fine filament grid, raised cards are display windows with unlit ghost segments behind the glow, filled cards are frosted cyan phosphor with a soft halo, avatars are segment rings, buttons are glowing labels that light up, badges are small mode indicators, progress is a segmented level meter and dividers are a dotted segment line. Phosphor cyan and amber warning on black. Dark only. Built for audio gear and hi-fi, dashboards, retro tech brands and music apps.",
    keywords: ["glowing", "retro-tech", "precise", "electronic"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Bitcount+Grid+Double:wght@400&family=Chakra+Petch:wght@400;700&family=Share+Tech+Mono&display=swap",
  },
  color: {
    bg: "#06090a",
    surface: "#0c1213",
    surfaceAlt: "#192323",
    text: "#c8fff4",
    textMuted: "#8ac8bc",
    border: "#2e3d3c",
    borderStrong: "#617d78",
    primary: "#3ef2d0",
    onPrimary: "#06090a",
    accent: "#ffb43a",
    onAccent: "#06090a",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#06090a",
    focus: "#ffb43a",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Bitcount Grid Double\", monospace",
    fontBody: "\"Chakra Petch\", system-ui, sans-serif",
    fontMono: "\"Share Tech Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.6,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.06em",
    trackingLabel: "0.16em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "2px",
    radiusMd: "4px",
    radiusLg: "6px",
    radiusControl: "2px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 0 0 1px rgba(62,242,208,0.25), 0 0 8px rgba(62,242,208,0.18)",
    shadowMd: "0 0 0 1px rgba(62,242,208,0.3), 0 0 20px rgba(62,242,208,0.22)",
    shadowLg: "0 0 0 1px rgba(62,242,208,0.35), 0 0 44px rgba(62,242,208,0.28)",
    shadowControl: "0 0 12px rgba(62,242,208,0.3)",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "80ms",
    durationBase: "160ms",
    durationSlow: "320ms",
    easing: "steps(3, end)",
    easingEnter: "steps(4, end)",
    pressScale: 1,
  },
});

export default vfd;
