import { defineTheme } from "@dsh/core";

/** Lo-Fi. Lo-fi study room: dusk window glow, cassette grain, steaming mug (dark only). */
export const lofi = defineTheme({
  meta: {
    id: "lofi",
    name: "Lo-Fi",
    tagline: "Beats to study to.",
    description:
      "A lo-fi study system: the page is a cosy bedroom at dusk with a soft purple-to-peach window glow and a faint film grain, raised cards are slightly faded with rounded corners and a VHS-soft edge, filled cards carry gentle rain streaks across a window pane, avatars are round vinyl-sticker portraits with a soft outline, buttons are soft and pillowy, dividers are a hand-drawn wavy line, the spinner is a steaming mug, progress is a tape counter ticking up and headings are a relaxed, hand-written marker face. Dusky violet, peach and teal on night blue. Dark only. Built for study and focus apps, music streams, journaling and chill communities.",
    keywords: ["cosy", "mellow", "nostalgic", "dreamy"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Mansalva&family=Lexend:wght@300;400;500&family=Space+Mono&display=swap",
  },
  color: {
    bg: "#1a1830",
    surface: "#23203c",
    surfaceAlt: "#2c2849",
    text: "#f2e9f0",
    textMuted: "#c4bbd2",
    border: "#3c3760",
    borderStrong: "#6e6898",
    primary: "#ffb38a",
    onPrimary: "#1a1830",
    accent: "#8fd6cc",
    onAccent: "#1a1830",
    success: "#9fe0b4",
    warning: "#f6d27a",
    danger: "#ff9aa2",
    info: "#a8c4ff",
    onStatus: "#1a1830",
    focus: "#ffb38a",
    overlay: "rgba(0, 0, 0, 0.72)",
  },
  type: {
    fontDisplay: '"Mansalva", cursive',
    fontBody: '"Lexend", system-ui, sans-serif',
    fontMono: '"Space Mono", ui-monospace, monospace',
    baseSize: 16,
    scaleRatio: 1.25,
    lineHeight: 1.65,
    weightBody: 300,
    weightStrong: 500,
    weightDisplay: 400,
    trackingDisplay: "0em",
    trackingLabel: "0.1em",
    labelCase: "none",
  },
  shape: {
    radiusSm: "10px",
    radiusMd: "18px",
    radiusLg: "26px",
    radiusControl: "999px",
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
    durationFast: "200ms",
    durationBase: "380ms",
    durationSlow: "640ms",
    easing: "cubic-bezier(0.45, 0, 0.25, 1)",
    easingEnter: "cubic-bezier(0.22, 0.8, 0.3, 1)",
    pressScale: 0.99,
  },
});

export default lofi;
