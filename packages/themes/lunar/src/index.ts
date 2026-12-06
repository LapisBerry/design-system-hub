import { defineTheme } from "@dsh/core";

/** Lunar. Moon phases: crescent-to-full sequences, crater greys, silver light (dark only). */
export const lunar = defineTheme({
  meta: {
    id: "lunar",
    name: "Lunar",
    tagline: "Wax, wane, repeat.",
    description:
      "A lunar system: the page is a deep night sky with a faint moonlit glow, raised cards carry a crescent moon rising in one corner, filled cards are a cratered lunar surface in silver-grey, avatars are moons in different phases, buttons are pale moonlight, badges are phase labels and dividers are a sequence of the eight moon phases. Midnight indigo, moon silver, crater grey and a hint of tide blue. Dark only. Built for sleep and meditation apps, astronomy, calendars and night-time brands.",
    keywords: ["calm", "nocturnal", "cyclical", "silvery"],
    scheme: "dark",
    fontsHref: "https://fonts.googleapis.com/css2?family=Tauri&family=Outfit:wght@400;600&family=Martian+Mono&display=swap",
  },
  color: {
    bg: "#0a0c18",
    surface: "#121628",
    surfaceAlt: "#212537",
    text: "#eef0f8",
    textMuted: "#b2b6c8",
    border: "#3a3d4d",
    borderStrong: "#757886",
    primary: "#dfe4f4",
    onPrimary: "#0a0c18",
    accent: "#7ab0e8",
    onAccent: "#0a0c18",
    success: "#8fd19e",
    warning: "#f0c060",
    danger: "#ff8f80",
    info: "#8ec0f0",
    onStatus: "#0a0c18",
    focus: "#7ab0e8",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
  type: {
    fontDisplay: "\"Tauri\", system-ui, sans-serif",
    fontBody: "\"Outfit\", system-ui, sans-serif",
    fontMono: "\"Martian Mono\", ui-monospace, monospace",
    baseSize: 16,
    scaleRatio: 1.3,
    lineHeight: 1.65,
    weightBody: 400,
    weightStrong: 700,
    weightDisplay: 400,
    trackingDisplay: "0.01em",
    trackingLabel: "0.14em",
    labelCase: "uppercase",
  },
  shape: {
    radiusSm: "4px",
    radiusMd: "10px",
    radiusLg: "18px",
    radiusControl: "999px",
    borderWidth: "1px",
    borderWidthStrong: "2px",
  },
  elevation: {
    shadowSm: "0 0 0 1px rgba(223,228,244,0.25), 0 0 8px rgba(223,228,244,0.18)",
    shadowMd: "0 0 0 1px rgba(223,228,244,0.3), 0 0 20px rgba(223,228,244,0.22)",
    shadowLg: "0 0 0 1px rgba(223,228,244,0.35), 0 0 44px rgba(223,228,244,0.28)",
    shadowControl: "0 0 12px rgba(223,228,244,0.3)",
  },
  space: { unit: 4, controlSm: 36, controlMd: 44, controlLg: 52 },
  motion: {
    durationFast: "220ms",
    durationBase: "420ms",
    durationSlow: "720ms",
    easing: "cubic-bezier(0.45, 0, 0.25, 1)",
    easingEnter: "cubic-bezier(0.22, 0.8, 0.3, 1)",
    pressScale: 0.99,
  },
});

export default lunar;
