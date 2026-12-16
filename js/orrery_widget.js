// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-blue; icon-glyph: globe;

/**
 * Solar System Orrery — iOS Scriptable Widget & Interactive WebView
 * v1.6.6
 * ------------------------------------------------------------------
 * • 4 Curated Observatory Styles × Dark / Light / Auto (Built-in iOS Fonts):
 *     "brass"   → Horological Brass (Obsidian Dark & Enamel Ivory Light, default)
 *     "flight"  → Spaceflight Telemetry (Braun / NASA Dark & Warm Aluminum Light)
 *     "atlas"   → Engraved Star Atlas (All-Baskerville Parchment Light & Charcoal-Ink Dark)
 *     "void"    → Gallery Minimal (Pure OLED Black & Crisp Paper White)
 *
 * • Home Screen Widget (Small, Medium, Large):
 *   1:1 aspect-locked solar system orrery (always perfectly round on every
 *   iPhone/iPad) with real-time J2000 elliptical orbits, 76 real bright
 *   stars, Moon phase, and non-emoji Unicode IAU zodiac glyphs.
 *
 * • Interactive Mode (Tap the widget or run inside Scriptable):
 *   60fps interactive orrery with:
 *     - Style & Appearance switcher (Brass / Flight / Atlas / Void × Dark / Light / Auto)
 *     - Elliptic / Circular / True AU scale modes (pinch-zoom up to 28×)
 *     - Real J2000 planets + minor bodies (Ceres, Vesta, Pallas, Juno, Pluto)
 *     - Tappable planets, minor bodies, AND real bright catalog stars
 *     - Clean popover for all display & layer toggles
 *
 * • Optional Widget Parameter (long-press widget → Edit Widget → Parameter):
 *   Comma-separated options, e.g.:
 *     "brass" (default) | "flight" | "atlas" | "void"
 *     "dark" | "light" | "auto" (defaults to dark, or light for atlas)
 *     "full" (default) | "inner"
 *     "elliptic" (default) | "circular" | "true" (True AU scale)
 *     "helio" (default) | "geo" (Geocentric — Earth-centered epicycles)
 *     "labels" (default) | "symbols" | "nolabels"
 *     "minors" (show Ceres, Vesta, Pallas, Juno, Pluto in full view)
 *     "2026-12-15"
 *   Example: "atlas, inner, true" or "flight, auto, symbols"
 */

// ============================================================================
// 1. CURATED THEME DEFINITIONS (Shared by Widget & Interactive WebView)
// ============================================================================

const THEMES = {
  brass: {
    id: "brass",
    style: "brass",
    label: "Brass",
    isLight: false,
    bgStops: ["#070709", "#0D0B09", "#15110C"],
    skyGrad: ["#1D1710", "#0C0A08", "#060608"],
    orbit: "#C9A96E",
    orbitAlpha: 0.22,
    earthOrbitAlpha: 0.30,
    minorOrbit: "#B39664",
    compass: "#C9A96E",
    doubleRing: true,
    zodiac: "#D8BC88",
    textPrimary: "#EFE6D5",
    textMuted: "#B8A586",
    accent: "#D8B878",
    panelBg: "#12100D",
    sunCore: "#FFF7E0",
    sunMid: "#F5C976",
    sunGlow: "#C98D38",
    beltColor: "#BFA272",
    widgetTitleFont: "Baskerville-SemiBold",
    widgetBodyFont: "AvenirNext-Medium",
    css: {
      bg: "#070709",
      glass: "rgba(15, 13, 11, 0.80)",
      glassStrong: "rgba(18, 15, 12, 0.92)",
      hairline: "rgba(201, 169, 110, 0.26)",
      hairlineActive: "rgba(216, 184, 120, 0.72)",
      text: "#efe6d5",
      muted: "rgba(196, 176, 142, 0.78)",
      accent: "#d8b878",
      accentSoft: "rgba(216, 184, 120, 0.20)",
      liveDot: "#e5c481",
      titleFont: '"Didot", "Baskerville", Georgia, serif',
      uiFont: '"Avenir Next", -apple-system, sans-serif',
      monoFont: '"SF Mono", "Menlo", monospace',
      titleWeight: "600",
      radiusDock: "16px",
      radiusCard: "14px",
      radiusPill: "999px",
      blur: "18px",
      btnBg: "rgba(201, 169, 110, 0.08)",
      trackBg: "rgba(201, 169, 110, 0.22)",
      thumbBg: "#efe6d5",
      colorScheme: "dark"
    }
  },
  brass_light: {
    id: "brass_light",
    style: "brass",
    label: "Brass",
    isLight: true,
    bgStops: ["#F8F6F1", "#F2EEE5", "#EAE4D7"],
    skyGrad: ["#FAF8F3", "#F3EFE6", "#EBE5D8"],
    orbit: "#463A27",
    orbitAlpha: 0.20,
    earthOrbitAlpha: 0.29,
    minorOrbit: "#7D6B4E",
    compass: "#59482E",
    doubleRing: true,
    zodiac: "#695536",
    textPrimary: "#231E16",
    textMuted: "#6F624C",
    accent: "#96722E",
    panelBg: "#EAE3D4",
    sunCore: "#D48F26",
    sunMid: "#E6B458",
    sunGlow: "#C48424",
    beltColor: "#807058",
    widgetTitleFont: "Baskerville-SemiBold",
    widgetBodyFont: "AvenirNext-Medium",
    css: {
      bg: "#f6f3ec",
      glass: "rgba(250, 248, 243, 0.86)",
      glassStrong: "rgba(252, 250, 246, 0.95)",
      hairline: "rgba(110, 88, 48, 0.24)",
      hairlineActive: "rgba(150, 114, 46, 0.78)",
      text: "#231e16",
      muted: "rgba(102, 88, 66, 0.82)",
      accent: "#96722e",
      accentSoft: "rgba(150, 114, 46, 0.14)",
      liveDot: "#96722e",
      titleFont: '"Didot", "Baskerville", Georgia, serif',
      uiFont: '"Avenir Next", -apple-system, sans-serif',
      monoFont: '"SF Mono", "Menlo", monospace',
      titleWeight: "600",
      radiusDock: "16px",
      radiusCard: "14px",
      radiusPill: "999px",
      blur: "18px",
      btnBg: "rgba(110, 88, 48, 0.06)",
      trackBg: "rgba(110, 88, 48, 0.20)",
      thumbBg: "#96722e",
      colorScheme: "light"
    }
  },
  flight: {
    id: "flight",
    style: "flight",
    label: "Flight",
    isLight: false,
    bgStops: ["#050506", "#090A0C", "#0D0E12"],
    skyGrad: ["#111318", "#08090B", "#040405"],
    orbit: "#EAEAE6",
    orbitAlpha: 0.17,
    earthOrbitAlpha: 0.24,
    minorOrbit: "#9A9EA6",
    compass: "#EAEAE6",
    doubleRing: false,
    zodiac: "#B8BCC4",
    textPrimary: "#EAEAE6",
    textMuted: "#8F949C",
    accent: "#FF5A26",
    panelBg: "#0D0E11",
    sunCore: "#FFF8EB",
    sunMid: "#FFB75E",
    sunGlow: "#FF5A26",
    beltColor: "#8E939C",
    widgetTitleFont: "Menlo-Bold",
    widgetBodyFont: "Menlo-Regular",
    css: {
      bg: "#050506",
      glass: "rgba(11, 12, 14, 0.90)",
      glassStrong: "rgba(13, 14, 17, 0.96)",
      hairline: "rgba(234, 234, 230, 0.20)",
      hairlineActive: "rgba(255, 90, 38, 0.85)",
      text: "#eaeae6",
      muted: "rgba(165, 170, 178, 0.78)",
      accent: "#ff5a26",
      accentSoft: "rgba(255, 90, 38, 0.20)",
      liveDot: "#ff5a26",
      titleFont: '"SF Mono", "Menlo", monospace',
      uiFont: '"Avenir Next Condensed", "Avenir Next", -apple-system, sans-serif',
      monoFont: '"SF Mono", "Menlo", monospace',
      titleWeight: "600",
      radiusDock: "6px",
      radiusCard: "4px",
      radiusPill: "4px",
      blur: "6px",
      btnBg: "rgba(234, 234, 230, 0.06)",
      trackBg: "rgba(234, 234, 230, 0.22)",
      thumbBg: "#ff5a26",
      colorScheme: "dark"
    }
  },
  flight_light: {
    id: "flight_light",
    style: "flight",
    label: "Flight",
    isLight: true,
    bgStops: ["#F4F4F0", "#ECECE6", "#E4E4DC"],
    skyGrad: ["#F7F7F3", "#EFEFEA", "#E6E6DF"],
    orbit: "#1E2024",
    orbitAlpha: 0.18,
    earthOrbitAlpha: 0.26,
    minorOrbit: "#5C6068",
    compass: "#1E2024",
    doubleRing: false,
    zodiac: "#454952",
    textPrimary: "#16181C",
    textMuted: "#5E636C",
    accent: "#E04819",
    panelBg: "#E3E3DC",
    sunCore: "#E06D19",
    sunMid: "#F09B3E",
    sunGlow: "#E04819",
    beltColor: "#6B7078",
    widgetTitleFont: "Menlo-Bold",
    widgetBodyFont: "Menlo-Regular",
    css: {
      bg: "#f2f2ed",
      glass: "rgba(244, 244, 240, 0.90)",
      glassStrong: "rgba(247, 247, 243, 0.96)",
      hairline: "rgba(22, 24, 28, 0.18)",
      hairlineActive: "rgba(224, 72, 25, 0.85)",
      text: "#16181c",
      muted: "rgba(82, 87, 96, 0.84)",
      accent: "#e04819",
      accentSoft: "rgba(224, 72, 25, 0.14)",
      liveDot: "#e04819",
      titleFont: '"SF Mono", "Menlo", monospace',
      uiFont: '"Avenir Next Condensed", "Avenir Next", -apple-system, sans-serif',
      monoFont: '"SF Mono", "Menlo", monospace',
      titleWeight: "600",
      radiusDock: "6px",
      radiusCard: "4px",
      radiusPill: "4px",
      blur: "6px",
      btnBg: "rgba(22, 24, 28, 0.05)",
      trackBg: "rgba(22, 24, 28, 0.18)",
      thumbBg: "#e04819",
      colorScheme: "light"
    }
  },
  atlas: {
    id: "atlas",
    style: "atlas",
    label: "Atlas",
    isLight: false,
    bgStops: ["#12110F", "#171512", "#1D1A16"],
    skyGrad: ["#1E1B17", "#141210", "#0E0D0B"],
    orbit: "#DDD4C2",
    orbitAlpha: 0.22,
    earthOrbitAlpha: 0.31,
    minorOrbit: "#A89E8C",
    compass: "#E2D9C6",
    doubleRing: true,
    zodiac: "#D8CEBA",
    textPrimary: "#F5EFE3",
    textMuted: "#C4B9A6",
    accent: "#E08A64",
    panelBg: "#1B1814",
    sunCore: "#FFF6E3",
    sunMid: "#F0C374",
    sunGlow: "#CC8C3C",
    beltColor: "#A69C8A",
    widgetTitleFont: "Baskerville-SemiBold",
    widgetBodyFont: "Baskerville",
    css: {
      bg: "#12110f",
      glass: "rgba(22, 20, 17, 0.86)",
      glassStrong: "rgba(26, 23, 19, 0.95)",
      hairline: "rgba(226, 217, 198, 0.24)",
      hairlineActive: "rgba(224, 138, 100, 0.80)",
      text: "#f5efe3",
      muted: "rgba(206, 196, 178, 0.86)",
      accent: "#e08a64",
      accentSoft: "rgba(224, 138, 100, 0.18)",
      liveDot: "#e08a64",
      titleFont: '"Baskerville", "Palatino", Georgia, serif',
      uiFont: '"Baskerville", "Palatino", Georgia, serif',
      monoFont: '"SF Mono", "Menlo", monospace',
      titleWeight: "600",
      radiusDock: "10px",
      radiusCard: "8px",
      radiusPill: "999px",
      blur: "14px",
      btnBg: "rgba(226, 217, 198, 0.08)",
      trackBg: "rgba(226, 217, 198, 0.22)",
      thumbBg: "#e08a64",
      colorScheme: "dark"
    }
  },
  atlas_light: {
    id: "atlas_light",
    style: "atlas",
    label: "Atlas",
    isLight: true,
    bgStops: ["#F5F0E4", "#EFE8D8", "#E7DEC9"],
    skyGrad: ["#F8F4EA", "#EFE8D8", "#E5DAC4"],
    orbit: "#2B2620",
    orbitAlpha: 0.22,
    earthOrbitAlpha: 0.31,
    minorOrbit: "#6B6154",
    compass: "#2B2620",
    doubleRing: true,
    zodiac: "#4A4136",
    textPrimary: "#1E1A15",
    textMuted: "#6B6052",
    accent: "#9E472A",
    panelBg: "#E6DCC6",
    sunCore: "#D98A2B",
    sunMid: "#E3A74F",
    sunGlow: "#C97E28",
    beltColor: "#75695A",
    widgetTitleFont: "Baskerville-SemiBold",
    widgetBodyFont: "Baskerville",
    css: {
      bg: "#f2ece0",
      glass: "rgba(246, 241, 230, 0.86)",
      glassStrong: "rgba(248, 244, 235, 0.95)",
      hairline: "rgba(43, 38, 32, 0.22)",
      hairlineActive: "rgba(158, 71, 42, 0.72)",
      text: "#1e1a15",
      muted: "rgba(92, 82, 68, 0.82)",
      accent: "#9e472a",
      accentSoft: "rgba(158, 71, 42, 0.14)",
      liveDot: "#9e472a",
      titleFont: '"Baskerville", "Palatino", Georgia, serif',
      uiFont: '"Baskerville", "Palatino", Georgia, serif',
      monoFont: '"SF Mono", "Menlo", monospace',
      titleWeight: "600",
      radiusDock: "10px",
      radiusCard: "8px",
      radiusPill: "999px",
      blur: "14px",
      btnBg: "rgba(43, 38, 32, 0.06)",
      trackBg: "rgba(43, 38, 32, 0.20)",
      thumbBg: "#9e472a",
      colorScheme: "light"
    }
  },
  void: {
    id: "void",
    style: "void",
    label: "Void",
    isLight: false,
    bgStops: ["#000000", "#020203", "#050507"],
    skyGrad: ["#0B0C10", "#030304", "#000000"],
    orbit: "#FFFFFF",
    orbitAlpha: 0.13,
    earthOrbitAlpha: 0.19,
    minorOrbit: "#888C96",
    compass: "#FFFFFF",
    doubleRing: false,
    zodiac: "#9A9FA8",
    textPrimary: "#FFFFFF",
    textMuted: "#868A92",
    accent: "#E5E7EB",
    panelBg: "#0A0A0D",
    sunCore: "#FFFFFF",
    sunMid: "#F5E6C4",
    sunGlow: "#D4B684",
    beltColor: "#7C808A",
    widgetTitleFont: "AvenirNext-UltraLight",
    widgetBodyFont: "AvenirNext-Regular",
    css: {
      bg: "#000000",
      glass: "rgba(8, 8, 10, 0.68)",
      glassStrong: "rgba(10, 10, 13, 0.88)",
      hairline: "rgba(255, 255, 255, 0.14)",
      hairlineActive: "rgba(255, 255, 255, 0.72)",
      text: "#ffffff",
      muted: "rgba(180, 184, 194, 0.72)",
      accent: "#ffffff",
      accentSoft: "rgba(255, 255, 255, 0.14)",
      liveDot: "#ffffff",
      titleFont: '"Avenir Next", -apple-system, sans-serif',
      uiFont: '"Avenir Next", -apple-system, sans-serif',
      monoFont: '"SF Mono", "Menlo", monospace',
      titleWeight: "200",
      radiusDock: "18px",
      radiusCard: "14px",
      radiusPill: "999px",
      blur: "24px",
      btnBg: "rgba(255, 255, 255, 0.05)",
      trackBg: "rgba(255, 255, 255, 0.16)",
      thumbBg: "#ffffff",
      colorScheme: "dark"
    }
  },
  void_light: {
    id: "void_light",
    style: "void",
    label: "Void",
    isLight: true,
    bgStops: ["#FFFFFF", "#FAFAFB", "#F4F4F6"],
    skyGrad: ["#FFFFFF", "#FAFAFC", "#F3F4F6"],
    orbit: "#111114",
    orbitAlpha: 0.14,
    earthOrbitAlpha: 0.21,
    minorOrbit: "#6E717A",
    compass: "#111114",
    doubleRing: false,
    zodiac: "#5A5D66",
    textPrimary: "#111114",
    textMuted: "#6E717A",
    accent: "#111114",
    panelBg: "#F0F0F3",
    sunCore: "#C98A28",
    sunMid: "#E2B254",
    sunGlow: "#C98A28",
    beltColor: "#787B84",
    widgetTitleFont: "AvenirNext-UltraLight",
    widgetBodyFont: "AvenirNext-Regular",
    css: {
      bg: "#ffffff",
      glass: "rgba(255, 255, 255, 0.78)",
      glassStrong: "rgba(252, 252, 253, 0.92)",
      hairline: "rgba(17, 17, 20, 0.14)",
      hairlineActive: "rgba(17, 17, 20, 0.72)",
      text: "#111114",
      muted: "rgba(96, 100, 110, 0.78)",
      accent: "#111114",
      accentSoft: "rgba(17, 17, 20, 0.09)",
      liveDot: "#111114",
      titleFont: '"Avenir Next", -apple-system, sans-serif',
      uiFont: '"Avenir Next", -apple-system, sans-serif',
      monoFont: '"SF Mono", "Menlo", monospace',
      titleWeight: "300",
      radiusDock: "18px",
      radiusCard: "14px",
      radiusPill: "999px",
      blur: "24px",
      btnBg: "rgba(17, 17, 20, 0.04)",
      trackBg: "rgba(17, 17, 20, 0.14)",
      thumbBg: "#111114",
      colorScheme: "light"
    }
  }
};

function resolveThemeKey(style, appearance, isDark) {
  const s = (style === "flight" || style === "atlas" || style === "void") ? style : "brass";
  const useLight = appearance === "light" || (appearance === "auto" && !isDark);
  return useLight ? `${s}_light` : s;
}

// ============================================================================
// 2. ASTRONOMY ENGINE (J2000.0 Keplerian Elements — Offline)
// ============================================================================

const PLANETS = [
  {
    id: "mercury",
    name: "Mercury",
    abbr: "Me",
    symbol: "☿\uFE0E",
    kind: "planet",
    color: "#B8B0A6",
    lightColor: "#756D65",
    glow: "#D6CFC7",
    radiusPx: { full: 4.0, inner: 6.2 },
    periodDays: 87.969,
    a: 0.38709927, aDot: 0.00000037,
    e: 0.20563593, eDot: 0.00001906,
    L: 252.25032350, LDot: 149472.67411175,
    wBar: 77.45779628, wBarDot: 0.16047689,
    fact: "Smallest & innermost planet; eccentric orbit (e = 0.206)."
  },
  {
    id: "venus",
    name: "Venus",
    abbr: "Ve",
    symbol: "♀\uFE0E",
    kind: "planet",
    color: "#E8C98E",
    lightColor: "#B38A3B",
    glow: "#F7DFA8",
    radiusPx: { full: 5.5, inner: 8.6 },
    periodDays: 224.701,
    a: 0.72333566, aDot: 0.00000390,
    e: 0.00677672, eDot: -0.00004107,
    L: 181.97909950, LDot: 58517.81538729,
    wBar: 131.60246718, wBarDot: 0.00268329,
    fact: "Brightest planet in Earth's sky; nearly circular orbit."
  },
  {
    id: "earth",
    name: "Earth",
    abbr: "Ea",
    symbol: "⊕\uFE0E",
    kind: "planet",
    color: "#4FA8FF",
    lightColor: "#2668A8",
    glow: "#7CC4FF",
    radiusPx: { full: 6.0, inner: 9.2 },
    periodDays: 365.256,
    a: 1.00000261, aDot: 0.00000562,
    e: 0.01671123, eDot: -0.00004392,
    L: 100.46457166, LDot: 35999.37244981,
    wBar: 102.93768193, wBarDot: 0.32327364,
    fact: "Home world; 1.00 AU mean distance from the Sun."
  },
  {
    id: "mars",
    name: "Mars",
    abbr: "Ma",
    symbol: "♂\uFE0E",
    kind: "planet",
    color: "#E06D4B",
    lightColor: "#B04225",
    glow: "#F28B6B",
    radiusPx: { full: 5.0, inner: 7.4 },
    periodDays: 686.980,
    a: 1.52371034, aDot: 0.00001847,
    e: 0.09339410, eDot: 0.00007882,
    L: -4.55343205, LDot: 19140.30268499,
    wBar: -23.94362959, wBarDot: 0.44441088,
    fact: "The Red Planet; noticeably elliptical orbit (e = 0.093)."
  },
  {
    id: "jupiter",
    name: "Jupiter",
    abbr: "Ju",
    symbol: "♃\uFE0E",
    kind: "planet",
    color: "#D9A97C",
    lightColor: "#A66E3E",
    glow: "#F0C8A0",
    radiusPx: { full: 9.0, inner: 10.5 },
    periodDays: 4332.59,
    a: 5.20288700, aDot: -0.00011607,
    e: 0.04838624, eDot: -0.00013253,
    L: 34.39644051, LDot: 3034.74612775,
    wBar: 14.72847983, wBarDot: 0.21252668,
    fact: "Largest planet; more than twice as massive as all others combined."
  },
  {
    id: "saturn",
    name: "Saturn",
    abbr: "Sa",
    symbol: "♄\uFE0E",
    kind: "planet",
    color: "#E6CF9B",
    lightColor: "#9E844A",
    glow: "#F5E2B8",
    radiusPx: { full: 7.8, inner: 9.2 },
    periodDays: 10759.22,
    hasRings: true,
    a: 9.53667594, aDot: -0.00125060,
    e: 0.05386179, eDot: -0.00050991,
    L: 49.95424423, LDot: 1222.49362201,
    wBar: 92.59887831, wBarDot: -0.41897216,
    fact: "Ringed gas giant; completes one orbit every 29.5 Earth years."
  },
  {
    id: "uranus",
    name: "Uranus",
    abbr: "Ur",
    symbol: "♅\uFE0E",
    kind: "planet",
    color: "#7FD8E6",
    lightColor: "#3A8896",
    glow: "#A8EAF5",
    radiusPx: { full: 6.2, inner: 7.5 },
    periodDays: 30688.5,
    a: 19.18916464, aDot: -0.00196176,
    e: 0.04725744, eDot: -0.00004397,
    L: 313.23810451, LDot: 428.48202785,
    wBar: 170.95427630, wBarDot: 0.40805281,
    fact: "Ice giant tilted 98° on its side; 84-year orbit."
  },
  {
    id: "neptune",
    name: "Neptune",
    abbr: "Ne",
    symbol: "♆\uFE0E",
    kind: "planet",
    color: "#4F7CFF",
    lightColor: "#2E4FA3",
    glow: "#7FA0FF",
    radiusPx: { full: 6.0, inner: 7.4 },
    periodDays: 60182.0,
    a: 30.06992276, aDot: 0.00026291,
    e: 0.00859048, eDot: 0.00005105,
    L: -55.12002969, LDot: 218.45945325,
    wBar: 44.96476227, wBarDot: -0.32241464,
    fact: "Outermost major planet; 30 AU from the Sun (165-year orbit)."
  }
];

const MINOR_BODIES = [
  {
    id: "vesta",
    name: "Vesta",
    abbr: "Ves",
    symbol: "⚶\uFE0E",
    kind: "minor",
    beltPos: 3.35,
    color: "#C4CDD9",
    lightColor: "#635E56",
    glow: "#DDE6F2",
    radiusPx: { full: 2.6, inner: 3.2 },
    periodDays: 1325.75,
    a: 2.3615, aDot: 0,
    e: 0.0887, eDot: 0,
    L: 275.91, LDot: 9918.16,
    wBar: 255.05, wBarDot: 0,
    fact: "Brightest main-belt asteroid; protoplanet with a giant south-pole basin."
  },
  {
    id: "juno",
    name: "Juno",
    abbr: "Jun",
    symbol: "⚵\uFE0E",
    kind: "minor",
    beltPos: 3.48,
    color: "#A9B5C9",
    lightColor: "#6F685E",
    glow: "#C8D3E6",
    radiusPx: { full: 2.3, inner: 3.0 },
    periodDays: 1592.7,
    a: 2.6691, aDot: 0,
    e: 0.2563, eDot: 0,
    L: 288.17, LDot: 8255.79,
    wBar: 57.95, wBarDot: 0,
    fact: "Stony main-belt asteroid with a strongly eccentric orbit (e = 0.256)."
  },
  {
    id: "ceres",
    name: "Ceres",
    abbr: "Cer",
    symbol: "⚳\uFE0E",
    kind: "minor",
    beltPos: 3.58,
    color: "#CBD3DF",
    lightColor: "#57514A",
    glow: "#E6ECF5",
    radiusPx: { full: 3.1, inner: 3.8 },
    periodDays: 1681.63,
    a: 2.7675, aDot: 0,
    e: 0.0758, eDot: 0,
    L: 249.89, LDot: 7819.20,
    wBar: 153.90, wBarDot: 0,
    fact: "Dwarf planet & largest object in the asteroid belt (~940 km wide)."
  },
  {
    id: "pallas",
    name: "Pallas",
    abbr: "Pal",
    symbol: "⚴\uFE0E",
    kind: "minor",
    beltPos: 3.66,
    color: "#9AA9C2",
    lightColor: "#6A645C",
    glow: "#BCCAE0",
    radiusPx: { full: 2.5, inner: 3.1 },
    periodDays: 1686.5,
    a: 2.7730, aDot: 0,
    e: 0.2305, eDot: 0,
    L: 11.90, LDot: 7796.62,
    wBar: 123.13, wBarDot: 0,
    fact: "Third-largest asteroid; steeply inclined & eccentric belt orbit."
  },
  {
    id: "pluto",
    name: "Pluto",
    abbr: "Plu",
    symbol: "♇\uFE0E",
    kind: "minor",
    beltPos: 7.72,
    color: "#C9B3A3",
    lightColor: "#785D4C",
    glow: "#E3CFC0",
    radiusPx: { full: 2.9, inner: 3.5 },
    periodDays: 90560.0,
    a: 39.48211675, aDot: -0.00031596,
    e: 0.24882730, eDot: 0.00005170,
    L: 238.92903833, LDot: 145.20780515,
    wBar: 224.06891629, wBarDot: -0.04062942,
    fact: "Kuiper Belt dwarf planet; eccentric 248-year orbit crosses inside Neptune's."
  }
];

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

// ============================================================================
// 2B. REAL J2000.0 BRIGHT STAR CATALOG & IAU ECLIPTIC CONSTELLATIONS (Offline)
//     Format: [name, raHours, decDeg, vMag, spectralHex, spectralClass]
// ============================================================================

const REAL_STARS = [
  ["Sirius", 6.7525, -16.716, -1.46, "#DCE8FF", "A1V · Brightest star in Earth's sky"],
  ["Canopus", 6.3992, -52.696, -0.74, "#EEF4FF", "A9II · Southern supergiant in Carina"],
  ["Rigil Kentaurus", 14.6600, -60.834, -0.27, "#FFF2D6", "G2V · Nearest star system (4.37 ly)"],
  ["Arcturus", 14.2610, 19.182, -0.05, "#FFD4A3", "K1III · Orange giant in Boötes"],
  ["Vega", 18.6156, 38.784, 0.03, "#D8E7FF", "A0V · Former & future north pole star"],
  ["Capella", 5.2782, 45.998, 0.08, "#FFF0CC", "G8III · Quadruple star system in Auriga"],
  ["Rigel", 5.2423, -8.202, 0.13, "#CFE2FF", "B8Ia · Blue supergiant in Orion"],
  ["Procyon", 7.6550, 5.225, 0.34, "#F7F6EB", "F5IV · Binary star 11.5 ly away"],
  ["Achernar", 1.6286, -57.237, 0.46, "#CADFFF", "B6V · Rapidly spinning oblate star"],
  ["Betelgeuse", 5.9195, 7.407, 0.50, "#FFB88C", "M1Iab · Red supergiant in Orion"],
  ["Hadar", 14.0637, -60.373, 0.61, "#C4DCFF", "B1III · Triple blue giant in Centaurus"],
  ["Altair", 19.8464, 8.868, 0.76, "#E6EFFF", "A7V · Fast rotator in Aquila (16.7 ly)"],
  ["Acrux", 12.4433, -63.099, 0.76, "#C2DAFF", "B0.5IV · Brightest star of the Southern Cross"],
  ["Aldebaran", 4.5987, 16.509, 0.86, "#FFC48C", "K5III · Eye of Taurus along the ecliptic"],
  ["Antares", 16.4901, -26.432, 0.96, "#FFAD7A", "M1Ib · Red supergiant heart of Scorpius"],
  ["Spica", 13.4199, -11.161, 0.97, "#C6DDFF", "B1III · Close binary giant in Virgo"],
  ["Pollux", 7.7553, 28.026, 1.14, "#FFDDB0", "K0III · Orange giant in Gemini"],
  ["Fomalhaut", 22.9608, -29.622, 1.16, "#E0ECFF", "A3V · Young star with debris ring"],
  ["Deneb", 20.6905, 45.280, 1.25, "#DDEAFF", "A2Ia · Luminous supergiant in Cygnus"],
  ["Mimosa", 12.7953, -59.689, 1.25, "#C2DAFF", "B0.5III · Blue giant in Crux"],
  ["Regulus", 10.1395, 11.967, 1.35, "#CFE2FF", "B8IV · Heart of Leo right on the ecliptic"],
  ["Adhara", 6.9771, -28.972, 1.50, "#C8DFFF", "B2II · Bright UV source in Canis Major"],
  ["Castor", 7.5767, 31.888, 1.58, "#DCE8FF", "A1V · Sextuple star system in Gemini"],
  ["Gacrux", 12.5194, -57.113, 1.63, "#FFB584", "M3III · Red giant in Crux"],
  ["Shaula", 17.5601, -37.104, 1.63, "#C8DFFF", "B2IV · Stinger of Scorpius"],
  ["Bellatrix", 5.4188, 6.350, 1.64, "#C8DFFF", "B2III · Blue giant in Orion"],
  ["Elnath", 5.4382, 28.607, 1.65, "#CEE1FF", "B7III · Northern horn of Taurus"],
  ["Miaplacidus", 9.2200, -69.717, 1.68, "#DCE8FF", "A1III · Bright star in Carina"],
  ["Alnilam", 5.6036, -1.202, 1.69, "#C2DAFF", "B0Ia · Center star of Orion's Belt"],
  ["Alnair", 22.1372, -46.961, 1.74, "#CADFFF", "B6V · Brightest star in Grus"],
  ["Alnitak", 5.6793, -1.943, 1.77, "#BDD7FF", "O9.5Ib · Eastern star of Orion's Belt"],
  ["Alioth", 12.9005, 55.960, 1.77, "#DCE8FF", "A1III · Brightest star in Ursa Major"],
  ["Mirfak", 3.4054, 49.861, 1.79, "#F7F5E8", "F5Ib · Supergiant in Perseus"],
  ["Dubhe", 11.0621, 61.751, 1.79, "#FFDDB0", "K0III · Pointer star in the Big Dipper"],
  ["Wezen", 7.1399, -26.393, 1.84, "#FFF2D8", "F8Ia · Yellow supergiant in Canis Major"],
  ["Kaus Australis", 18.4029, -34.385, 1.85, "#D4E4FF", "B9.5III · Brightest star in Sagittarius"],
  ["Avior", 8.3752, -59.509, 1.86, "#FFCCA0", "K3III · Binary giant in Carina"],
  ["Alkaid", 13.7923, 49.313, 1.86, "#C8DFFF", "B3V · Tip of the Big Dipper's handle"],
  ["Sargas", 17.6220, -42.998, 1.87, "#F5F5EC", "F1II · Bright giant in Scorpius"],
  ["Menkalinan", 5.9921, 44.947, 1.90, "#DCE8FF", "A1IV · Eclipsing binary in Auriga"],
  ["Atria", 16.8111, -69.028, 1.92, "#FFD0A6", "K2II · Orange giant in Triangulum Australe"],
  ["Alhena", 6.6285, 16.399, 1.93, "#DCE8FF", "A1IV · Bright subgiant in Gemini"],
  ["Peacock", 20.4275, -56.735, 1.94, "#C8DFFF", "B2IV · Brightest star in Pavo"],
  ["Polaris", 2.5303, 89.264, 1.98, "#FFF4DC", "F7Ib · North Star (Cepheid supergiant)"],
  ["Mirzam", 6.3783, -17.956, 1.98, "#C4DCFF", "B1II · Pulsating giant in Canis Major"],
  ["Alphard", 9.4598, -8.659, 1.98, "#FFCCA0", "K3II · Solitary orange giant in Hydra"],
  ["Hamal", 2.1196, 23.462, 2.00, "#FFD0A6", "K2III · Brightest star in Aries"],
  ["Algieba", 10.3329, 19.842, 2.01, "#FFD4A3", "K1III · Golden binary giant in Leo"],
  ["Diphda", 0.7265, -17.987, 2.02, "#FFDDB0", "K0III · Brightest star in Cetus"],
  ["Nunki", 18.9211, -26.297, 2.02, "#C8DFFF", "B2.5V · Teapot handle star in Sagittarius"],
  ["Mirach", 1.1622, 35.621, 2.05, "#FFBA8C", "M0III · Red giant in Andromeda"],
  ["Alpheratz", 0.1398, 29.091, 2.06, "#CFE2FF", "B8IV · Corner of the Great Square"],
  ["Menkent", 14.1114, -36.370, 2.06, "#FFDDB0", "K0III · Orange giant in Centaurus"],
  ["Rasalhague", 17.5822, 12.560, 2.07, "#E2EDFF", "A5III · Brightest star in Ophiuchus"],
  ["Kochab", 14.8451, 74.156, 2.08, "#FFC692", "K4III · Guardian of the Pole in Ursa Minor"],
  ["Saiph", 5.7959, -9.670, 2.09, "#C2DAFF", "B0.5Ia · Southeastern star of Orion"],
  ["Algol", 3.1361, 40.956, 2.12, "#CFE2FF", "B8V · Famous eclipsing binary in Perseus"],
  ["Denebola", 11.8177, 14.572, 2.14, "#E0ECFF", "A3V · Tail of Leo (36 ly away)"],
  ["Mintaka", 5.5334, -0.299, 2.23, "#BDD7FF", "O9.5II · Western star of Orion's Belt"],
  ["Alphecca", 15.5781, 26.715, 2.23, "#D8E7FF", "A0V · Jewel of Corona Borealis"],
  ["Dschubba", 16.0056, -22.622, 2.32, "#C2DAFF", "B0.3IV · Forehead of Scorpius"],
  ["Enif", 21.7364, 9.875, 2.39, "#FFD0A6", "K2Ib · Orange supergiant in Pegasus"],
  ["Scheat", 23.0629, 28.083, 2.42, "#FFB584", "M2.5II · Red giant in Pegasus"],
  ["Sabik", 17.1730, -15.725, 2.43, "#DDEAFF", "A2V · Binary star in Ophiuchus"],
  ["Markab", 23.0793, 15.205, 2.49, "#D2E3FF", "B9III · Saddle star of Pegasus"],
  ["Menkar", 3.0380, 4.090, 2.53, "#FFB88C", "M1.5III · Red giant in Cetus"],
  ["Zubeneschamali", 15.2834, -9.383, 2.61, "#CFE2FF", "B8V · Brightest star in Libra"],
  ["Unukalhai", 15.7378, 6.426, 2.63, "#FFD0A6", "K2III · Heart of Serpens"],
  ["Sheratan", 1.9107, 20.808, 2.64, "#E2EDFF", "A5V · Binary star in Aries"],
  ["Zubenelgenubi", 14.8480, -16.042, 2.75, "#E0ECFF", "A3IV · Double star along the ecliptic in Libra"],
  ["Deneb Algedi", 21.7840, -16.127, 2.85, "#E6EFFF", "A7m · Brightest star in Capricornus"],
  ["Sadalsuud", 21.5260, -5.571, 2.87, "#FFF3D8", "G0Ib · Yellow supergiant in Aquarius"],
  ["Alcyone", 3.7914, 24.105, 2.87, "#CEE1FF", "B7III · Brightest star of the Pleiades"],
  ["Sadalmelik", 22.0964, -0.320, 2.94, "#FFF2D6", "G2Ib · Supergiant in Aquarius"],
  ["Alrescha", 2.0340, 2.764, 3.82, "#D8E7FF", "A0p · Knot binding the fishes of Pisces"],
  ["Acubens", 8.9746, 11.858, 4.25, "#E2EDFF", "A5m · Claw star of Cancer"]
];

const ZODIAC_RING = [
  { abbr: "PSC", glyph: "♓\uFE0E", name: "Pisces", start: 351.6, mid: 10.2 },
  { abbr: "ARI", glyph: "♈\uFE0E", name: "Aries", start: 28.7, mid: 41.0 },
  { abbr: "TAU", glyph: "♉\uFE0E", name: "Taurus", start: 53.4, mid: 71.8 },
  { abbr: "GEM", glyph: "♊\uFE0E", name: "Gemini", start: 90.1, mid: 104.0 },
  { abbr: "CNC", glyph: "♋\uFE0E", name: "Cancer", start: 118.0, mid: 128.0 },
  { abbr: "LEO", glyph: "♌\uFE0E", name: "Leo", start: 138.0, mid: 155.9 },
  { abbr: "VIR", glyph: "♍\uFE0E", name: "Virgo", start: 173.8, mid: 195.8 },
  { abbr: "LIB", glyph: "♎\uFE0E", name: "Libra", start: 217.8, mid: 229.4 },
  { abbr: "SCO", glyph: "♏\uFE0E", name: "Scorpius", start: 241.0, mid: 253.5 },
  { abbr: "SGR", glyph: "♐\uFE0E", name: "Sagittarius", start: 266.2, mid: 283.0 },
  { abbr: "CAP", glyph: "♑\uFE0E", name: "Capricornus", start: 299.7, mid: 313.6 },
  { abbr: "AQR", glyph: "♒\uFE0E", name: "Aquarius", start: 327.5, mid: 339.5 }
];

// Real J2000 stick-figure vertices [raHours, decDeg] & edges for the 12 IAU zodiac constellations
const ZODIAC_PATTERNS_RAW = {
  ARI: { stars: [[2.120,23.46],[1.911,20.81],[1.892,19.29],[2.833,27.26]], edges: [[2,1],[1,0],[0,3]] },
  TAU: { stars: [[4.599,16.51],[5.438,28.61],[5.627,21.14],[4.477,19.18],[4.330,15.63],[4.011,12.49],[3.791,24.11]], edges: [[1,3],[3,4],[4,0],[0,2],[4,5],[3,6]] },
  GEM: { stars: [[7.577,31.89],[7.755,28.03],[6.629,16.40],[7.335,21.98],[6.732,25.13],[6.383,22.51],[7.068,20.57]], edges: [[0,1],[0,4],[4,5],[1,3],[3,6],[6,2]] },
  CNC: { stars: [[8.975,11.86],[8.275,9.19],[8.721,21.47],[8.745,18.15],[8.778,28.76]], edges: [[4,2],[2,3],[3,0],[3,1]] },
  LEO: { stars: [[10.140,11.97],[10.122,16.76],[10.333,19.84],[10.278,23.42],[9.879,26.01],[9.764,23.77],[11.235,20.52],[11.237,15.43],[11.818,14.57]], edges: [[0,1],[1,2],[2,3],[3,4],[4,5],[2,6],[6,8],[8,7],[7,0],[6,7]] },
  VIR: { stars: [[13.420,-11.16],[12.694,-1.45],[13.036,10.96],[12.927,3.40],[13.578,-0.60],[11.845,1.76],[12.332,-0.67]], edges: [[5,6],[6,1],[1,3],[3,2],[3,4],[4,0],[1,0]] },
  LIB: { stars: [[14.848,-16.04],[15.283,-9.38],[15.592,-14.79],[15.068,-25.28]], edges: [[0,1],[1,2],[2,0],[0,3]] },
  SCO: { stars: [[16.091,-19.81],[16.006,-22.62],[15.981,-26.11],[16.490,-26.43],[16.598,-28.22],[16.836,-34.29],[17.622,-43.00],[17.560,-37.10]], edges: [[0,1],[1,2],[1,3],[3,4],[4,5],[5,6],[6,7]] },
  SGR: { stars: [[18.350,-29.83],[18.403,-34.39],[18.466,-25.42],[18.921,-26.30],[19.043,-29.88],[18.761,-27.00],[18.097,-30.42]], edges: [[6,0],[0,1],[1,4],[4,3],[3,5],[5,2],[2,0],[0,5],[5,4]] },
  CAP: { stars: [[20.301,-12.54],[20.350,-14.78],[21.784,-16.13],[21.668,-16.66],[20.865,-26.92],[21.444,-22.41]], edges: [[0,1],[1,4],[4,5],[5,3],[3,2],[2,0]] },
  AQR: { stars: [[22.096,-0.32],[21.526,-5.57],[22.361,-1.39],[22.911,-15.82],[22.281,-7.78],[22.877,-7.58]], edges: [[1,0],[0,2],[0,4],[4,5],[5,3]] },
  PSC: { stars: [[2.034,2.76],[1.525,15.35],[1.193,30.09],[1.690,5.49],[23.988,6.86],[23.286,3.28],[23.466,6.38]], edges: [[2,1],[1,0],[0,3],[3,4],[4,6],[6,5],[5,4]] }
};

const OBLIQUITY_RAD = 23.4392911 * DEG2RAD;

function toJulianDate(date) {
  return date.getTime() / 86400000 + 2440587.5;
}

function normalizeDeg(deg) {
  let d = deg % 360;
  return d < 0 ? d + 360 : d;
}

function raDecToEcliptic(raHours, decDeg) {
  const ra = raHours * 15 * DEG2RAD;
  const dec = decDeg * DEG2RAD;
  const sinB = Math.sin(dec) * Math.cos(OBLIQUITY_RAD) - Math.cos(dec) * Math.sin(OBLIQUITY_RAD) * Math.sin(ra);
  const latRad = Math.asin(Math.max(-1, Math.min(1, sinB)));
  const y = Math.sin(ra) * Math.cos(OBLIQUITY_RAD) + Math.tan(dec) * Math.sin(OBLIQUITY_RAD);
  const x = Math.cos(ra);
  const lonDeg = normalizeDeg(Math.atan2(y, x) * RAD2DEG);
  return { lonDeg, lonRad: lonDeg * DEG2RAD, latDeg: latRad * RAD2DEG };
}

const STAR_BAYER = {"Sirius":"α CMa","Canopus":"α Car","Rigil Kentaurus":"α Cen","Arcturus":"α Boo","Vega":"α Lyr","Capella":"α Aur","Rigel":"β Ori","Procyon":"α CMi","Achernar":"α Eri","Betelgeuse":"α Ori","Hadar":"β Cen","Altair":"α Aql","Acrux":"α Cru","Aldebaran":"α Tau","Antares":"α Sco","Spica":"α Vir","Pollux":"β Gem","Fomalhaut":"α PsA","Deneb":"α Cyg","Mimosa":"β Cru","Regulus":"α Leo","Adhara":"ε CMa","Castor":"α Gem","Gacrux":"γ Cru","Shaula":"λ Sco","Bellatrix":"γ Ori","Elnath":"β Tau","Miaplacidus":"β Car","Alnilam":"ε Ori","Alnair":"α Gru","Alnitak":"ζ Ori","Alioth":"ε UMa","Mirfak":"α Per","Dubhe":"α UMa","Wezen":"δ CMa","Kaus Australis":"ε Sgr","Avior":"ε Car","Alkaid":"η UMa","Sargas":"θ Sco","Menkalinan":"β Aur","Atria":"α TrA","Alhena":"γ Gem","Peacock":"α Pav","Polaris":"α UMi","Mirzam":"β CMa","Alphard":"α Hya","Hamal":"α Ari","Algieba":"γ Leo","Diphda":"β Cet","Nunki":"σ Sgr","Mirach":"β And","Alpheratz":"α And","Menkent":"θ Cen","Rasalhague":"α Oph","Kochab":"β UMi","Saiph":"κ Ori","Algol":"β Per","Denebola":"β Leo","Mintaka":"δ Ori","Alphecca":"α CrB","Dschubba":"δ Sco","Enif":"ε Peg","Scheat":"β Peg","Sabik":"η Oph","Markab":"α Peg","Menkar":"α Cet","Zubeneschamali":"β Lib","Unukalhai":"α Ser","Sheratan":"β Ari","Zubenelgenubi":"α Lib","Deneb Algedi":"δ Cap","Sadalsuud":"β Aqr","Alcyone":"η Tau","Sadalmelik":"α Aqr","Alrescha":"α Psc","Acubens":"α Cnc"};
const ECLIPTIC_STARS = REAL_STARS.map(([name, raH, decDeg, mag, color, info], idx) => {
  const ec = raDecToEcliptic(raH, decDeg);
  return { id: "star_" + idx, name, bayer: STAR_BAYER[name] || "", mag, color, info, ...ec };
});

const ZODIAC_PATTERNS = {};
for (const abbr of Object.keys(ZODIAC_PATTERNS_RAW)) {
  const raw = ZODIAC_PATTERNS_RAW[abbr];
  ZODIAC_PATTERNS[abbr] = {
    stars: raw.stars.map(([raH, dec]) => raDecToEcliptic(raH, dec)),
    edges: raw.edges
  };
}

function computePlanetState(planet, date) {
  const jd = toJulianDate(date);
  const T = (jd - 2451545.0) / 36525.0;

  const a = planet.a + planet.aDot * T;
  const e = planet.e + planet.eDot * T;
  const L = planet.L + planet.LDot * T;
  const wBar = planet.wBar + planet.wBarDot * T;

  let M = normalizeDeg(L - wBar);
  if (M > 180) M -= 360;
  const Mrad = M * DEG2RAD;

  let E = Mrad + e * Math.sin(Mrad);
  for (let i = 0; i < 6; i++) {
    const dE = (E - e * Math.sin(E) - Mrad) / (1 - e * Math.cos(E));
    E -= dE;
  }

  const xOrb = a * (Math.cos(E) - e);
  const yOrb = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const r = Math.hypot(xOrb, yOrb);
  const nu = Math.atan2(yOrb, xOrb) * RAD2DEG;
  const lonDeg = normalizeDeg(wBar + nu);
  const lonRad = lonDeg * DEG2RAD;
  const wBarRad = normalizeDeg(wBar) * DEG2RAD;

  return { planet, a, e, r, lonDeg, lonRad, wBarRad };
}

function computeMoonPhase(date) {
  // Jean Meeus, Astronomical Algorithms Ch. 48 (Eq. 48.4) — true elliptical lunar phase
  const jd = toJulianDate(date);
  const T = (jd - 2451545.0) / 36525.0;
  const D = normalizeDeg(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T);
  const M = normalizeDeg(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T);
  const Mp = normalizeDeg(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T);
  const iDeg = 180 - D
    - 6.289 * Math.sin(Mp * DEG2RAD)
    + 2.100 * Math.sin(M * DEG2RAD)
    - 1.274 * Math.sin((2 * D - Mp) * DEG2RAD)
    - 0.658 * Math.sin(2 * D * DEG2RAD)
    - 0.214 * Math.sin(2 * Mp * DEG2RAD)
    - 0.110 * Math.sin(D * DEG2RAD);
  const elongDeg = normalizeDeg(180 - iDeg);
  const phase = elongDeg / 360;
  const illumPct = ((1 + Math.cos(iDeg * DEG2RAD)) / 2) * 100;
  const illumination = Math.round(illumPct);
  const angleRad = elongDeg * DEG2RAD;

  let name = "New Moon";
  if (phase < 0.03 || phase >= 0.97) name = "New Moon";
  else if (phase < 0.22) name = "Waxing Crescent";
  else if (phase < 0.28) name = "First Quarter";
  else if (phase < 0.47) name = "Waxing Gibbous";
  else if (phase < 0.53) name = "Full Moon";
  else if (phase < 0.72) name = "Waning Gibbous";
  else if (phase < 0.78) name = "Last Quarter";
  else name = "Waning Crescent";

  return { phase, illumination, illumPct, angleRad, name };
}

function formatDateShort(date) {
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  return `${months[date.getMonth()]} ${String(date.getDate()).padStart(2, "0")}, ${date.getFullYear()}`;
}

function formatISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// ============================================================================
// 3. CONFIGURATION & PARAMETER PARSING
// ============================================================================

function parseOptions() {
  const opts = {
    view: "full",
    style: "brass",      // "brass" | "flight" | "void"
    appearance: "dark",  // "dark" | "light" | "auto"
    theme: "brass",
    orbitMode: "elliptic", // "elliptic" | "circular" | "true"
    frame: "helio",        // "helio" | "geo"
    showMinors: false,
    showStars: true,
    showLabels: true,
    tiltDeg: 0,
    yawDeg: 0,
    useSymbols: false,
    date: new Date(),
    customDate: false
  };

  const rawParam = (args.widgetParameter || "").trim();
  const qp = args.queryParameters || {};

  if (qp.view === "inner" || qp.view === "full") opts.view = qp.view;
  let explicitAppearance = false;
  if (qp.style === "brass" || qp.style === "flight" || qp.style === "atlas" || qp.style === "void") opts.style = qp.style;
  if (qp.appearance === "dark" || qp.appearance === "light" || qp.appearance === "auto") {
    opts.appearance = qp.appearance;
    explicitAppearance = true;
  }
  if (qp.orbit === "elliptic" || qp.orbit === "circular" || qp.orbit === "true") opts.orbitMode = qp.orbit;
  if (qp.frame === "helio" || qp.frame === "geo") opts.frame = qp.frame;
  if (qp.minors === "1") opts.showMinors = true;
  if (qp.stars === "0") opts.showStars = false;
  else if (qp.stars === "1") opts.showStars = true;
  if (qp.tilt !== undefined && !isNaN(Number(qp.tilt))) opts.tiltDeg = Math.max(0, Math.min(90, Math.round(Number(qp.tilt))));
  if (qp.yaw !== undefined && !isNaN(Number(qp.yaw))) opts.yawDeg = ((Math.round(Number(qp.yaw)) % 360) + 360) % 360;
  if (qp.symbols === "1") opts.useSymbols = true;
  if (qp.labels === "0") opts.showLabels = false;
  if (qp.date && /^\d{4}-\d{2}-\d{2}$/.test(qp.date)) {
    const parsed = new Date(qp.date + "T12:00:00");
    if (!isNaN(parsed.getTime())) {
      opts.date = parsed;
      opts.customDate = true;
    }
  }

  if (rawParam.length > 0) {
    const tokens = rawParam.split(/[,\s]+/).map(t => t.toLowerCase()).filter(Boolean);
    for (const tok of tokens) {
      if (tok === "inner") opts.view = "inner";
      else if (tok === "full") opts.view = "full";
      else if (tok === "brass" || tok === "flight" || tok === "atlas" || tok === "void") opts.style = tok;
      else if (tok === "dark" || tok === "light" || tok === "auto") { opts.appearance = tok; explicitAppearance = true; }
      else if (tok === "elliptic" || tok === "elliptical") opts.orbitMode = "elliptic";
      else if (tok === "circular") opts.orbitMode = "circular";
      else if (tok === "true" || tok === "trueau") opts.orbitMode = "true";
      else if (tok === "geo" || tok === "geocentric") opts.frame = "geo";
      else if (tok === "helio" || tok === "heliocentric") opts.frame = "helio";
      else if (tok === "minors" || tok === "asteroids") opts.showMinors = true;
      else if (tok === "nostars") opts.showStars = false;
      else if (tok === "stars") opts.showStars = true;
      else if (tok === "top") opts.tiltDeg = 0;
      else if (tok === "iso" || tok === "45") opts.tiltDeg = 45;
      else if (tok === "side" || tok === "edge" || tok === "90") opts.tiltDeg = 90;
      else if (/^tilt=?(\d+(?:\.\d+)?)$/.test(tok)) opts.tiltDeg = Math.max(0, Math.min(90, Math.round(Number(tok.match(/^tilt=?(\d+(?:\.\d+)?)$/)[1]))));
      else if (/^(?:yaw|spin)=?(-?\d+(?:\.\d+)?)$/.test(tok)) opts.yawDeg = ((Math.round(Number(tok.match(/^(?:yaw|spin)=?(-?\d+(?:\.\d+)?)$/)[1])) % 360) + 360) % 360;
      else if (tok === "nolabels" || tok === "clean") opts.showLabels = false;
      else if (tok === "labels") opts.showLabels = true;
      else if (tok === "symbols" || tok === "glyphs") { opts.showLabels = true; opts.useSymbols = true; }
      else if (/^\d{4}-\d{2}-\d{2}$/.test(tok)) {
        const parsed = new Date(tok + "T12:00:00");
        if (!isNaN(parsed.getTime())) {
          opts.date = parsed;
          opts.customDate = true;
        }
      }
    }
  }

  if (!explicitAppearance && opts.style === "atlas") opts.appearance = "light";
  const isDark = (typeof Device !== "undefined" && typeof Device.isUsingDarkAppearance === "function")
    ? Device.isUsingDarkAppearance()
    : true;
  opts.theme = resolveThemeKey(opts.style, opts.appearance, isDark);
  return opts;
}

// ============================================================================
// 4. SQUARE 1:1 ORRERY RENDERER (Always perfectly round on any iPhone)
// ============================================================================

function drawEllipticalPath(ctx, cx, cy, aAU, e, wBarRad, radiusFn) {
  const steps = 96;
  const k = Math.sqrt(1 - e * e);
  const p = new Path();
  for (let i = 0; i <= steps; i++) {
    const E = (i / steps) * Math.PI * 2;
    const cosE = Math.cos(E), sinE = Math.sin(E);
    const rAU = aAU * (1 - e * cosE);
    const lon = wBarRad + Math.atan2(k * sinE, cosE - e);
    const rPx = radiusFn(rAU);
    const x = cx + Math.cos(lon) * rPx;
    const y = cy - Math.sin(lon) * rPx;
    if (i === 0) p.move(new Point(x, y));
    else p.addLine(new Point(x, y));
  }
  ctx.addPath(p);
  ctx.strokePath();
}

const WIDGET_BODY_3D = {
  mercury: { incDeg: 7.005, nodeDeg: 48.331 },
  venus:   { incDeg: 3.395, nodeDeg: 76.680 },
  earth:   { incDeg: 0.0,   nodeDeg: 0.0 },
  mars:    { incDeg: 1.850, nodeDeg: 49.558 },
  jupiter: { incDeg: 1.303, nodeDeg: 100.464 },
  saturn:  { incDeg: 2.489, nodeDeg: 113.665 },
  uranus:  { incDeg: 0.773, nodeDeg: 74.006 },
  neptune: { incDeg: 1.770, nodeDeg: 131.784 },
  vesta:   { incDeg: 7.142, nodeDeg: 103.81 },
  juno:    { incDeg: 12.982, nodeDeg: 169.85 },
  ceres:   { incDeg: 10.594, nodeDeg: 80.26 },
  pallas:  { incDeg: 34.837, nodeDeg: 173.02 },
  pluto:   { incDeg: 17.16,  nodeDeg: 110.299 }
};
function widgetBodyUnit3D(lonRad, id) {
  const b3 = WIDGET_BODY_3D[id];
  if (!b3 || b3.incDeg === 0) return { ux: Math.cos(lonRad), uy: Math.sin(lonRad), uz: 0 };
  const inc = b3.incDeg * DEG2RAD, node = b3.nodeDeg * DEG2RAD;
  const u = lonRad - node;
  const cosU = Math.cos(u), sinU = Math.sin(u);
  const cosN = Math.cos(node), sinN = Math.sin(node);
  const cosI = Math.cos(inc), sinI = Math.sin(inc);
  return { ux: cosN * cosU - sinN * sinU * cosI, uy: sinN * cosU + cosN * sinU * cosI, uz: sinU * sinI };
}

function drawSquareOrrery(canvasSize, opts, family) {
  const theme = THEMES[opts.theme] || THEMES.brass;
  const ctx = new DrawContext();
  ctx.size = new Size(canvasSize, canvasSize);
  ctx.opaque = false;
  ctx.respectScreenScale = true;

  const cx = canvasSize / 2;
  const cy = canvasSize / 2;
  const maxRadius = canvasSize * (family === "large" ? 0.40 : 0.43);
  const compassR = maxRadius + canvasSize * 0.024;
  const tiltDeg = opts.tiltDeg || 0;
  const yawDeg = opts.yawDeg || 0;
  const is3D = tiltDeg !== 0 || yawDeg !== 0;
  const cosY = Math.cos(yawDeg * DEG2RAD), sinY = Math.sin(yawDeg * DEG2RAD);
  const cosT = Math.cos(tiltDeg * DEG2RAD), sinT = Math.sin(tiltDeg * DEG2RAD);
  function proj3(x, y, z) {
    const rx = x * cosY + y * sinY;
    const ry = -x * sinY + y * cosY;
    return { x: cx + rx, y: cy - (ry * cosT + z * sinT), depth: -ry * sinT + z * cosT };
  }
  function strokeEclRingW(r) {
    const p = new Path();
    const steps = 80;
    for (let k = 0; k <= steps; k++) {
      const a = (k / steps) * Math.PI * 2;
      const pt = proj3(Math.cos(a) * r, Math.sin(a) * r, 0);
      if (k === 0) p.move(new Point(pt.x, pt.y));
      else p.addLine(new Point(pt.x, pt.y));
    }
    ctx.addPath(p);
    ctx.strokePath();
  }

  // Real J2000 catalog stars (softly dimmed; ink dots on Atlas parchment)
  if (opts.showStars) for (const s of ECLIPTIC_STARS) {
    let sx, sy, depthFade = 1;
    if (!is3D) {
      if (s.latDeg > 14) continue;
      const dist = ((s.latDeg + 90) / 90) * compassR;
      sx = cx + Math.cos(s.lonRad) * dist;
      sy = cy - Math.sin(s.lonRad) * dist;
    } else {
      const lat = s.latDeg * DEG2RAD;
      const skyR = compassR * 1.18;
      const pt = proj3(Math.cos(lat) * Math.cos(s.lonRad) * skyR, Math.cos(lat) * Math.sin(s.lonRad) * skyR, Math.sin(lat) * skyR);
      sx = pt.x; sy = pt.y;
      depthFade = pt.depth >= 0 ? 1.0 : Math.max(0.24, 1 + (pt.depth / skyR) * 0.76);
    }
    if (sx < 2 || sx > canvasSize - 2 || sy < 2 || sy > canvasSize - 2) continue;
    const sr = Math.max(0.65, (1.80 - s.mag * 0.34) * (canvasSize / 420));
    const alpha = Math.max(0.14, Math.min(0.52, 0.48 - s.mag * 0.09)) * depthFade;
    const starCol = theme.isLight ? "#2A251F" : s.color;
    if (!theme.isLight && s.mag < 0.8) {
      ctx.setFillColor(new Color(starCol, alpha * 0.24));
      ctx.fillEllipse(new Rect(sx - sr * 2.0, sy - sr * 2.0, sr * 4.0, sr * 4.0));
    }
    ctx.setFillColor(new Color(starCol, alpha));
    ctx.fillEllipse(new Rect(sx - sr, sy - sr, sr * 2, sr * 2));
  }

  // Outer compass ring (double bezel for Brass & Atlas)
  ctx.setStrokeColor(new Color(theme.compass, 0.24));
  ctx.setLineWidth(1.1);
  if (is3D) strokeEclRingW(compassR);
  else ctx.strokeEllipse(new Rect(cx - compassR, cy - compassR, compassR * 2, compassR * 2));
  if (theme.doubleRing) {
    const outerR = compassR + 3.5;
    ctx.setStrokeColor(new Color(theme.compass, 0.14));
    ctx.setLineWidth(0.75);
    if (is3D) strokeEclRingW(outerR);
    else ctx.strokeEllipse(new Rect(cx - outerR, cy - outerR, outerR * 2, outerR * 2));
  }

  for (let deg = 0; deg < 360; deg += 30) {
    const rad = deg * DEG2RAD;
    const isCardinal = deg % 90 === 0;
    const tickLen = isCardinal ? canvasSize * 0.017 : canvasSize * 0.008;
    const innerR = compassR - tickLen;
    const p0 = proj3(Math.cos(rad) * innerR, Math.sin(rad) * innerR, 0);
    const p1 = proj3(Math.cos(rad) * compassR, Math.sin(rad) * compassR, 0);
    const p = new Path();
    p.move(new Point(p0.x, p0.y));
    p.addLine(new Point(p1.x, p1.y));
    ctx.addPath(p);
    ctx.setStrokeColor(new Color(theme.compass, isCardinal ? 0.42 : 0.18));
    ctx.setLineWidth(isCardinal ? 1.3 : 0.85);
    ctx.strokePath();
  }

  const zodiacFade = tiltDeg <= 72 ? 1.0 : Math.max(0, 1 - (tiltDeg - 72) / 16);
  if (family === "large" && zodiacFade > 0.05) {
    const zR = compassR + 16;
    ctx.setFont(Font.regularSystemFont(11));
    ctx.setTextColor(new Color(theme.zodiac, 0.62 * zodiacFade));
    ctx.setTextAlignedCenter();
    for (const z of ZODIAC_RING) {
      const rad = z.mid * DEG2RAD;
      const zp = proj3(Math.cos(rad) * zR, Math.sin(rad) * zR, 0);
      ctx.drawTextInRect(z.glyph, new Rect(zp.x - 12, zp.y - 7, 24, 15));
    }
  }

  const visiblePlanets = opts.view === "inner" ? PLANETS.slice(0, 4) : PLANETS;
  const count = visiblePlanets.length;
  const isGeo = opts.frame === "geo";
  const isCircular = opts.orbitMode === "circular";
  const isTrueAU = opts.orbitMode === "true";
  const innerStartR = maxRadius * (opts.view === "inner" ? 0.25 : 0.17);
  const ringStep = (maxRadius - innerStartR) / (count - 1);
  const maxAU = opts.view === "inner"
    ? (isGeo ? 2.65 : 1.68)
    : (opts.showMinors ? (isGeo ? 42.0 : 41.0) : (isGeo ? 31.8 : 30.8));
  const pxPerAU = maxRadius / maxAU;
  const geoScale = (isGeo && !isTrueAU && opts.view === "inner") ? 0.62 : (isGeo && !isTrueAU ? 0.76 : 1.0);

  const radialAnchors = visiblePlanets.map((p, i) => ({
    lnA: Math.log(p.a),
    px: (innerStartR + i * ringStep) * geoScale
  }));
  function auToCompressedPx(rAU) {
    const lnR = Math.log(Math.max(rAU, 1e-6));
    const last = radialAnchors.length - 1;
    if (lnR <= radialAnchors[0].lnA) {
      const slope = (radialAnchors[1].px - radialAnchors[0].px) / (radialAnchors[1].lnA - radialAnchors[0].lnA);
      return Math.max(2, radialAnchors[0].px + (lnR - radialAnchors[0].lnA) * slope);
    }
    if (lnR >= radialAnchors[last].lnA) {
      const slope = (radialAnchors[last].px - radialAnchors[last - 1].px) / (radialAnchors[last].lnA - radialAnchors[last - 1].lnA);
      const damp = visiblePlanets.length > 4 ? 0.45 : 1.0;
      return radialAnchors[last].px + (lnR - radialAnchors[last].lnA) * slope * damp;
    }
    for (let i = 0; i < last; i++) {
      if (lnR <= radialAnchors[i + 1].lnA) {
        const t = (lnR - radialAnchors[i].lnA) / (radialAnchors[i + 1].lnA - radialAnchors[i].lnA);
        return radialAnchors[i].px + t * (radialAnchors[i + 1].px - radialAnchors[i].px);
      }
    }
    return radialAnchors[last].px;
  }
  const radiusToPx = rAU => isTrueAU ? rAU * pxPerAU : auToCompressedPx(rAU);

  function helioVec(body, idxIfPlanet, dt) {
    const st = computePlanetState(body, dt);
    const aPx = radiusToPx(st.a);
    const drawR = isCircular ? aPx : radiusToPx(st.r);
    const u = widgetBodyUnit3D(st.lonRad, body.id);
    return { ...st, aPx, drawR, x3: u.ux * drawR, y3: u.uy * drawR, z3: u.uz * drawR };
  }

  function drawOrbit3DW(ox3, oy3, oz3, aAU, aPx, e, wBarRad, bodyId) {
    const steps = 80;
    const k = Math.sqrt(1 - e * e);
    const p = new Path();
    for (let i = 0; i <= steps; i++) {
      const E = (i / steps) * Math.PI * 2;
      let lon, rPx;
      if (isCircular) { lon = E; rPx = aPx; }
      else {
        const cosE = Math.cos(E), sinE = Math.sin(E);
        lon = wBarRad + Math.atan2(k * sinE, cosE - e);
        rPx = radiusToPx(aAU * (1 - e * cosE));
      }
      const u = widgetBodyUnit3D(lon, bodyId);
      const pt = proj3(ox3 + u.ux * rPx, oy3 + u.uy * rPx, oz3 + u.uz * rPx);
      if (i === 0) p.move(new Point(pt.x, pt.y));
      else p.addLine(new Point(pt.x, pt.y));
    }
    ctx.addPath(p);
    ctx.strokePath();
  }

  const earthIdx = visiblePlanets.findIndex(p => p.id === "earth");
  const earthRef = isGeo ? helioVec(PLANETS[2], earthIdx >= 0 ? earthIdx : 2, opts.date) : null;
  const sunX3 = isGeo ? -earthRef.x3 : 0;
  const sunY3 = isGeo ? -earthRef.y3 : 0;
  const sunZ3 = isGeo ? -earthRef.z3 : 0;
  const sunPt = proj3(sunX3, sunY3, sunZ3);
  const sunX = sunPt.x, sunY = sunPt.y;

  const states = visiblePlanets.map((p, idx) => {
    const v = helioVec(p, idx, opts.date);
    const wx3 = sunX3 + v.x3, wy3 = sunY3 + v.y3, wz3 = sunZ3 + v.z3;
    const pt = proj3(wx3, wy3, wz3);
    return { ...v, idx, wx3, wy3, wz3, px: pt.x, py: pt.y, depth: pt.depth };
  });

  const minorStates = (opts.showMinors && opts.view === "full")
    ? MINOR_BODIES.map(m => {
        const v = helioVec(m, -1, opts.date);
        const wx3 = sunX3 + v.x3, wy3 = sunY3 + v.y3, wz3 = sunZ3 + v.z3;
        const pt = proj3(wx3, wy3, wz3);
        return { ...v, wx3, wy3, wz3, px: pt.x, py: pt.y, depth: pt.depth };
      })
    : [];

  for (const ms of minorStates) {
    ctx.setStrokeColor(new Color(theme.minorOrbit, 0.15));
    ctx.setLineWidth(0.65);
    drawOrbit3DW(sunX3, sunY3, sunZ3, ms.a, ms.aPx, ms.e, ms.wBarRad, ms.planet.id);
  }

  for (const st of states) {
    const pCol = theme.isLight ? st.planet.lightColor : st.planet.color;
    const isEarth = st.planet.id === "earth";
    ctx.setStrokeColor(new Color(theme.orbit, isEarth ? theme.earthOrbitAlpha : theme.orbitAlpha));
    ctx.setLineWidth(isEarth ? 1.1 : 0.9);
    const ox3 = (isGeo && isEarth) ? 0 : sunX3;
    const oy3 = (isGeo && isEarth) ? 0 : sunY3;
    const oz3 = (isGeo && isEarth) ? 0 : sunZ3;
    const orbWBar = (isGeo && isEarth) ? (st.wBarRad + Math.PI) : st.wBarRad;
    drawOrbit3DW(ox3, oy3, oz3, st.a, st.aPx, st.e, orbWBar, st.planet.id);

    if (isGeo) {
      if (!isEarth) {
        const spanDays = st.planet.id === "mercury" ? 180 : (st.planet.id === "venus" || st.planet.id === "mars") ? 460 : 540;
        const segments = 32;
        const baseMs = opts.date.getTime();
        let prevX = st.px, prevY = st.py;
        for (let s = 1; s <= segments; s++) {
          const frac = s / segments;
          const dt = new Date(baseMs - frac * spanDays * 86400000);
          const ev = helioVec(PLANETS[2], earthIdx >= 0 ? earthIdx : 2, dt);
          const pv = helioVec(st.planet, st.idx, dt);
          const pt = proj3(pv.x3 - ev.x3, pv.y3 - ev.y3, pv.z3 - ev.z3);
          const p = new Path();
          p.move(new Point(prevX, prevY));
          p.addLine(new Point(pt.x, pt.y));
          ctx.addPath(p);
          ctx.setStrokeColor(new Color(pCol, (1 - frac) * (theme.isLight ? 0.45 : 0.60)));
          ctx.setLineWidth(1.7 * (1 - frac * 0.55));
          ctx.strokePath();
          prevX = pt.x; prevY = pt.y;
        }
      }
    } else {
      const trailDeg = opts.view === "inner" ? 56 : 44;
      const segments = 16;
      for (let s = 0; s < segments; s++) {
        const t0 = s / segments, t1 = (s + 1) / segments;
        const a0 = (st.lonDeg - t0 * trailDeg) * DEG2RAD;
        const a1 = (st.lonDeg - t1 * trailDeg) * DEG2RAD;
        const r0 = isCircular ? st.aPx : radiusToPx(st.a * ((1 - st.e * st.e) / (1 + st.e * Math.cos(a0 - st.wBarRad))));
        const r1 = isCircular ? st.aPx : radiusToPx(st.a * ((1 - st.e * st.e) / (1 + st.e * Math.cos(a1 - st.wBarRad))));
        const u0 = widgetBodyUnit3D(a0, st.planet.id), u1 = widgetBodyUnit3D(a1, st.planet.id);
        const p0 = proj3(u0.ux * r0, u0.uy * r0, u0.uz * r0);
        const p1 = proj3(u1.ux * r1, u1.uy * r1, u1.uz * r1);
        const p = new Path();
        p.move(new Point(p0.x, p0.y));
        p.addLine(new Point(p1.x, p1.y));
        ctx.addPath(p);
        ctx.setStrokeColor(new Color(pCol, (1 - t0) * (theme.isLight ? 0.45 : 0.62)));
        ctx.setLineWidth(1.9 * (1 - t0 * 0.55));
        ctx.strokePath();
      }
    }
  }

  const sunBaseR = opts.view === "inner" ? maxRadius * (isGeo ? 0.068 : 0.092) : maxRadius * (isGeo ? 0.056 : 0.074);
  const sunLayers = [
    { scale: 2.9, color: new Color(theme.sunGlow, theme.isLight ? 0.14 : 0.11) },
    { scale: 2.0, color: new Color(theme.sunMid, theme.isLight ? 0.24 : 0.20) },
    { scale: 1.4, color: new Color(theme.sunMid, theme.isLight ? 0.45 : 0.36) },
    { scale: 1.0, color: new Color(theme.sunCore, 1.0) }
  ];
  const moon = computeMoonPhase(opts.date);
  const scaleFactor = canvasSize / 420;

  const drawQueue = [
    { kind: "sun", depth: sunPt.depth },
    ...minorStates.map(ms => ({ kind: "minor", ms, depth: ms.depth })),
    ...states.map(st => ({ kind: "planet", st, depth: st.depth }))
  ];
  drawQueue.sort((a, b) => a.depth - b.depth);

  for (const item of drawQueue) {
    if (item.kind === "sun") {
      for (const l of sunLayers) {
        const r = sunBaseR * l.scale;
        ctx.setFillColor(l.color);
        ctx.fillEllipse(new Rect(sunX - r, sunY - r, r * 2, r * 2));
      }
      continue;
    }
    if (item.kind === "minor") {
      const ms = item.ms;
      const mx = ms.px, my = ms.py;
      const mr = 2.2 * scaleFactor;
      const mCol = theme.isLight ? ms.planet.lightColor : ms.planet.color;
      const dp = new Path();
      dp.move(new Point(mx, my - mr));
      dp.addLine(new Point(mx + mr, my));
      dp.addLine(new Point(mx, my + mr));
      dp.addLine(new Point(mx - mr, my));
      dp.closeSubpath();
      ctx.addPath(dp);
      ctx.setFillColor(new Color(mCol, 0.90));
      ctx.fillPath();
      continue;
    }

    const st = item.st;
    const px = st.px, py = st.py;
    const pr = st.planet.radiusPx[opts.view] * scaleFactor;
    const pCol = theme.isLight ? st.planet.lightColor : st.planet.color;

    if (!theme.isLight) {
      ctx.setFillColor(new Color(st.planet.glow, 0.24));
      ctx.fillEllipse(new Rect(px - pr * 2.0, py - pr * 2.0, pr * 4.0, pr * 4.0));
    }

    if (st.planet.hasRings) {
      ctx.setStrokeColor(new Color(pCol, 0.80));
      ctx.setLineWidth(1.9 * scaleFactor);
      ctx.strokeEllipse(new Rect(px - pr * 2.05, py - pr * 0.72, pr * 4.1, pr * 1.44));
    }

    ctx.setFillColor(new Color(pCol, 1.0));
    ctx.fillEllipse(new Rect(px - pr, py - pr, pr * 2, pr * 2));

    if (!theme.isLight) {
      const toSunAngle = Math.atan2(sunY - py, sunX - px);
      const hx = px + Math.cos(toSunAngle) * (pr * 0.28);
      const hy = py + Math.sin(toSunAngle) * (pr * 0.28);
      ctx.setFillColor(new Color("#FFFFFF", 0.42));
      ctx.fillEllipse(new Rect(hx - pr * 0.45, hy - pr * 0.45, pr * 0.9, pr * 0.9));
    }

    if (st.planet.id === "earth" && !isTrueAU && (opts.view === "inner" || family !== "small")) {
      const moonOrbitR = pr + (opts.view === "inner" ? 10 : 5.5) * scaleFactor;
      ctx.setStrokeColor(new Color(theme.orbit, 0.30));
      ctx.setLineWidth(0.75 * scaleFactor);
      const mp = new Path();
      for (let k = 0; k <= 32; k++) {
        const a = (k / 32) * Math.PI * 2;
        const pt = proj3(st.wx3 + Math.cos(a) * moonOrbitR, st.wy3 + Math.sin(a) * moonOrbitR, st.wz3);
        if (k === 0) mp.move(new Point(pt.x, pt.y));
        else mp.addLine(new Point(pt.x, pt.y));
      }
      ctx.addPath(mp);
      ctx.strokePath();

      const moonWorldRad = st.lonRad + Math.PI + moon.angleRad;
      const mPt = proj3(st.wx3 + Math.cos(moonWorldRad) * moonOrbitR, st.wy3 + Math.sin(moonWorldRad) * moonOrbitR, st.wz3);
      const mr = (opts.view === "inner" ? 2.4 : 1.7) * scaleFactor;
      ctx.setFillColor(new Color(theme.textPrimary, 0.92));
      ctx.fillEllipse(new Rect(mPt.x - mr, mPt.y - mr, mr * 2, mr * 2));
    }

    if (opts.showLabels && (opts.useSymbols || family !== "small" || opts.view === "inner")) {
      const labelText = opts.useSymbols
        ? st.planet.symbol
        : (family === "large" ? st.planet.name : st.planet.abbr);
      const fontSize = Math.round((opts.useSymbols ? 13.5 : (family === "large" ? 12.5 : 10.5)) * scaleFactor);
      ctx.setFont(opts.useSymbols ? Font.regularSystemFont(fontSize) : new Font(theme.widgetBodyFont, fontSize));
      ctx.setTextColor(new Color(theme.textPrimary, 0.88));
      const pad = (st.planet.hasRings ? 10 : 5) * scaleFactor;
      const boxW = (opts.useSymbols ? 20 : (family === "large" ? 68 : 28)) * scaleFactor;
      const boxH = fontSize * 1.4;
      const ly = Math.max(4, Math.min(canvasSize - boxH - 4, py - boxH * 0.5));
      const nearRight = px + pr + pad + boxW > canvasSize - 4;
      if (nearRight) {
        ctx.setTextAlignedRight();
        const lx = Math.max(4, px - pr - pad - boxW);
        ctx.drawTextInRect(labelText, new Rect(lx, ly, boxW, boxH));
      } else {
        ctx.setTextAlignedLeft();
        const lx = px + pr + pad;
        ctx.drawTextInRect(labelText, new Rect(lx, ly, boxW, boxH));
      }
    }
  }

  return { image: ctx.getImage(), states, moon };
}

function makeDotImage(hexColor, size) {
  const c = new DrawContext();
  c.size = new Size(size, size);
  c.opaque = false;
  c.respectScreenScale = true;
  c.setFillColor(new Color(hexColor, 1.0));
  c.fillEllipse(new Rect(0, 0, size, size));
  return c.getImage();
}
function makeMoonPhaseImage(phase, size, theme) {
  const c = new DrawContext();
  c.size = new Size(size, size);
  c.opaque = false;
  c.respectScreenScale = true;
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.42;
  const col = new Color(theme.textMuted, 0.95);

  // Outer lunar outline
  c.setStrokeColor(col);
  c.setLineWidth(1.2);
  c.strokeEllipse(new Rect(cx - r, cy - r, r * 2, r * 2));

  // Lit lunar limb (sampled polygon matching exact phase terminator)
  if (phase > 0.02 && phase < 0.98) {
    const p = new Path();
    const steps = 28;
    const cosP = Math.cos(phase * 2 * Math.PI);
    const waxing = phase < 0.5;
    for (let i = 0; i <= steps; i++) {
      const a = -Math.PI / 2 + (i / steps) * Math.PI;
      const x = cx + (waxing ? 1 : -1) * Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) p.move(new Point(x, y));
      else p.addLine(new Point(x, y));
    }
    for (let i = steps; i >= 0; i--) {
      const a = -Math.PI / 2 + (i / steps) * Math.PI;
      const x = cx + (waxing ? 1 : -1) * cosP * Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      p.addLine(new Point(x, y));
    }
    p.closeSubpath();
    c.addPath(p);
    c.setFillColor(col);
    c.fillPath();
  }
  return c.getImage();
}


// ============================================================================
// 5. NATIVE LISTWIDGET LAYOUT (Aspect-Fit 1:1 Orrery + Themed Typography)
// ============================================================================

function buildWidget(opts) {
  const family = config.widgetFamily || "medium";
  const theme = THEMES[opts.theme] || THEMES.brass;
  const w = new ListWidget();

  const grad = new LinearGradient();
  grad.locations = [0, 0.55, 1];
  grad.colors = theme.bgStops.map(hex => new Color(hex));
  grad.startPoint = new Point(0, 0);
  grad.endPoint = new Point(1, 1);
  w.backgroundGradient = grad;

  w.refreshAfterDate = new Date(Date.now() + 30 * 60 * 1000);

  const baseUrl = URLScheme.forRunningScript();
  w.url = `${baseUrl}?mode=interactive&view=${encodeURIComponent(opts.view)}&style=${encodeURIComponent(opts.style)}&appearance=${encodeURIComponent(opts.appearance)}&orbit=${encodeURIComponent(opts.orbitMode || "elliptic")}&frame=${encodeURIComponent(opts.frame || "helio")}&minors=${opts.showMinors ? "1" : "0"}&stars=${opts.showStars ? "1" : "0"}&tilt=${opts.tiltDeg || 0}&yaw=${opts.yawDeg || 0}&date=${encodeURIComponent(formatISODate(opts.date))}&symbols=${opts.useSymbols ? "1" : "0"}&labels=${opts.showLabels ? "1" : "0"}`;

  const canvasPx = family === "small" ? 360 : family === "medium" ? 420 : 560;
  const { image, states, moon } = drawSquareOrrery(canvasPx, opts, family);

  const dateStr = formatDateShort(opts.date);
  const modeStr = opts.frame === "geo"
    ? (opts.view === "inner" ? "INNER GEOCENTRIC" : "GEOCENTRIC ORRERY")
    : (opts.view === "inner" ? "INNER SYSTEM" : "SOLAR ORRERY");

  if (family === "small") {
    w.setPadding(8, 10, 6, 10);

    const top = w.addStack();
    top.layoutHorizontally();
    top.centerAlignContent();

    const lbl = top.addText(opts.view === "inner" ? "INNER" : "ORRERY");
    lbl.font = new Font(theme.widgetBodyFont, 9);
    lbl.textColor = new Color(theme.textMuted, 0.95);

    top.addSpacer();

    const dt = top.addText(dateStr.replace(/, \d{4}$/, ""));
    dt.font = Font.regularMonospacedSystemFont(9);
    dt.textColor = new Color(theme.textPrimary, 0.88);

    w.addSpacer(2);

    const imgWrap = w.addStack();
    imgWrap.layoutHorizontally();
    imgWrap.addSpacer();
    const imgEl = imgWrap.addImage(image);
    imgEl.applyFittingContentMode();
    imgEl.centerAlignImage();
    imgWrap.addSpacer();

  } else if (family === "medium") {
    w.setPadding(10, 10, 10, 14);

    const row = w.addStack();
    row.layoutHorizontally();
    row.centerAlignContent();

    const left = row.addStack();
    left.layoutVertically();
    left.centerAlignContent();
    const imgEl = left.addImage(image);
    imgEl.applyFittingContentMode();
    imgEl.imageSize = new Size(140, 140);
    imgEl.centerAlignImage();

    row.addSpacer(12);

    const right = row.addStack();
    right.layoutVertically();

    const kicker = right.addText(modeStr);
    kicker.font = new Font(theme.widgetBodyFont, 9);
    kicker.textColor = new Color(theme.accent, 0.95);

    const title = right.addText(dateStr);
    title.font = new Font(theme.widgetTitleFont, 15.5);
    title.textColor = new Color(theme.textPrimary, 1.0);

    const moonRow = right.addStack();
    moonRow.layoutHorizontally();
    moonRow.centerAlignContent();
    const moonIcon = moonRow.addImage(makeMoonPhaseImage(moon.phase, 22, theme));
    moonIcon.imageSize = new Size(10, 10);
    moonRow.addSpacer(5);
    const moonLbl = moonRow.addText(`${moon.name} · ${moon.illumination}%`);
    moonLbl.font = new Font(theme.widgetBodyFont, 10);
    moonLbl.textColor = new Color(theme.textMuted, 0.95);
    moonLbl.lineLimit = 1;

    right.addSpacer(6);

    const featuredIds = opts.view === "inner"
      ? ["mercury", "venus", "earth", "mars"]
      : ["earth", "mars", "jupiter", "saturn"];
    const featured = featuredIds
      .map(id => states.find(s => s.planet.id === id))
      .filter(Boolean);

    for (const st of featured) {
      const pRow = right.addStack();
      pRow.layoutHorizontally();
      pRow.centerAlignContent();

      const pCol = theme.isLight ? st.planet.lightColor : st.planet.color;
      const dot = pRow.addImage(makeDotImage(pCol, 12));
      dot.imageSize = new Size(6, 6);

      pRow.addSpacer(6);

      const pName = pRow.addText(st.planet.name);
      pName.font = new Font(theme.widgetBodyFont, 10.5);
      pName.textColor = new Color(theme.textPrimary, 0.94);

      pRow.addSpacer();

      const pVal = pRow.addText(`${st.r.toFixed(2)} AU · ${Math.round(st.lonDeg)}°`);
      pVal.font = Font.regularMonospacedSystemFont(9.5);
      pVal.textColor = new Color(theme.textMuted, 0.92);

      right.addSpacer(3);
    }



  } else {
    w.setPadding(14, 16, 14, 16);

    const top = w.addStack();
    top.layoutHorizontally();
    top.bottomAlignContent();

    const topLeft = top.addStack();
    topLeft.layoutVertically();
    const kicker = topLeft.addText(modeStr);
    kicker.font = new Font(theme.widgetBodyFont, 9.5);
    kicker.textColor = new Color(theme.accent, 0.95);
    const title = topLeft.addText(dateStr);
    title.font = new Font(theme.widgetTitleFont, 18);
    title.textColor = new Color(theme.textPrimary, 1.0);

    top.addSpacer();

    const topRight = top.addStack();
    topRight.layoutHorizontally();
    topRight.centerAlignContent();
    topRight.setPadding(0, 0, 2, 0);
    const moonIcon = topRight.addImage(makeMoonPhaseImage(moon.phase, 24, theme));
    moonIcon.imageSize = new Size(11, 11);
    topRight.addSpacer(5);
    const moonLbl = topRight.addText(`${moon.name} · ${moon.illumination}%`);
    moonLbl.font = new Font(theme.widgetBodyFont, 10.5);
    moonLbl.textColor = new Color(theme.textMuted, 0.95);

    w.addSpacer(4);

    const imgWrap = w.addStack();
    imgWrap.layoutHorizontally();
    imgWrap.addSpacer();
    const imgEl = imgWrap.addImage(image);
    imgEl.applyFittingContentMode();
    imgEl.centerAlignImage();
    imgWrap.addSpacer();

    w.addSpacer(6);

    const bar = w.addStack();
    bar.layoutHorizontally();
    bar.backgroundColor = new Color(theme.panelBg, theme.isLight ? 0.72 : 0.86);
    bar.cornerRadius = opts.style === "flight" ? 4 : 12;
    bar.setPadding(8, 10, 8, 10);

    const barIds = opts.view === "inner"
      ? ["mercury", "venus", "earth", "mars"]
      : ["earth", "mars", "jupiter", "saturn"];

    barIds.forEach((id, i) => {
      const st = states.find(s => s.planet.id === id);
      if (!st) return;
      if (i > 0) bar.addSpacer();

      const col = bar.addStack();
      col.layoutVertically();

      const nameRow = col.addStack();
      nameRow.layoutHorizontally();
      nameRow.centerAlignContent();
      const pCol = theme.isLight ? st.planet.lightColor : st.planet.color;
      const dot = nameRow.addImage(makeDotImage(pCol, 12));
      dot.imageSize = new Size(6, 6);
      nameRow.addSpacer(4);
      const pName = nameRow.addText(st.planet.name);
      pName.font = new Font(theme.widgetBodyFont, 10.5);
      pName.textColor = new Color(theme.textPrimary, 0.96);

      col.addSpacer(2);

      const pVal = col.addText(`${st.r.toFixed(2)} AU · ${Math.round(st.lonDeg)}°`);
      pVal.font = Font.regularMonospacedSystemFont(9.5);
      pVal.textColor = new Color(theme.textMuted, 0.92);
    });
  }

  return w;
}

// ============================================================================
// 6. INTERACTIVE FULL-SCREEN WEBVIEW ORRERY (4 Themes + Tappable Stars)
// ============================================================================

function buildInteractiveHTML(opts) {
  const initialDateISO = formatISODate(opts.date);
  const initialTimeMs = opts.customDate ? new Date(`${initialDateISO}T12:00:00`).getTime() : opts.date.getTime();
  const initialView = opts.view;
  const initialStyle = opts.style || "brass";
  const initialAppearance = opts.appearance || "dark";
  const initialTheme = opts.theme || "brass";
  const initialOrbitMode = opts.orbitMode || "elliptic";
  const initialFrame = opts.frame || "helio";
  const initialLabelMode = !opts.showLabels ? "off" : (opts.useSymbols ? "symbols" : "names");
  const themesJSON = JSON.stringify(THEMES);
  const planetsJSON = JSON.stringify(PLANETS);
  const minorsJSON = JSON.stringify(MINOR_BODIES);
  const starsJSON = JSON.stringify(ECLIPTIC_STARS);
  const zodiacJSON = JSON.stringify(ZODIAC_RING);
  const patternsJSON = JSON.stringify(ZODIAC_PATTERNS);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<title>Solar System Orrery</title>
<style>
  :root {
    --bg: #070709;
    --glass: rgba(15, 13, 11, 0.80);
    --glass-strong: rgba(18, 15, 12, 0.92);
    --hairline: rgba(201, 169, 110, 0.26);
    --hairline-active: rgba(216, 184, 120, 0.72);
    --text: #efe6d5;
    --muted: rgba(196, 176, 142, 0.78);
    --accent: #d8b878;
    --accent-soft: rgba(216, 184, 120, 0.20);
    --live-dot: #e5c481;
    --title-font: "Didot", "Baskerville", Georgia, serif;
    --ui-font: "Avenir Next", -apple-system, sans-serif;
    --mono-font: "SF Mono", "Menlo", monospace;
    --sym-font: "Apple Symbols", "STIXGeneral", "Times New Roman", serif;
    --title-weight: 600;
    --radius-dock: 16px;
    --radius-card: 14px;
    --radius-pill: 999px;
    --blur: 18px;
    --btn-bg: rgba(201, 169, 110, 0.08);
    --track-bg: rgba(201, 169, 110, 0.22);
    --thumb-bg: #efe6d5;
    color-scheme: dark;
  }
  * {
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
    user-select: none;
    -webkit-user-select: none;
  }
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    background: var(--bg);
    color: var(--text);
    font-family: var(--ui-font);
    overflow: hidden;
    -webkit-font-smoothing: antialiased;
  }
  canvas {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
    touch-action: none;
  }

  /* ---- Top Floating Header ---- */
  .hud-top {
    position: fixed;
    top: max(14px, env(safe-area-inset-top));
    left: 16px;
    right: 16px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    pointer-events: none;
    z-index: 20;
  }
  .title-block {
    min-width: 0;
    flex: 1;
    pointer-events: none;
    padding-top: 2px;
  }
  .kicker-row {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .live-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--live-dot);
    flex-shrink: 0;
  }
  .kicker {
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.18em;
    color: var(--muted);
    text-transform: uppercase;
    white-space: nowrap;
  }
  .date-display {
    font-family: var(--title-font);
    font-size: 24px;
    font-weight: var(--title-weight);
    letter-spacing: -0.01em;
    font-variant-numeric: tabular-nums;
    margin-top: 2px;
    white-space: nowrap;
  }
  .moon-pct { display: inline-block; min-width: 3.6ch; text-align: end; font-variant-numeric: tabular-nums; }
  .moon-sep { opacity: 0.65; }
  .moon-line {
    display: inline-flex;
    font-variant-numeric: tabular-nums;
    width: fit-content;
    max-width: 100%;
    align-items: center;
    gap: 5px;
    font-size: 11.5px;
    font-weight: 500;
    color: var(--muted);
    margin-top: 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-variant-numeric: tabular-nums;
  }
  .moon-glyph {
    width: 11px;
    height: 11px;
    flex-shrink: 0;
    opacity: 0.85;
  }

  /* ---- Compact 3-Item Single-Row Bar ---- */
  .top-actions {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-wrap: nowrap;
    flex-shrink: 0;
    pointer-events: auto;
    padding: 4px;
    border-radius: var(--radius-pill);
    background: var(--glass);
    backdrop-filter: blur(var(--blur));
    -webkit-backdrop-filter: blur(var(--blur));
    border: 1px solid var(--hairline);
  }
  .icon-btn {
    appearance: none;
    border: 1px solid transparent;
    background: transparent;
    color: var(--muted);
    width: 34px;
    height: 34px;
    border-radius: var(--radius-pill);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    cursor: pointer;
    transition: background 0.16s, color 0.16s, border-color 0.16s, transform 0.12s;
  }
  .icon-btn svg {
    width: 16px;
    height: 16px;
    stroke: currentColor;
    fill: none;
    stroke-width: 1.7;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .icon-btn:active { transform: scale(0.92); }
  .icon-btn.active {
    background: var(--accent-soft);
    border-color: var(--hairline-active);
    color: var(--text);
  }
  .pill-toggle {
    appearance: none;
    border: 1px solid transparent;
    background: var(--btn-bg);
    color: var(--text);
    height: 34px;
    padding: 0 12px;
    border-radius: var(--radius-pill);
    font-family: var(--ui-font);
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    cursor: pointer;
    white-space: nowrap;
    transition: background 0.16s, border-color 0.16s, transform 0.12s;
  }
  .pill-toggle:active { transform: scale(0.94); }
  .pill-toggle.inner-on {
    background: var(--accent-soft);
    border-color: var(--hairline-active);
  }

  /* ---- Options Popover ---- */
  .popover {
    position: fixed;
    top: calc(max(14px, env(safe-area-inset-top)) + 50px);
    right: 16px;
    width: 256px;
    padding: 13px 14px;
    border-radius: var(--radius-card);
    background: var(--glass-strong);
    backdrop-filter: blur(var(--blur));
    -webkit-backdrop-filter: blur(var(--blur));
    border: 1px solid var(--hairline);
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.36);
    max-height: calc(100vh - 148px);
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    display: none;
    flex-direction: column;
    gap: 11px;
    z-index: 30;
  }
  .popover.open { display: flex; }
  .pop-section-label {
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 5px;
  }
  .seg-2, .seg-3, .seg-4 {
    display: grid;
    gap: 3px;
    padding: 3px;
    border-radius: var(--radius-card);
    background: var(--btn-bg);
    border: 1px solid var(--hairline);
  }
  .seg-2 { grid-template-columns: repeat(2, 1fr); }
  .seg-3 { grid-template-columns: repeat(3, 1fr); }
  .seg-4 { grid-template-columns: repeat(4, 1fr); }
  .seg-2 button, .seg-3 button, .seg-4 button {
    appearance: none;
    border: 1px solid transparent;
    background: transparent;
    color: var(--muted);
    padding: 6px 3px;
    border-radius: calc(var(--radius-card) - 4px);
    font-family: var(--ui-font);
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
  }
  .seg-2 button.active, .seg-3 button.active, .seg-4 button.active {
    background: var(--accent-soft);
    border-color: var(--hairline-active);
    color: var(--text);
  }
  .pop-hint {
    font-size: 10.5px;
    color: var(--muted);
    line-height: 1.3;
    margin-top: 5px;
    display: none;
  }
  .pop-hint.show { display: block; }
  .pop-divider {
    height: 1px;
    background: var(--hairline);
    margin: 1px 0;
  }
  .toggle-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12.5px;
    font-weight: 500;
    color: var(--text);
    cursor: pointer;
  }
  .toggle-row.sub {
    padding-left: 10px;
    font-size: 11.5px;
    color: var(--muted);
  }
  .switch {
    width: 34px;
    height: 20px;
    border-radius: 999px;
    background: var(--track-bg);
    position: relative;
    transition: background 0.18s ease;
    flex-shrink: 0;
  }
  .switch::after {
    content: "";
    position: absolute;
    top: 2px;
    left: 2px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--text);
    transition: transform 0.18s ease;
  }
  .switch.on { background: var(--accent); }
  .switch.on::after { transform: translateX(14px); background: var(--bg); }

  /* ---- Floating Inspector (Planets, Minor Bodies & Bright Stars) ---- */
  .inspector {
    position: fixed;
    left: 16px;
    right: 16px;
    bottom: calc(144px + env(safe-area-inset-bottom));
    display: none;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 12px 14px;
    border-radius: var(--radius-card);
    background: var(--glass-strong);
    backdrop-filter: blur(var(--blur));
    -webkit-backdrop-filter: blur(var(--blur));
    border: 1px solid var(--hairline);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.30);
    z-index: 15;
  }
  .inspector.visible { display: flex; }
  .insp-left {
    display: flex;
    align-items: center;
    gap: 11px;
    min-width: 0;
  }
  .insp-badge {
    width: 34px;
    height: 34px;
    border-radius: var(--radius-pill);
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--sym-font);
    font-size: 18px;
    background: var(--btn-bg);
    border: 1px solid var(--hairline);
  }
  .insp-title-row {
    display: flex;
    align-items: baseline;
    gap: 7px;
  }
  .insp-title {
    font-family: var(--title-font);
    font-size: 17px;
    font-weight: var(--title-weight);
  }
  .insp-kind {
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .follow-btn {
    border: 1px solid var(--hairline);
    background: var(--btn-bg);
    color: var(--muted);
    font-family: inherit;
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 2px 7px;
    border-radius: var(--radius-pill);
    cursor: pointer;
    white-space: nowrap;
    margin-left: 2px;
  }
  .follow-btn.active {
    background: var(--accent-soft);
    border-color: var(--hairline-active);
    color: var(--accent);
  }
  .follow-btn.hidden { display: none; }
  .toggle-row.true-only { display: none; margin-top: 6px; padding-top: 6px; border-top: 1px solid var(--hairline); }
  .toggle-row.true-only.show { display: flex; }
  .insp-fact {
    font-size: 11.2px;
    color: var(--muted);
    margin-top: 2px;
    line-height: 1.3;
  }
  .insp-right {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }
  .insp-metrics {
    display: flex;
    gap: 11px;
    text-align: right;
    font-family: var(--mono-font);
    font-variant-numeric: tabular-nums;
  }
  .metric-val { font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }
  .metric-val.glyph-val { font-family: var(--sym-font); font-size: 13.5px; }
  .metric-lbl {
    font-family: var(--ui-font);
    font-size: 8.5px;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 0.10em;
    margin-top: 1px;
  }
  .close-btn {
    appearance: none;
    border: 1px solid var(--hairline);
    background: var(--btn-bg);
    color: var(--muted);
    width: 24px;
    height: 24px;
    border-radius: var(--radius-pill);
    font-size: 14px;
    line-height: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 0;
  }

  /* ---- Bottom Floating Control Dock ---- */
  .hud-bottom {
    position: fixed;
    left: 16px;
    right: 16px;
    bottom: max(14px, env(safe-area-inset-bottom));
    padding: 12px 14px;
    border-radius: var(--radius-dock);
    background: var(--glass);
    backdrop-filter: blur(var(--blur));
    -webkit-backdrop-filter: blur(var(--blur));
    border: 1px solid var(--hairline);
    box-shadow: 0 12px 34px rgba(0, 0, 0, 0.30);
    display: flex;
    flex-direction: column;
    gap: 11px;
    z-index: 15;
  }
  .controls-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .play-btn {
    appearance: none;
    width: 38px;
    height: 38px;
    border-radius: var(--radius-pill);
    border: 1px solid var(--hairline-active);
    background: var(--accent-soft);
    color: var(--text);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    cursor: pointer;
    padding: 0;
    transition: transform 0.12s ease, background 0.18s ease;
  }
  .play-btn:active { transform: scale(0.93); }
  .play-btn svg { width: 15px; height: 15px; fill: currentColor; }
  .speed-wrap {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
  }
  .speed-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .speed-badge {
    font-family: var(--mono-font);
    font-variant-numeric: tabular-nums;
    color: var(--text);
    font-weight: 600;
    letter-spacing: 0;
    text-transform: none;
  }

  .cam-slider-row {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    color: var(--muted);
    margin-top: 6px;
  }
  .cam-slider-row .cam-lbl { width: 30px; flex-shrink: 0; font-weight: 500; }
  .cam-slider-row input[type="range"] { flex: 1; }
  .cam-slider-row .cam-val { width: 32px; text-align: right; font-family: var(--mono-font); font-size: 10.5px; color: var(--text); flex-shrink: 0; }
  input[type="range"] {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 3px;
    border-radius: 999px;
    background: var(--track-bg);
    outline: none;
    margin: 0;
  }
  input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--thumb-bg);
    border: 2px solid var(--accent);
    cursor: pointer;
  }

  .row-between {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }
  .chip-group {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .dock-btn {
    appearance: none;
    border: 1px solid var(--hairline);
    background: var(--btn-bg);
    color: var(--text);
    height: 30px;
    padding: 0 12px;
    border-radius: var(--radius-pill);
    font-family: var(--ui-font);
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .dock-btn:active { transform: scale(0.95); background: var(--accent-soft); }
  .zoom-seg {
    display: inline-flex;
    border: 1px solid var(--hairline);
    border-radius: var(--radius-pill);
    overflow: hidden;
    background: var(--btn-bg);
  }
  .zoom-seg button {
    appearance: none;
    border: none;
    background: transparent;
    color: var(--text);
    width: 32px;
    height: 28px;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
  }
  .zoom-seg button:first-child { border-right: 1px solid var(--hairline); }
  .zoom-seg button:active { background: var(--accent-soft); }

  .date-stepper {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .step-btn {
    appearance: none;
    border: 1px solid var(--hairline);
    background: var(--btn-bg);
    color: var(--text);
    width: 28px;
    height: 30px;
    border-radius: var(--radius-pill);
    font-family: var(--ui-font);
    font-size: 16px;
    line-height: 1;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    user-select: none;
    -webkit-user-select: none;
  }
  .step-btn:active { transform: scale(0.94); background: var(--accent-soft); }
  input[type="date"] {
    background: var(--btn-bg);
    border: 1px solid var(--hairline);
    color: var(--text);
    border-radius: var(--radius-pill);
    height: 30px;
    padding: 0 8px;
    font-size: 11.5px;
    font-weight: 500;
    font-family: var(--mono-font);
    font-variant-numeric: tabular-nums;
  }
</style>
</head>
<body>
<canvas id="orrery"></canvas>

<div class="hud-top">
  <div class="title-block">
    <div class="kicker-row">
      <span class="live-dot"></span>
      <span class="kicker" id="modeLabel">SOLAR ORRERY · ELLIPTIC</span>
    </div>
    <div class="date-display" id="dateText">—</div>
    <div class="moon-line" id="btnMoonHeader" style="cursor:pointer;pointer-events:auto;" title="Inspect Moon">
      <svg class="moon-glyph" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path id="moonLitPath" d="" fill="currentColor"/></svg>
      <span class="moon-pct" id="moonPct">—</span><span class="moon-sep">·</span><span id="moonPhase">—</span>
    </div>
  </div>
  <div class="top-actions">
    <button class="pill-toggle" id="btnView" title="Switch Full / Inner System">Full</button>
    <button class="icon-btn" id="btnMenu" title="Theme & Display Options" aria-label="Display Options">
      <svg viewBox="0 0 24 24"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/></svg>
    </button>
    <button class="icon-btn" id="btnReset" title="Recenter View" aria-label="Reset View">
      <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>
    </button>
  </div>
</div>

<div class="popover" id="popover">
  <div>
    <div class="pop-section-label">Observatory Style</div>
    <div class="seg-4">
      <button id="themeBrass">Brass</button>
      <button id="themeFlight">Flight</button>
      <button id="themeAtlas">Atlas</button>
      <button id="themeVoid">Void</button>
    </div>
  </div>
  <div>
    <div class="pop-section-label">Appearance</div>
    <div class="seg-3">
      <button id="appDark">Dark</button>
      <button id="appLight">Light</button>
      <button id="appAuto">Auto</button>
    </div>
  </div>
  <div>
    <div class="pop-section-label">Orbit Scale &amp; Shape</div>
    <div class="seg-3">
      <button id="modeElliptic" class="active">Elliptic</button>
      <button id="modeCircular">Circular</button>
      <button id="modeTrue">True AU</button>
    </div>
    <div class="pop-hint" id="trueScaleHint">True linear AU proportions — zoom up to 10,000× to reveal moons.</div>
    <div class="toggle-row true-only" id="rowTrueSizes">
      <span>True Body Sizes</span>
      <span class="switch" id="swTrueSizes"></span>
    </div>
  </div>
  <div>
    <div class="pop-section-label">Reference Frame</div>
    <div class="seg-2">
      <button id="frameHelio" class="active">Heliocentric</button>
      <button id="frameGeo">Geocentric</button>
    </div>
  </div>
  <div>
    <div class="pop-section-label">3D Camera</div>
    <div class="seg-3">
      <button id="camTop" class="active">Top</button>
      <button id="camIso">45°</button>
      <button id="camSide">Side</button>
    </div>
    <div class="cam-slider-row">
      <span class="cam-lbl">Tilt</span>
      <input type="range" id="tiltSlider" min="0" max="90" step="1" value="0">
      <span class="cam-val" id="tiltVal">0°</span>
    </div>
    <div class="cam-slider-row">
      <span class="cam-lbl">Spin</span>
      <input type="range" id="yawSlider" min="0" max="360" step="1" value="0">
      <span class="cam-val" id="yawVal">0°</span>
    </div>
  </div>
  <div class="pop-divider"></div>
  <div class="toggle-row" id="rowMinors">
    <span>Minor Bodies</span>
    <span class="switch on" id="swMinors"></span>
  </div>
  <div class="toggle-row sub" id="rowMinorLabels">
    <span>Minor Body Labels</span>
    <span class="switch" id="swMinorLabels"></span>
  </div>
  <div class="pop-divider"></div>
  <div>
    <div class="pop-section-label">Labels</div>
    <div class="seg-3">
      <button id="lblNames">Names</button>
      <button id="lblSymbols">Symbols</button>
      <button id="lblOff">Off</button>
    </div>
  </div>
  <div>
    <div class="pop-section-label">Planet Shading</div>
    <div class="seg-3">
      <button id="shAuto" class="active">Auto</button>
      <button id="shShaded">Shaded</button>
      <button id="shFlat">Flat</button>
    </div>
  </div>
  <div class="toggle-row" id="rowOrbits">
    <span>Orbit Lines</span>
    <span class="switch on" id="swOrbits"></span>
  </div>
  <div class="toggle-row" id="rowTrails">
    <span>Orbital Trails</span>
    <span class="switch on" id="swTrails"></span>
  </div>
  <div class="toggle-row" id="rowZodiac">
    <span>IAU Zodiac Glyphs</span>
    <span class="switch on" id="swZodiac"></span>
  </div>
  <div class="toggle-row sub" id="rowConstellations">
    <span>Constellation Lines (12)</span>
    <span class="switch" id="swConstellations"></span>
  </div>
  <div class="toggle-row" id="rowStars">
    <span>Background Stars</span>
    <span class="switch on" id="swStars"></span>
  </div>
  <div class="toggle-row sub" id="rowStarLabels">
    <span>Star Labels</span>
    <span class="switch" id="swStarLabels"></span>
  </div>
</div>

<div class="inspector" id="inspector">
  <div class="insp-left">
    <div class="insp-badge" id="inspBadge">⊕&#xFE0E;</div>
    <div style="min-width:0;">
      <div class="insp-title-row">
        <span class="insp-title" id="inspName">Earth</span>
        <span class="insp-kind" id="inspKind">Planet</span>
        <button class="follow-btn" id="btnFollow" title="Track &amp; Follow">Follow</button>
      </div>
      <div class="insp-fact" id="inspFact">—</div>
    </div>
  </div>
  <div class="insp-right">
    <div class="insp-metrics">
      <div>
        <div class="metric-val" id="inspM1Val">—</div>
        <div class="metric-lbl" id="inspM1Lbl">Sun Dist</div>
      </div>
      <div>
        <div class="metric-val" id="inspM2Val">—</div>
        <div class="metric-lbl" id="inspM2Lbl">Ecl. Lon</div>
      </div>
      <div>
        <div class="metric-val glyph-val" id="inspM3Val">—</div>
        <div class="metric-lbl" id="inspM3Lbl">IAU Sky</div>
      </div>
    </div>
    <button class="close-btn" id="btnCloseInsp" aria-label="Close">×</button>
  </div>
</div>

<div class="hud-bottom">
  <div class="controls-row">
    <button class="play-btn" id="btnPlay" title="Play / Pause" aria-label="Play or Pause">
      <svg id="playIcon" viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>
    </button>
    <div class="speed-wrap">
      <div class="speed-header">
        <span>Orbital Speed</span>
        <span class="speed-badge" id="speedLabel">+15 d/s</span>
      </div>
      <input type="range" id="speedSlider" min="-180" max="180" step="1" value="15">
    </div>
  </div>
  <div class="row-between">
    <div class="chip-group">
      <button class="dock-btn" id="btnToday">Today</button>
      <div class="zoom-seg">
        <button id="btnZoomOut" aria-label="Zoom Out">−</button>
        <button id="btnZoomIn" aria-label="Zoom In">+</button>
      </div>
    </div>
    <div class="date-stepper">
      <button class="step-btn" id="btnPrevDay" title="Previous Day" aria-label="Previous Day">‹</button>
      <input type="date" id="datePicker" value="${initialDateISO}">
      <button class="step-btn" id="btnNextDay" title="Next Day" aria-label="Next Day">›</button>
    </div>
  </div>
</div>

<script>
const THEMES = ${themesJSON};
const PLANETS = ${planetsJSON};
const MINOR_BODIES = ${minorsJSON};
const ECLIPTIC_STARS = ${starsJSON};
const ZODIAC_RING = ${zodiacJSON};
const ZODIAC_PATTERNS = ${patternsJSON};
const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const PHYS_RADIUS_AU = {
  sun: 0.00465047, mercury: 0.00001631, venus: 0.00004045, earth: 0.00004259,
  mars: 0.00002266, jupiter: 0.00046733, saturn: 0.00038926, uranus: 0.00016953,
  neptune: 0.00016459, vesta: 0.00000176, juno: 0.00000082, ceres: 0.00000314,
  pallas: 0.00000171, pluto: 0.00000794, moon: 0.00001161
};
const PLANET_MOONS = [
  { id: "phobos", parent: "mars", name: "Phobos", color: "#C8B8A8", lightColor: "#6B5E52", aAU: 0.00006268, e: 0.0151, wDeg: 150.0, incDeg: 25.2, nodeDeg: 82.9, periodDays: 0.31891, L0: 92.0, physRadiusAU: 0.000000075, fact: "Inner Martian moon; orbits Mars in 7.7 hours—faster than Mars rotates." },
  { id: "deimos", parent: "mars", name: "Deimos", color: "#B8AA9C", lightColor: "#6E6358", aAU: 0.00015684, e: 0.0003, wDeg: 260.0, incDeg: 25.2, nodeDeg: 82.9, periodDays: 1.26244, L0: 245.0, physRadiusAU: 0.000000041, fact: "Outer Martian moon; tiny world on a 30.3-hour orbit." },
  { id: "io", parent: "jupiter", name: "Io", color: "#F2D16B", lightColor: "#A68224", aAU: 0.002819, e: 0.0041, wDeg: 84.1, incDeg: 2.2, nodeDeg: 337.9, periodDays: 1.769138, L0: 106.1, physRadiusAU: 0.00001218, fact: "Most volcanically active body in the Solar System; 1:2:4 Laplace resonance." },
  { id: "europa", parent: "jupiter", name: "Europa", color: "#DCE6F0", lightColor: "#5E6E7D", aAU: 0.004486, e: 0.0094, wDeg: 88.9, incDeg: 2.2, nodeDeg: 337.9, periodDays: 3.551181, L0: 175.7, physRadiusAU: 0.00001043, fact: "Icy Galilean moon harboring a global subsurface saltwater ocean." },
  { id: "ganymede", parent: "jupiter", name: "Ganymede", color: "#C8BFA8", lightColor: "#6B6454", aAU: 0.007155, e: 0.0013, wDeg: 192.4, incDeg: 2.2, nodeDeg: 337.9, periodDays: 7.154553, L0: 120.5, physRadiusAU: 0.00001761, fact: "Largest moon in the Solar System—bigger than Mercury—with its own magnetosphere." },
  { id: "callisto", parent: "jupiter", name: "Callisto", color: "#9C968E", lightColor: "#57524B", aAU: 0.012585, e: 0.0074, wDeg: 52.6, incDeg: 2.2, nodeDeg: 337.9, periodDays: 16.689018, L0: 84.4, physRadiusAU: 0.00001611, fact: "Outermost Galilean moon; ancient, heavily cratered icy crust." },
  { id: "enceladus", parent: "saturn", name: "Enceladus", color: "#EEF5FF", lightColor: "#5C6878", aAU: 0.001591, e: 0.0047, wDeg: 0.0, incDeg: 26.7, nodeDeg: 169.5, periodDays: 1.370218, L0: 199.2, physRadiusAU: 0.00000168, fact: "Bright icy moon venting water-ice geysers into Saturn's E ring." },
  { id: "rhea", parent: "saturn", name: "Rhea", color: "#D4D2CC", lightColor: "#66635D", aAU: 0.003523, e: 0.0013, wDeg: 241.0, incDeg: 26.7, nodeDeg: 169.5, periodDays: 4.518212, L0: 358.8, physRadiusAU: 0.00000511, fact: "Saturn's second-largest moon; bright cratered ice world." },
  { id: "titan", parent: "saturn", name: "Titan", color: "#E6B86A", lightColor: "#9E6E24", aAU: 0.008168, e: 0.0288, wDeg: 180.5, incDeg: 26.7, nodeDeg: 169.5, periodDays: 15.945421, L0: 15.6, physRadiusAU: 0.00001721, fact: "Saturn's largest moon; dense nitrogen atmosphere and liquid methane lakes." },
  { id: "titania", parent: "uranus", name: "Titania", color: "#C9D6DE", lightColor: "#586872", aAU: 0.002914, e: 0.0011, wDeg: 284.4, incDeg: 97.8, nodeDeg: 167.8, periodDays: 8.705872, L0: 25.0, physRadiusAU: 0.00000527, fact: "Largest moon of Uranus; orbits nearly edge-on to the ecliptic (97.8° tilt)." },
  { id: "oberon", parent: "uranus", name: "Oberon", color: "#B8B2B8", lightColor: "#635C63", aAU: 0.003901, e: 0.0014, wDeg: 104.4, incDeg: 97.8, nodeDeg: 167.8, periodDays: 13.463234, L0: 283.0, physRadiusAU: 0.00000509, fact: "Outermost major moon of Uranus; shares Uranus's 97.8° sideways tilt." },
  { id: "triton", parent: "neptune", name: "Triton", color: "#D9C8C4", lightColor: "#755D58", aAU: 0.002371, e: 0.00002, wDeg: 0.0, incDeg: 129.9, nodeDeg: 197.8, periodDays: 5.876854, L0: 155.0, retrograde: true, physRadiusAU: 0.00000905, fact: "Neptune's largest moon; orbits retrograde at 129.9° to the ecliptic." },
  { id: "charon", parent: "pluto", name: "Charon", color: "#B8AFA8", lightColor: "#635B55", aAU: 0.00013096, e: 0.0002, wDeg: 0.0, incDeg: 119.6, nodeDeg: 223.0, periodDays: 6.38723, L0: 210.0, physRadiusAU: 0.00000405, fact: "Pluto's largest moon—half Pluto's diameter; mutually tidally locked." }
];
const BODY_3D = {
  mercury: { incDeg: 7.005, nodeDeg: 48.331 },
  venus:   { incDeg: 3.395, nodeDeg: 76.680 },
  earth:   { incDeg: 0.0,   nodeDeg: 0.0 },
  mars:    { incDeg: 1.850, nodeDeg: 49.558 },
  jupiter: { incDeg: 1.303, nodeDeg: 100.464 },
  saturn:  { incDeg: 2.489, nodeDeg: 113.665 },
  uranus:  { incDeg: 0.773, nodeDeg: 74.006 },
  neptune: { incDeg: 1.770, nodeDeg: 131.784 },
  vesta:   { incDeg: 7.142, nodeDeg: 103.81 },
  juno:    { incDeg: 12.982, nodeDeg: 169.85 },
  ceres:   { incDeg: 10.594, nodeDeg: 80.26 },
  pallas:  { incDeg: 34.837, nodeDeg: 173.02 },
  pluto:   { incDeg: 17.16,  nodeDeg: 110.299 }
};
function bodyUnit3D(lonRad, id) {
  const b3 = BODY_3D[id];
  if (!b3 || b3.incDeg === 0) return { ux: Math.cos(lonRad), uy: Math.sin(lonRad), uz: 0 };
  const inc = b3.incDeg * DEG2RAD;
  const node = b3.nodeDeg * DEG2RAD;
  const u = lonRad - node;
  const cosU = Math.cos(u), sinU = Math.sin(u);
  const cosN = Math.cos(node), sinN = Math.sin(node);
  const cosI = Math.cos(inc), sinI = Math.sin(inc);
  return {
    ux: cosN * cosU - sinN * sinU * cosI,
    uy: sinN * cosU + cosN * sinU * cosI,
    uz: sinU * sinI
  };
}
function project3D(x, y, z) {
  const yaw = state.yawDeg * DEG2RAD;
  const tilt = state.tiltDeg * DEG2RAD;
  const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
  const cosT = Math.cos(tilt), sinT = Math.sin(tilt);
  const rx = x * cosY + y * sinY;
  const ry = -x * sinY + y * cosY;
  return {
    sx: rx,
    sy: -(ry * cosT + z * sinT),
    depth: -ry * sinT + z * cosT
  };
}
function projectOrbitalPointAU(a, e, E, wRad, incRad, nodeRad) {
  const xp = a * (Math.cos(E) - e);
  const yp = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const cosW = Math.cos(wRad), sinW = Math.sin(wRad);
  const cosN = Math.cos(nodeRad), sinN = Math.sin(nodeRad);
  const cosI = Math.cos(incRad), sinI = Math.sin(incRad);
  const ux = xp * cosW - yp * sinW;
  const uy = xp * sinW + yp * cosW;
  return {
    xAU: ux * cosN - uy * cosI * sinN,
    yAU: ux * sinN + uy * cosI * cosN,
    zAU: uy * sinI
  };
}
function subMoonOffsetAU(m, ms) {
  const days = toJD(ms) - 2451545.0;
  const M = normDeg(m.L0 + (days / m.periodDays) * 360) * DEG2RAD;
  const e = m.e || 0;
  let E = M;
  for (let k = 0; k < 4; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  return projectOrbitalPointAU(m.aAU, e, E, (m.wDeg || 0) * DEG2RAD, (m.incDeg || 0) * DEG2RAD, (m.nodeDeg || 0) * DEG2RAD);
}
function earthMoonPerigeeRad(ms) {
  const T = (toJD(ms) - 2451545.0) / 36525.0;
  return normDeg(83.3532465 + 4069.0137287 * T) * DEG2RAD;
}
function earthMoonOffsetAU(earthLonRad, moonAngleRad, ms) {
  const a = 0.00257, e = 0.0549, incRad = 5.145 * DEG2RAD;
  const T = (toJD(ms) - 2451545.0) / 36525.0;
  const nodeRad = normDeg(125.0445 - 1934.1363 * T) * DEG2RAD;
  const mRad = earthLonRad + Math.PI + moonAngleRad;
  const wRad = earthMoonPerigeeRad(ms);
  const rAU = (a * (1 - e * e)) / (1 + e * Math.cos(mRad - wRad));
  const u = mRad - nodeRad;
  const cosU = Math.cos(u), sinU = Math.sin(u);
  const cosN = Math.cos(nodeRad), sinN = Math.sin(nodeRad);
  const cosI = Math.cos(incRad), sinI = Math.sin(incRad);
  return {
    xAU: rAU * (cosN * cosU - sinN * sinU * cosI),
    yAU: rAU * (sinN * cosU + cosN * sinU * cosI),
    zAU: rAU * (sinU * sinI),
    wRad, nodeRad, incRad, a, e
  };
}

const canvas = document.getElementById("orrery");
const ctx = canvas.getContext("2d");

const state = {
  simTimeMs: ${initialTimeMs},
  playing: true,
  daysPerSec: 15,
  view: "${initialView}",
  style: "${initialStyle}",
  appearance: "${initialAppearance}",
  theme: "${initialTheme}",
  orbitMode: "${initialOrbitMode}",
  frame: "${initialFrame}", // "helio" | "geo"
  showMinors: true,
  showMinorLabels: false,
  showOrbits: true,
  labelMode: "${initialLabelMode}", // "names" | "symbols" | "off"
  showTrails: true,
  showZodiac: true,
  showConstellations: false,
  showStars: ${opts.showStars ? "true" : "false"},
  showStarLabels: false,
  planetShading: "auto",
  menuOpen: false,
  selectedKind: null, // "body" | "sun" | "zodiac" | "star"
  selectedId: null,
  trueSizes: false,
  followTarget: null,
  followGlide: 0,
  targetZoom: null,
  zoom: 1.0,
  panX: 0,
  panY: 0,
  tiltDeg: ${opts.tiltDeg || 0},
  yawDeg: ${opts.yawDeg || 0}
};

function currentTheme() {
  return THEMES[state.theme] || THEMES.brass;
}

function systemPrefersDark() {
  return window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)").matches : true;
}

function applyTheme(style, appearance) {
  if (style === "brass" || style === "flight" || style === "atlas" || style === "void") state.style = style;
  if (appearance === "dark" || appearance === "light" || appearance === "auto") state.appearance = appearance;
  const useLight = state.appearance === "light" || (state.appearance === "auto" && !systemPrefersDark());
  const id = useLight ? (state.style + "_light") : state.style;
  if (!THEMES[id]) return;
  state.theme = id;
  const c = THEMES[id].css;
  const root = document.documentElement;
  root.style.setProperty("--bg", c.bg);
  root.style.setProperty("--glass", c.glass);
  root.style.setProperty("--glass-strong", c.glassStrong);
  root.style.setProperty("--hairline", c.hairline);
  root.style.setProperty("--hairline-active", c.hairlineActive);
  root.style.setProperty("--text", c.text);
  root.style.setProperty("--muted", c.muted);
  root.style.setProperty("--accent", c.accent);
  root.style.setProperty("--accent-soft", c.accentSoft);
  root.style.setProperty("--live-dot", c.liveDot);
  root.style.setProperty("--title-font", c.titleFont);
  root.style.setProperty("--ui-font", c.uiFont);
  root.style.setProperty("--mono-font", c.monoFont);
  root.style.setProperty("--title-weight", c.titleWeight);
  root.style.setProperty("--radius-dock", c.radiusDock);
  root.style.setProperty("--radius-card", c.radiusCard);
  root.style.setProperty("--radius-pill", c.radiusPill);
  root.style.setProperty("--blur", c.blur);
  root.style.setProperty("--btn-bg", c.btnBg);
  root.style.setProperty("--track-bg", c.trackBg);
  root.style.setProperty("--thumb-bg", c.thumbBg);
  root.style.colorScheme = c.colorScheme;

  document.getElementById("themeBrass").classList.toggle("active", state.style === "brass");
  document.getElementById("themeFlight").classList.toggle("active", state.style === "flight");
  document.getElementById("themeAtlas").classList.toggle("active", state.style === "atlas");
  document.getElementById("themeVoid").classList.toggle("active", state.style === "void");
  document.getElementById("appDark").classList.toggle("active", state.appearance === "dark");
  document.getElementById("appLight").classList.toggle("active", state.appearance === "light");
  document.getElementById("appAuto").classList.toggle("active", state.appearance === "auto");
  if (state.selectedId) updateInspector();
}

function maxZoomForMode() {
  if (state.orbitMode !== "true") return 4.5;
  return state.view === "inner" ? 1000.0 : 10000.0;
}

function constellationForLon(lonDeg) {
  const d = ((lonDeg % 360) + 360) % 360;
  for (let i = 0; i < ZODIAC_RING.length; i++) {
    const cur = ZODIAC_RING[i];
    const next = ZODIAC_RING[(i + 1) % ZODIAC_RING.length];
    if (cur.start < next.start) {
      if (d >= cur.start && d < next.start) return cur;
    } else {
      if (d >= cur.start || d < next.start) return cur;
    }
  }
  return ZODIAC_RING[0];
}

const belt = [];
(function initCosmos() {
  let s = 13379;
  const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  for (let i = 0; i < ECLIPTIC_STARS.length; i++) {
    ECLIPTIC_STARS[i].tw = rnd() * Math.PI * 2;
  }
  for (let i = 0; i < 130; i++) {
    belt.push({
      angle: rnd() * Math.PI * 2,
      offset: (rnd() - 0.5) * 0.08,
      au: 2.25 + rnd() * 1.05,
      inc: (rnd() - 0.5) * 14 * DEG2RAD,
      size: 0.55 + rnd() * 0.75,
      alpha: 0.08 + rnd() * 0.16
    });
  }
})();

function toJD(ms) { return ms / 86400000 + 2440587.5; }
function normDeg(d) { d = d % 360; return d < 0 ? d + 360 : d; }

function bodyPos(p, ms) {
  const T = (toJD(ms) - 2451545.0) / 36525.0;
  const a = p.a + p.aDot * T;
  const e = p.e + p.eDot * T;
  const L = p.L + p.LDot * T;
  const wBar = p.wBar + p.wBarDot * T;
  let M = normDeg(L - wBar);
  if (M > 180) M -= 360;
  const Mrad = M * DEG2RAD;
  let E = Mrad + e * Math.sin(Mrad);
  for (let i = 0; i < 6; i++) {
    E -= (E - e * Math.sin(E) - Mrad) / (1 - e * Math.cos(E));
  }
  const xo = a * (Math.cos(E) - e);
  const yo = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const r = Math.hypot(xo, yo);
  const nu = Math.atan2(yo, xo) * RAD2DEG;
  const lonDeg = normDeg(wBar + nu);
  const wBarRad = normDeg(wBar) * DEG2RAD;
  return { p, a, e, r, lonDeg, lonRad: lonDeg * DEG2RAD, wBarRad };
}

function moonPhase(ms) {
  const T = (toJD(ms) - 2451545.0) / 36525.0;
  const D = normDeg(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T);
  const M = normDeg(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T);
  const Mp = normDeg(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T);
  const iDeg = 180 - D
    - 6.289 * Math.sin(Mp * DEG2RAD)
    + 2.100 * Math.sin(M * DEG2RAD)
    - 1.274 * Math.sin((2 * D - Mp) * DEG2RAD)
    - 0.658 * Math.sin(2 * D * DEG2RAD)
    - 0.214 * Math.sin(2 * Mp * DEG2RAD)
    - 0.110 * Math.sin(D * DEG2RAD);
  const elongDeg = normDeg(180 - iDeg);
  const ph = elongDeg / 360;
  const illumPct = ((1 + Math.cos(iDeg * DEG2RAD)) / 2) * 100;
  const illumination = Math.round(illumPct);
  let name = "New Moon";
  if (ph < 0.03 || ph >= 0.97) name = "New Moon";
  else if (ph < 0.22) name = "Waxing Crescent";
  else if (ph < 0.28) name = "First Quarter";
  else if (ph < 0.47) name = "Waxing Gibbous";
  else if (ph < 0.53) name = "Full Moon";
  else if (ph < 0.72) name = "Waning Gibbous";
  else if (ph < 0.78) name = "Last Quarter";
  else name = "Waning Crescent";
  return { ph, illumination, illumPct, angleRad: elongDeg * DEG2RAD, name };
}

let renderedBodies = [];
let renderedStars = [];
let renderedZodiac = [];
let renderedSun = { x: 0, y: 0, r: 22 };
let renderedMoon = null;
let renderedSubMoons = [];

function syncCanvasSize() {
  const w = canvas.clientWidth || window.innerWidth;
  const h = canvas.clientHeight || window.innerHeight;
  if (!w || !h) return null;
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  const targetW = Math.round(w * dpr);
  const targetH = Math.round(h * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
  return { w, h };
}
window.addEventListener("resize", syncCanvasSize);
syncCanvasSize();

const activePointers = new Map();
function zoomAt(factor, clientX, clientY) {
  const oldZoom = state.zoom;
  const newZoom = Math.max(0.5, Math.min(maxZoomForMode(), oldZoom * factor));
  const k = newZoom / oldZoom;
  if (k === 1) return;
  state.targetZoom = null;
  if (state.followTarget) {
    state.zoom = newZoom;
    return;
  }
  const rect = canvas.getBoundingClientRect();
  const mx = clientX - rect.left;
  const my = clientY - rect.top;
  const baseCx = rect.width * 0.5;
  const baseCy = rect.height * 0.46;
  const cx0 = baseCx + state.panX;
  const cy0 = baseCy + state.panY;
  state.panX = (mx - (mx - cx0) * k) - baseCx;
  state.panY = (my - (my - cy0) * k) - baseCy;
  state.zoom = newZoom;
}

let lastPinchDist = null;
let dragStart = null;
let movedEnough = false;

canvas.addEventListener("contextmenu", e => e.preventDefault());
canvas.addEventListener("pointerdown", e => {
  if (state.menuOpen) toggleMenu(false);
  canvas.setPointerCapture(e.pointerId);
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (activePointers.size === 1) {
    const isOrbit = e.shiftKey || e.button === 2;
    dragStart = { x: e.clientX, y: e.clientY, panX: state.panX, panY: state.panY, tilt: state.tiltDeg, yaw: state.yawDeg, isOrbit };
    movedEnough = false;
  } else {
    lastPinchDist = null;
  }
});

canvas.addEventListener("pointermove", e => {
  if (!activePointers.has(e.pointerId)) return;
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

  if (activePointers.size === 1 && dragStart) {
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    if (Math.hypot(dx, dy) > 6) {
      movedEnough = true;
      if (!dragStart.isOrbit && state.followTarget) {
        state.followTarget = null;
        state.targetZoom = null;
        updateInspector();
      }
    }
    if (dragStart.isOrbit) {
      setCamera(dragStart.tilt + dy * 0.35, dragStart.yaw + dx * 0.45);
    } else {
      state.panX = dragStart.panX + dx;
      state.panY = dragStart.panY + dy;
    }
  } else if (activePointers.size === 2) {
    movedEnough = true;
    const pts = Array.from(activePointers.values());
    const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    if (lastPinchDist !== null) {
      const factor = dist / lastPinchDist;
      zoomAt(factor, (pts[0].x + pts[1].x) * 0.5, (pts[0].y + pts[1].y) * 0.5);
    }
    lastPinchDist = dist;
  }
});

let lastTapTime = 0;
let lastTapX = 0;
let lastTapY = 0;
canvas.addEventListener("pointerup", e => {
  activePointers.delete(e.pointerId);
  if (activePointers.size < 2) lastPinchDist = null;
  if (!movedEnough && activePointers.size === 0) {
    const nowT = performance.now();
    const isDbl = (nowT - lastTapTime < 340) && Math.hypot(e.clientX - lastTapX, e.clientY - lastTapY) < 26;
    lastTapTime = nowT; lastTapX = e.clientX; lastTapY = e.clientY;
    handleTap(e.clientX, e.clientY, isDbl);
  }
});
canvas.addEventListener("pointercancel", e => {
  activePointers.delete(e.pointerId);
  lastPinchDist = null;
});

function idealFollowZoom(kind, id) {
  if (state.orbitMode !== "true") return 2.2;
  const inner = state.view === "inner";
  if (kind === "moon" || id === "earth") return inner ? 85 : 680;
  if (kind === "submoon") {
    const sm = PLANET_MOONS.find(m => m.id === id);
    if (sm && sm.parent === "mars") return inner ? 420 : 3200;
    if (sm && sm.parent === "pluto") return 3800;
    return 420;
  }
  if (id === "jupiter") return 260;
  if (id === "saturn") return 320;
  if (id === "uranus" || id === "neptune") return 560;
  if (id === "mars") return inner ? 40 : 420;
  if (id === "pluto") return 3600;
  return inner ? 10 : 40;
}
function startFollow(kind, id) {
  state.selectedKind = kind;
  state.selectedId = id;
  state.followTarget = { kind, id };
  state.followGlide = 14;
  state.targetZoom = null;
  updateInspector();
}

function handleTap(x, y, isDbl) {
  // 1. Check planets, minor bodies, planetary moons, Earth's Moon, and the Sun (pick closest)
  let closestSub = null;
  let bestSubDist = 18;
  for (const sm of renderedSubMoons) {
    const d = Math.hypot(x - sm.x, y - sm.y);
    if (d < bestSubDist) { bestSubDist = d; closestSub = sm; }
  }
  let closestBody = null;
  let bestDist = 28;
  for (const rb of renderedBodies) {
    const d = Math.hypot(x - rb.x, y - rb.y);
    if (d < bestDist) {
      bestDist = d;
      closestBody = rb;
    }
  }
  const moonDist = renderedMoon ? Math.hypot(x - renderedMoon.x, y - renderedMoon.y) : Infinity;
  if (moonDist < 18 && (!closestBody || moonDist < bestDist) && (!closestSub || moonDist < bestSubDist)) {
    if (isDbl) startFollow("moon", "moon");
    else { state.selectedKind = "moon"; state.selectedId = "moon"; updateInspector(); }
    return;
  }
  if (closestSub && (!closestBody || bestSubDist < bestDist)) {
    if (isDbl) startFollow("submoon", closestSub.m.id);
    else { state.selectedKind = "submoon"; state.selectedId = closestSub.m.id; updateInspector(); }
    return;
  }
  const sunDist = Math.hypot(x - renderedSun.x, y - renderedSun.y);
  if (sunDist < Math.max(22, renderedSun.r) && (!closestBody || sunDist < bestDist)) {
    if (isDbl) startFollow("sun", "sun");
    else { state.selectedKind = "sun"; state.selectedId = "sun"; updateInspector(); }
    return;
  }
  if (closestBody) {
    if (isDbl) startFollow("body", closestBody.p.id);
    else { state.selectedKind = "body"; state.selectedId = closestBody.p.id; updateInspector(); }
    return;
  }

  // 2. Check Zodiac glyphs on the outer ring
  if (state.showZodiac) {
    let closestZ = null;
    let bestZDist = 24;
    for (const rz of renderedZodiac) {
      const d = Math.hypot(x - rz.x, y - rz.y);
      if (d < bestZDist) {
        bestZDist = d;
        closestZ = rz;
      }
    }
    if (closestZ) {
      state.selectedKind = "zodiac";
      state.selectedId = closestZ.abbr;
      updateInspector();
      return;
    }
  }

  // 3. Check real catalog stars
  let closestStar = null;
  let bestStarScore = 24;
  for (const rs of renderedStars) {
    const d = Math.hypot(x - rs.x, y - rs.y);
    if (d < 22) {
      const score = d + Math.max(0, rs.mag) * 1.5;
      if (score < bestStarScore) {
        bestStarScore = score;
        closestStar = rs;
      }
    }
  }
  if (closestStar) {
    state.selectedKind = "star";
    state.selectedId = closestStar.id;
    updateInspector();
    return;
  }

  state.selectedKind = null;
  state.selectedId = null;
  updateInspector();
}

// UI Bindings
const btnPlay = document.getElementById("btnPlay");
const playIcon = document.getElementById("playIcon");
const btnView = document.getElementById("btnView");
const btnMenu = document.getElementById("btnMenu");
const btnReset = document.getElementById("btnReset");
const btnToday = document.getElementById("btnToday");
const btnZoomIn = document.getElementById("btnZoomIn");
const btnZoomOut = document.getElementById("btnZoomOut");
const btnCloseInsp = document.getElementById("btnCloseInsp");
const popover = document.getElementById("popover");
const trueScaleHint = document.getElementById("trueScaleHint");
const speedSlider = document.getElementById("speedSlider");
const speedLabel = document.getElementById("speedLabel");
const datePicker = document.getElementById("datePicker");
const dateText = document.getElementById("dateText");
const moonPctEl = document.getElementById("moonPct");
const moonPhaseEl = document.getElementById("moonPhase");
const moonLitPath = document.getElementById("moonLitPath");
document.getElementById("btnMoonHeader").addEventListener("click", () => {
  if (state.selectedKind === "moon") { state.selectedKind = null; state.selectedId = null; }
  else { state.selectedKind = "moon"; state.selectedId = "moon"; }
  updateInspector();
});

function moonPhaseSVGPath(ph) {
  const r = 6.5;
  if (ph < 0.015 || ph > 0.985) return "";
  if (Math.abs(ph - 0.5) < 0.015) return "M 8 1.5 A 6.5 6.5 0 1 1 7.99 1.5 Z";
  const rx = Math.max(0.05, Math.abs(Math.cos(ph * 2 * Math.PI)) * r).toFixed(2);
  if (ph < 0.5) {
    const sweep = ph < 0.25 ? 0 : 1;
    return "M 8 1.5 A 6.5 6.5 0 0 1 8 14.5 A " + rx + " 6.5 0 0 " + sweep + " 8 1.5 Z";
  } else {
    const sweep = ph < 0.75 ? 0 : 1;
    return "M 8 1.5 A 6.5 6.5 0 0 0 8 14.5 A " + rx + " 6.5 0 0 " + sweep + " 8 1.5 Z";
  }
}
const modeLabel = document.getElementById("modeLabel");
const inspector = document.getElementById("inspector");

function toggleMenu(force) {
  state.menuOpen = typeof force === "boolean" ? force : !state.menuOpen;
  popover.classList.toggle("open", state.menuOpen);
  btnMenu.classList.toggle("active", state.menuOpen);
}
btnMenu.addEventListener("click", () => toggleMenu());

document.getElementById("themeBrass").addEventListener("click", () => applyTheme("brass", state.appearance));
document.getElementById("themeFlight").addEventListener("click", () => applyTheme("flight", state.appearance));
document.getElementById("themeAtlas").addEventListener("click", () => applyTheme("atlas", state.appearance));
document.getElementById("themeVoid").addEventListener("click", () => applyTheme("void", state.appearance));
document.getElementById("appDark").addEventListener("click", () => applyTheme(state.style, "dark"));
document.getElementById("appLight").addEventListener("click", () => applyTheme(state.style, "light"));
document.getElementById("appAuto").addEventListener("click", () => applyTheme(state.style, "auto"));

if (window.matchMedia) {
  const darkMQ = window.matchMedia("(prefers-color-scheme: dark)");
  const syncAutoTheme = () => {
    if (state.appearance === "auto") applyTheme(state.style, "auto");
  };
  if (darkMQ.addEventListener) darkMQ.addEventListener("change", syncAutoTheme);
}

function syncHeaderMode() {
  btnView.textContent = state.view === "full" ? "Full" : "Inner";
  btnView.classList.toggle("inner-on", state.view === "inner");
  const sys = state.frame === "geo"
    ? (state.view === "full" ? "GEOCENTRIC" : "INNER GEO")
    : (state.view === "full" ? "SOLAR ORRERY" : "INNER SYSTEM");
  const orb = state.orbitMode === "true" ? "TRUE AU" : state.orbitMode === "circular" ? "CIRCULAR" : "ELLIPTIC";
  modeLabel.textContent = sys + " · " + orb;
  trueScaleHint.classList.toggle("show", state.orbitMode === "true");
  document.getElementById("rowTrueSizes").classList.toggle("show", state.orbitMode === "true");
  document.getElementById("swTrueSizes").classList.toggle("on", state.trueSizes);
}

function setOrbitMode(mode) {
  state.orbitMode = mode;
  document.getElementById("modeElliptic").classList.toggle("active", mode === "elliptic");
  document.getElementById("modeCircular").classList.toggle("active", mode === "circular");
  document.getElementById("modeTrue").classList.toggle("active", mode === "true");
  state.zoom = Math.min(state.zoom, maxZoomForMode());
  syncHeaderMode();
}
document.getElementById("modeElliptic").addEventListener("click", () => setOrbitMode("elliptic"));
document.getElementById("modeCircular").addEventListener("click", () => setOrbitMode("circular"));
document.getElementById("modeTrue").addEventListener("click", () => setOrbitMode("true"));
setOrbitMode(state.orbitMode);

function setFrame(f) {
  state.frame = f === "geo" ? "geo" : "helio";
  document.getElementById("frameHelio").classList.toggle("active", state.frame === "helio");
  document.getElementById("frameGeo").classList.toggle("active", state.frame === "geo");
  syncHeaderMode();
}
document.getElementById("frameHelio").addEventListener("click", () => setFrame("helio"));
document.getElementById("frameGeo").addEventListener("click", () => setFrame("geo"));
setFrame(state.frame);
function setCamera(tilt, yaw) {
  state.tiltDeg = Math.max(0, Math.min(90, Math.round(tilt)));
  state.yawDeg = ((Math.round(yaw) % 360) + 360) % 360;
  document.getElementById("tiltSlider").value = String(state.tiltDeg);
  document.getElementById("tiltVal").textContent = state.tiltDeg + "°";
  document.getElementById("yawSlider").value = String(state.yawDeg);
  document.getElementById("yawVal").textContent = state.yawDeg + "°";
  document.getElementById("camTop").classList.toggle("active", state.tiltDeg === 0);
  document.getElementById("camIso").classList.toggle("active", state.tiltDeg === 45);
  document.getElementById("camSide").classList.toggle("active", state.tiltDeg === 90);
}
document.getElementById("camTop").addEventListener("click", () => setCamera(0, 0));
document.getElementById("camIso").addEventListener("click", () => setCamera(45, state.yawDeg));
document.getElementById("camSide").addEventListener("click", () => setCamera(90, state.yawDeg));
document.getElementById("tiltSlider").addEventListener("input", e => setCamera(Number(e.target.value), state.yawDeg));
document.getElementById("yawSlider").addEventListener("input", e => setCamera(state.tiltDeg, Number(e.target.value)));
setCamera(state.tiltDeg, state.yawDeg);

function bindSwitch(rowId, swId, key) {
  document.getElementById(rowId).addEventListener("click", () => {
    state[key] = !state[key];
    document.getElementById(swId).classList.toggle("on", state[key]);
  });
}
bindSwitch("rowMinors", "swMinors", "showMinors");
bindSwitch("rowMinorLabels", "swMinorLabels", "showMinorLabels");
function setLabelMode(mode) {
  state.labelMode = mode;
  document.getElementById("lblNames").classList.toggle("active", mode === "names");
  document.getElementById("lblSymbols").classList.toggle("active", mode === "symbols");
  document.getElementById("lblOff").classList.toggle("active", mode === "off");
}
document.getElementById("lblNames").addEventListener("click", () => setLabelMode("names"));
document.getElementById("lblSymbols").addEventListener("click", () => setLabelMode("symbols"));
document.getElementById("lblOff").addEventListener("click", () => setLabelMode("off"));
setLabelMode(state.labelMode);
bindSwitch("rowOrbits", "swOrbits", "showOrbits");
bindSwitch("rowTrails", "swTrails", "showTrails");
bindSwitch("rowZodiac", "swZodiac", "showZodiac");
bindSwitch("rowConstellations", "swConstellations", "showConstellations");
bindSwitch("rowStars", "swStars", "showStars");
bindSwitch("rowStarLabels", "swStarLabels", "showStarLabels");
document.getElementById("swStars").classList.toggle("on", state.showStars);
document.getElementById("swStarLabels").classList.toggle("on", state.showStarLabels);
function setPlanetShading(mode) {
  state.planetShading = mode;
  document.getElementById("shAuto").classList.toggle("active", mode === "auto");
  document.getElementById("shShaded").classList.toggle("active", mode === "shaded");
  document.getElementById("shFlat").classList.toggle("active", mode === "flat");
}
document.getElementById("shAuto").addEventListener("click", () => setPlanetShading("auto"));
document.getElementById("shShaded").addEventListener("click", () => setPlanetShading("shaded"));
document.getElementById("shFlat").addEventListener("click", () => setPlanetShading("flat"));
setPlanetShading(state.planetShading);

function syncPlayIcon() {
  if (state.playing) {
    playIcon.innerHTML = '<rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/>';
  } else {
    playIcon.innerHTML = '<path d="M7.5 5.2v13.6c0 .9 1 1.45 1.75.95l10.2-6.8a1.15 1.15 0 0 0 0-1.9l-10.2-6.8c-.75-.5-1.75.05-1.75.95z"/>';
  }
}

btnPlay.addEventListener("click", () => {
  state.playing = !state.playing;
  syncPlayIcon();
});

speedSlider.addEventListener("input", () => {
  state.daysPerSec = Number(speedSlider.value);
  const sign = state.daysPerSec > 0 ? "+" : "";
  speedLabel.textContent = state.daysPerSec === 0 ? "Paused" : sign + state.daysPerSec + " d/s";
});

btnView.addEventListener("click", () => {
  state.view = state.view === "full" ? "inner" : "full";
  state.panX = 0; state.panY = 0; state.zoom = 1.0;
  syncHeaderMode();
});

btnReset.addEventListener("click", () => {
  state.followTarget = null; state.targetZoom = null;
  state.panX = 0; state.panY = 0; state.zoom = 1.0;
  setCamera(0, 0);
  state.selectedKind = null;
  state.selectedId = null;
  updateInspector();
});
document.getElementById("rowTrueSizes").addEventListener("click", () => {
  state.trueSizes = !state.trueSizes;
  syncHeaderMode();
});
document.getElementById("btnFollow").addEventListener("click", () => {
  if (!state.selectedKind || !state.selectedId) return;
  const isSame = state.followTarget && state.followTarget.kind === state.selectedKind && state.followTarget.id === state.selectedId;
  if (isSame) {
    state.followTarget = null;
    state.targetZoom = null;
    updateInspector();
  } else {
    startFollow(state.selectedKind, state.selectedId);
  }
});

btnCloseInsp.addEventListener("click", () => {
  state.selectedKind = null;
  state.selectedId = null;
  updateInspector();
});

btnToday.addEventListener("click", () => {
  state.simTimeMs = Date.now();
  syncDatePicker();
});

btnZoomIn.addEventListener("click", () => { state.zoom = Math.min(maxZoomForMode(), state.zoom * 1.35); });
btnZoomOut.addEventListener("click", () => { state.zoom = Math.max(0.5, state.zoom / 1.35); });

datePicker.addEventListener("change", () => {
  if (datePicker.value) {
    const parsed = new Date(datePicker.value + "T12:00:00");
    if (!isNaN(parsed.getTime())) state.simTimeMs = parsed.getTime();
  }
});

function stepDay(delta) {
  if (state.playing) {
    state.playing = false;
    syncPlayIcon();
  }
  state.simTimeMs += delta * 86400000;
  syncDatePicker();
  if (state.selectedId) updateInspector();
}

function bindDayStepper(btnId, delta) {
  const btn = document.getElementById(btnId);
  let holdTimer = null;
  let repeatTimer = null;
  const stopHold = () => {
    if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
    if (repeatTimer) { clearInterval(repeatTimer); repeatTimer = null; }
  };
  btn.addEventListener("pointerdown", e => {
    e.preventDefault();
    stepDay(delta);
    holdTimer = setTimeout(() => {
      repeatTimer = setInterval(() => stepDay(delta), 75);
    }, 340);
  });
  btn.addEventListener("pointerup", stopHold);
  btn.addEventListener("pointercancel", stopHold);
  btn.addEventListener("pointerleave", stopHold);
}
bindDayStepper("btnPrevDay", -1);
bindDayStepper("btnNextDay", 1);

function syncDatePicker() {
  const d = new Date(state.simTimeMs);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  if (document.activeElement !== datePicker) {
    datePicker.value = y + "-" + m + "-" + day;
  }
}

function updateInspector() {
  if (!state.selectedId) {
    inspector.classList.remove("visible");
    return;
  }
  const theme = currentTheme();
  const badge = document.getElementById("inspBadge");
  const followBtn = document.getElementById("btnFollow");
  const canFollow = ["body", "sun", "moon", "submoon"].includes(state.selectedKind);
  followBtn.classList.toggle("hidden", !canFollow);
  const isFollowingThis = !!(state.followTarget && state.followTarget.kind === state.selectedKind && state.followTarget.id === state.selectedId);
  followBtn.classList.toggle("active", isFollowingThis);
  followBtn.textContent = isFollowingThis ? "Following" : "Follow";

  if (state.selectedKind === "submoon") {
    const sm = PLANET_MOONS.find(m => m.id === state.selectedId);
    if (!sm) { inspector.classList.remove("visible"); return; }
    const parentBody = [...PLANETS, ...MINOR_BODIES].find(b => b.id === sm.parent);
    const col = theme.isLight ? sm.lightColor : sm.color;
    inspector.classList.add("visible");
    badge.textContent = "○";
    badge.style.color = col;
    badge.style.borderColor = col;
    document.getElementById("inspName").textContent = sm.name;
    document.getElementById("inspKind").textContent = (parentBody ? parentBody.name + " Moon" : "Moon") + (sm.retrograde ? " · Retrograde" : "");
    document.getElementById("inspFact").textContent = sm.fact;
    document.getElementById("inspM1Lbl").textContent = "Orbit Dist";
    document.getElementById("inspM1Val").textContent = Math.round(sm.aAU * 149597871).toLocaleString() + " km";
    document.getElementById("inspM2Lbl").textContent = "Period";
    document.getElementById("inspM2Val").textContent = sm.periodDays < 2 ? (sm.periodDays * 24).toFixed(1) + " hr" : sm.periodDays.toFixed(2) + " d";
    document.getElementById("inspM3Lbl").textContent = "Radius";
    document.getElementById("inspM3Val").textContent = Math.round(sm.physRadiusAU * 149597871).toLocaleString() + " km";
    return;
  }

  if (state.selectedKind === "moon") {
    const m = moonPhase(state.simTimeMs);
    const ageDays = (m.ph * 29.530588).toFixed(1);
    const elongDeg = Math.round(m.ph * 360);
    inspector.classList.add("visible");
    badge.textContent = "☽\uFE0E";
    badge.style.color = theme.accent;
    badge.style.borderColor = theme.accent;
    document.getElementById("inspName").textContent = "Moon";
    document.getElementById("inspKind").textContent = "Natural Satellite";
    document.getElementById("inspFact").textContent = m.name + " · Tidally locked to Earth (29.53d synodic cycle).";
    document.getElementById("inspM1Lbl").textContent = "Illum";
    document.getElementById("inspM1Val").textContent = m.illumPct.toFixed(1) + "%";
    document.getElementById("inspM2Lbl").textContent = "Lunar Age";
    document.getElementById("inspM2Val").textContent = ageDays + " d";
    document.getElementById("inspM3Lbl").textContent = "Elongation";
    document.getElementById("inspM3Val").textContent = elongDeg + "°";
    return;
  }

  if (state.selectedKind === "sun") {
    const earthSt = bodyPos(PLANETS[2], state.simTimeMs);
    const geoLon = normDeg(earthSt.lonDeg + 180);
    const z = constellationForLon(geoLon);
    inspector.classList.add("visible");
    badge.textContent = "☉\uFE0E";
    badge.style.color = theme.sunMid;
    badge.style.borderColor = theme.sunMid;
    document.getElementById("inspName").textContent = "Sun";
    document.getElementById("inspKind").textContent = "G2V Star";
    document.getElementById("inspFact").textContent = "Center of the Solar System; 99.86% of its total mass.";
    document.getElementById("inspM1Lbl").textContent = "Earth Dist";
    document.getElementById("inspM1Val").textContent = earthSt.r.toFixed(3) + " AU";
    document.getElementById("inspM2Lbl").textContent = "Geo. Lon";
    document.getElementById("inspM2Val").textContent = geoLon.toFixed(1) + "°";
    document.getElementById("inspM3Lbl").textContent = "IAU Sky";
    document.getElementById("inspM3Val").textContent = z.glyph + " " + z.abbr;
    return;
  }

  if (state.selectedKind === "zodiac") {
    const zIdx = ZODIAC_RING.findIndex(z => z.abbr === state.selectedId);
    if (zIdx < 0) { inspector.classList.remove("visible"); return; }
    const z = ZODIAC_RING[zIdx];
    const nextZ = ZODIAC_RING[(zIdx + 1) % ZODIAC_RING.length];
    const spanDeg = normDeg(nextZ.start - z.start);
    const hosted = renderedBodies
      .filter(rb => constellationForLon(rb.lonDeg).abbr === z.abbr)
      .map(rb => rb.p.name);
    inspector.classList.add("visible");
    badge.textContent = z.glyph;
    badge.style.color = theme.accent;
    badge.style.borderColor = theme.accent;
    document.getElementById("inspName").textContent = z.name;
    document.getElementById("inspKind").textContent = "IAU Zodiac";
    document.getElementById("inspFact").textContent = hosted.length
      ? "Currently hosting: " + hosted.join(", ") + "."
      : "No tracked bodies currently in this ecliptic sector.";
    document.getElementById("inspM1Lbl").textContent = "Span";
    document.getElementById("inspM1Val").textContent = Math.round(z.start) + "°–" + Math.round(nextZ.start) + "°";
    document.getElementById("inspM2Lbl").textContent = "Arc";
    document.getElementById("inspM2Val").textContent = spanDeg.toFixed(1) + "°";
    document.getElementById("inspM3Lbl").textContent = "IAU";
    document.getElementById("inspM3Val").textContent = z.abbr;
    return;
  }

  if (state.selectedKind === "star") {
    const st = renderedStars.find(s => s.id === state.selectedId);
    if (!st) { inspector.classList.remove("visible"); return; }
    inspector.classList.add("visible");
    badge.textContent = "★\uFE0E";
    badge.style.color = theme.isLight ? theme.accent : st.color;
    badge.style.borderColor = theme.isLight ? theme.accent : st.color;
    document.getElementById("inspName").textContent = st.name;
    document.getElementById("inspKind").textContent = (st.bayer ? st.bayer + " · " : "") + "Catalog Star";
    document.getElementById("inspFact").textContent = st.info;
    document.getElementById("inspM1Lbl").textContent = "Mag V";
    document.getElementById("inspM1Val").textContent = (st.mag >= 0 ? "+" : "") + st.mag.toFixed(2);
    document.getElementById("inspM2Lbl").textContent = "Ecl. Lon";
    document.getElementById("inspM2Val").textContent = st.lonDeg.toFixed(1) + "°";
    const z = constellationForLon(st.lonDeg);
    document.getElementById("inspM3Lbl").textContent = "Ecl. Zone";
    document.getElementById("inspM3Val").textContent = z.glyph + " " + z.abbr;
    return;
  }

  const found = renderedBodies.find(r => r.p.id === state.selectedId);
  if (!found) {
    inspector.classList.remove("visible");
    return;
  }
  inspector.classList.add("visible");
  const col = theme.isLight ? found.p.lightColor : found.p.color;
  badge.textContent = found.p.symbol;
  badge.style.color = theme.isLight ? col : found.p.glow;
  badge.style.borderColor = col;
  document.getElementById("inspName").textContent = found.p.name;
  document.getElementById("inspKind").textContent = found.p.kind === "minor" ? "Minor Body" : "Planet";
  document.getElementById("inspFact").textContent = found.p.fact;
  document.getElementById("inspM1Lbl").textContent = "Sun Dist";
  document.getElementById("inspM1Val").textContent = found.r.toFixed(2) + " AU";
  document.getElementById("inspM2Lbl").textContent = "Ecl. Lon";
  document.getElementById("inspM2Val").textContent = found.lonDeg.toFixed(1) + "°";
  const z = constellationForLon(found.lonDeg);
  document.getElementById("inspM3Lbl").textContent = "IAU Sky";
  document.getElementById("inspM3Val").textContent = z.glyph + " " + z.abbr;
}

function strokeAdaptiveSegment(evalPt, t0, t1, p0, p1, viewW, viewH, stateObj, maxDepth) {
  const minX = p0.x < p1.x ? p0.x : p1.x;
  const maxX = p0.x > p1.x ? p0.x : p1.x;
  const minY = p0.y < p1.y ? p0.y : p1.y;
  const maxY = p0.y > p1.y ? p0.y : p1.y;
  const segLen = Math.hypot(p1.x - p0.x, p1.y - p0.y);
  const pad = 0.14 * segLen + 36;
  if (maxX + pad < 0 || minX - pad > viewW || maxY + pad < 0 || minY - pad > viewH) {
    stateObj.drawing = false;
    return;
  }
  if (maxDepth > 0 && segLen > 1.5) {
    const tm = (t0 + t1) * 0.5;
    const pm = evalPt(tm);
    const dev = Math.hypot(pm.x - (p0.x + p1.x) * 0.5, pm.y - (p0.y + p1.y) * 0.5);
    if (dev > 0.22) {
      strokeAdaptiveSegment(evalPt, t0, tm, p0, pm, viewW, viewH, stateObj, maxDepth - 1);
      strokeAdaptiveSegment(evalPt, tm, t1, pm, p1, viewW, viewH, stateObj, maxDepth - 1);
      return;
    }
  }
  if (!stateObj.drawing) {
    ctx.moveTo(p0.x, p0.y);
    stateObj.drawing = true;
  }
  ctx.lineTo(p1.x, p1.y);
}

function strokeBodyOrbit(cx, cy, ox3, oy3, oz3, aAU, aPx, e, wBarRad, radiusFn, bodyId, viewW, viewH) {
  const baseSteps = 64;
  const k = Math.sqrt(1 - e * e);
  const isCirc = state.orbitMode === "circular";
  function evalPt(E) {
    let lon, rPx;
    if (isCirc) {
      lon = E;
      rPx = aPx;
    } else {
      const cosE = Math.cos(E), sinE = Math.sin(E);
      const rAU = aAU * (1 - e * cosE);
      lon = wBarRad + Math.atan2(k * sinE, cosE - e);
      rPx = radiusFn(rAU);
    }
    const u = bodyUnit3D(lon, bodyId);
    const prj = project3D(ox3 + u.ux * rPx, oy3 + u.uy * rPx, oz3 + u.uz * rPx);
    return { x: cx + prj.sx, y: cy + prj.sy };
  }
  ctx.beginPath();
  const st = { drawing: false };
  let prevE = 0;
  let prevPt = evalPt(0);
  for (let i = 1; i <= baseSteps; i++) {
    const E = (i / baseSteps) * Math.PI * 2;
    const pt = evalPt(E);
    strokeAdaptiveSegment(evalPt, prevE, E, prevPt, pt, viewW, viewH, st, 12);
    prevE = E;
    prevPt = pt;
  }
  ctx.stroke();
}

applyTheme(state.style, state.appearance);
syncHeaderMode();

let lastFrame = performance.now();
let lastHudSync = 0;

function render(now) {
  const dt = Math.min((now - lastFrame) / 1000, 0.1);
  lastFrame = now;

  if (state.playing && state.daysPerSec !== 0) {
    state.simTimeMs += state.daysPerSec * 86400000 * dt;
  }

  const dims = syncCanvasSize();
  if (!dims) {
    requestAnimationFrame(render);
    return;
  }
  const { w, h } = dims;
  const theme = currentTheme();
  if (state.followTarget) {
    if (state.targetZoom !== null) {
      const dz = state.targetZoom - state.zoom;
      if (Math.abs(dz) < Math.max(0.05, state.targetZoom * 0.015)) {
        state.zoom = state.targetZoom;
        state.targetZoom = null;
      } else {
        state.zoom += dz * 0.16;
      }
    }
    const fMaxR = Math.min(w, h * 0.66) * 0.42 * state.zoom;
    const fPList = state.view === "inner" ? PLANETS.slice(0, 4) : PLANETS;
    const fIsGeo = state.frame === "geo";
    const fStartR = fMaxR * (state.view === "inner" ? 0.25 : 0.16);
    const fStepR = (fMaxR - fStartR) / (fPList.length - 1);
    const fMaxAU = state.view === "inner"
      ? (fIsGeo ? 2.65 : 1.68)
      : (state.showMinors ? (fIsGeo ? 42.0 : 41.0) : (fIsGeo ? 31.8 : 30.8));
    const fPxPerAU = fMaxR / fMaxAU;
    const fGeoScale = (fIsGeo && state.orbitMode !== "true" && state.view === "inner") ? 0.62 : (fIsGeo && state.orbitMode !== "true" ? 0.76 : 1.0);
    const fAnchors = fPList.map((p, i) => ({ lnA: Math.log(p.a), px: (fStartR + i * fStepR) * fGeoScale }));
    const fMapR = rAU => {
      if (state.orbitMode === "true") return rAU * fPxPerAU;
      const lnR = Math.log(Math.max(rAU, 1e-6));
      const last = fAnchors.length - 1;
      if (lnR <= fAnchors[0].lnA) {
        const s = (fAnchors[1].px - fAnchors[0].px) / (fAnchors[1].lnA - fAnchors[0].lnA);
        return Math.max(2, fAnchors[0].px + (lnR - fAnchors[0].lnA) * s);
      }
      if (lnR >= fAnchors[last].lnA) {
        const s = (fAnchors[last].px - fAnchors[last - 1].px) / (fAnchors[last].lnA - fAnchors[last - 1].lnA);
        return fAnchors[last].px + (lnR - fAnchors[last].lnA) * s * (fPList.length > 4 ? 0.45 : 1.0);
      }
      for (let i = 0; i < last; i++) {
        if (lnR <= fAnchors[i + 1].lnA) {
          const t = (lnR - fAnchors[i].lnA) / (fAnchors[i + 1].lnA - fAnchors[i].lnA);
          return fAnchors[i].px + t * (fAnchors[i + 1].px - fAnchors[i].px);
        }
      }
      return fAnchors[last].px;
    };
    const fVec = b => {
      const st = bodyPos(b, state.simTimeMs);
      const r = state.orbitMode === "circular" ? fMapR(st.a) : fMapR(st.r);
      const u = bodyUnit3D(st.lonRad, b.id);
      return { ...st, x3: u.ux * r, y3: u.uy * r, z3: u.uz * r };
    };
    const fEarth = fIsGeo ? fVec(PLANETS[2]) : null;
    const fSunOffX = fIsGeo ? -fEarth.x3 : 0;
    const fSunOffY = fIsGeo ? -fEarth.y3 : 0;
    const fSunOffZ = fIsGeo ? -fEarth.z3 : 0;
    let tx = 0, ty = 0, foundT = false;
    const ft = state.followTarget;
    if (ft.kind === "sun") {
      const prj = project3D(fSunOffX, fSunOffY, fSunOffZ);
      tx = prj.sx; ty = prj.sy; foundT = true;
    } else if (ft.kind === "body") {
      const b = [...fPList, ...(state.showMinors && state.view === "full" ? MINOR_BODIES : [])].find(x => x.id === ft.id);
      if (b) {
        const v = fVec(b);
        const prj = project3D(fSunOffX + v.x3, fSunOffY + v.y3, fSunOffZ + v.z3);
        tx = prj.sx; ty = prj.sy; foundT = true;
      }
    } else if (ft.kind === "moon") {
      const ev = fVec(PLANETS[2]);
      const m = moonPhase(state.simTimeMs);
      let mx3, my3, mz3;
      if (state.orbitMode === "true") {
        const em = earthMoonOffsetAU(ev.lonRad, m.angleRad, state.simTimeMs);
        mx3 = fSunOffX + ev.x3 + em.xAU * fPxPerAU;
        my3 = fSunOffY + ev.y3 + em.yAU * fPxPerAU;
        mz3 = fSunOffZ + ev.z3 + em.zAU * fPxPerAU;
      } else {
        const fZoomScale = Math.min(1.35, Math.max(0.85, Math.pow(state.zoom, 0.28)));
        const ePr = PLANETS[2].radiusPx[state.view] * 0.82 * fZoomScale;
        const mOrb = ePr + (state.view === "inner" ? 10 : 5.5);
        const mRad = ev.lonRad + Math.PI + m.angleRad;
        mx3 = fSunOffX + ev.x3 + Math.cos(mRad) * mOrb;
        my3 = fSunOffY + ev.y3 + Math.sin(mRad) * mOrb;
        mz3 = fSunOffZ + ev.z3;
      }
      const prj = project3D(mx3, my3, mz3);
      tx = prj.sx; ty = prj.sy; foundT = true;
    } else if (ft.kind === "submoon" && state.orbitMode === "true") {
      const sm = PLANET_MOONS.find(x => x.id === ft.id);
      const pb = sm ? [...fPList, ...(state.showMinors && state.view === "full" ? MINOR_BODIES : [])].find(x => x.id === sm.parent) : null;
      if (sm && pb) {
        const pv = fVec(pb);
        const off = subMoonOffsetAU(sm, state.simTimeMs);
        const prj = project3D(fSunOffX + pv.x3 + off.xAU * fPxPerAU, fSunOffY + pv.y3 + off.yAU * fPxPerAU, fSunOffZ + pv.z3 + off.zAU * fPxPerAU);
        tx = prj.sx; ty = prj.sy; foundT = true;
      }
    }
    if (foundT) {
      const goalX = -tx, goalY = -ty;
      if (state.followGlide > 0) {
        state.panX += (goalX - state.panX) * 0.24;
        state.panY += (goalY - state.panY) * 0.24;
        state.followGlide--;
      } else {
        state.panX = goalX;
        state.panY = goalY;
      }
    } else {
      state.followTarget = null;
      state.targetZoom = null;
    }
  }

  const cx = w * 0.5 + state.panX;
  const cy = h * 0.46 + state.panY;
  const maxR = Math.min(w, h * 0.66) * 0.42 * state.zoom;
  const compR = maxR + 15;

  // Theme sky backdrop
  const skyGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(w, h) * 0.85);
  skyGrad.addColorStop(0, theme.skyGrad[0]);
  skyGrad.addColorStop(0.45, theme.skyGrad[1]);
  skyGrad.addColorStop(1, theme.skyGrad[2]);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  const is3D = state.tiltDeg !== 0 || state.yawDeg !== 0;
  function skyPoint(lonRad, latDeg) {
    if (!is3D) {
      const dist = ((latDeg + 90) / 90) * compR;
      return { x: cx + Math.cos(lonRad) * dist, y: cy - Math.sin(lonRad) * dist, depthFade: 1 };
    }
    const lat = latDeg * DEG2RAD;
    const skyR = Math.max(w, h) * 0.68;
    const prj = project3D(Math.cos(lat) * Math.cos(lonRad) * skyR, Math.cos(lat) * Math.sin(lonRad) * skyR, Math.sin(lat) * skyR);
    const depthFade = prj.depth >= 0 ? 1.0 : Math.max(0.22, 1 + (prj.depth / skyR) * 0.78);
    return { x: cx + prj.sx, y: cy + prj.sy, depthFade };
  }

  // Real J2000 catalog stars (tappable, softly dimmed)
  renderedStars = [];
  if (state.showStars) for (const s of ECLIPTIC_STARS) {
    const sp = skyPoint(s.lonRad, s.latDeg);
    const sx = sp.x, sy = sp.y;
    if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) continue;

    const isSelected = state.selectedKind === "star" && state.selectedId === s.id;
    const twinkle = theme.isLight ? 1.0 : (0.86 + 0.14 * Math.sin(now * 0.0011 + s.tw));
    const sr = Math.max(0.55, 1.75 - s.mag * 0.30);
    const alpha = (isSelected ? 1.0 : Math.max(0.14, Math.min(0.52, 0.48 - s.mag * 0.08))) * twinkle * (isSelected ? 1.0 : sp.depthFade);
    const starCol = theme.isLight ? "#2A241E" : s.color;

    if (isSelected) {
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(sx, sy, sr + 7, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (!theme.isLight && s.mag < 0.8) {
      const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr * 3.0);
      sg.addColorStop(0, starCol);
      sg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalAlpha = alpha * 0.28;
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sx, sy, sr * 3.0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = alpha;
    ctx.fillStyle = starCol;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();

    if ((state.showStarLabels && state.labelMode !== "off" && s.mag <= (state.zoom >= 1.8 ? 1.8 : 1.0)) || isSelected) {
      ctx.globalAlpha = isSelected ? 0.95 : 0.42;
      ctx.font = (theme.style === "atlas" ? "italic 10px Baskerville, serif" : theme.style === "flight" ? '500 9px "SF Mono", "Menlo", monospace' : "500 9.5px -apple-system, sans-serif");
      ctx.fillStyle = isSelected ? theme.accent : starCol;
      const starLbl = (state.labelMode === "symbols" && s.bayer) ? s.bayer : s.name;
      ctx.fillText(starLbl, sx + sr + 5, sy + 3);
    }

    renderedStars.push({ ...s, x: sx, y: sy });
  }
  ctx.globalAlpha = 1;

  function eclPt(rad, r) {
    const p = project3D(Math.cos(rad) * r, Math.sin(rad) * r, 0);
    return { x: cx + p.sx, y: cy + p.sy };
  }
  function strokeEclRing(r) {
    ctx.beginPath();
    const steps = 96;
    for (let k = 0; k <= steps; k++) {
      const pt = eclPt((k / steps) * Math.PI * 2, r);
      if (k === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();
  }

  // Faint ecliptic axes & outer compass dial
  ctx.strokeStyle = theme.compass;
  ctx.globalAlpha = theme.style === "flight" ? 0.09 : 0.06;
  ctx.lineWidth = 1;
  ctx.beginPath();
  const axW = eclPt(Math.PI, compR), axE = eclPt(0, compR);
  const axS = eclPt(-Math.PI / 2, compR), axN = eclPt(Math.PI / 2, compR);
  ctx.moveTo(axW.x, axW.y); ctx.lineTo(axE.x, axE.y);
  ctx.moveTo(axS.x, axS.y); ctx.lineTo(axN.x, axN.y);
  ctx.stroke();

  ctx.globalAlpha = 0.24;
  strokeEclRing(compR);

  if (theme.doubleRing) {
    ctx.globalAlpha = 0.14;
    ctx.lineWidth = 0.8;
    strokeEclRing(compR + 4);
  }

  for (let deg = 0; deg < 360; deg += 15) {
    const rad = deg * DEG2RAD;
    const isCard = deg % 90 === 0;
    const isMajor = deg % 30 === 0;
    const tickLen = isCard ? 7 : isMajor ? 4 : 2;
    ctx.globalAlpha = isCard ? 0.44 : isMajor ? 0.22 : 0.11;
    ctx.lineWidth = isCard ? 1.2 : 0.85;
    const p0 = eclPt(rad, compR - tickLen), p1 = eclPt(rad, compR);
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Non-emoji Unicode astronomical zodiac glyphs along real IAU boundaries (tappable)
  renderedZodiac = [];
  const zodiacFade = state.tiltDeg <= 72 ? 1.0 : Math.max(0, 1 - (state.tiltDeg - 72) / 16);
  if (state.showZodiac && zodiacFade > 0.02) {
    ctx.font = '13px "Apple Symbols", "STIXGeneral", "Times New Roman", serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let zi = 0; zi < ZODIAC_RING.length; zi++) {
      const z = ZODIAC_RING[zi];
      const nextZ = ZODIAC_RING[(zi + 1) % ZODIAC_RING.length];
      const isSelZ = state.selectedKind === "zodiac" && state.selectedId === z.abbr;

      if (isSelZ) {
        const spanDeg = normDeg(nextZ.start - z.start);
        const arcSteps = 24;
        ctx.fillStyle = theme.accent;
        ctx.globalAlpha = (theme.isLight ? 0.08 : 0.07) * zodiacFade;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        for (let k = 0; k <= arcSteps; k++) {
          const pt = eclPt((z.start + (k / arcSteps) * spanDeg) * DEG2RAD, compR);
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = theme.accent;
        ctx.globalAlpha = 0.32 * zodiacFade;
        ctx.lineWidth = 1;
        const rA = eclPt(z.start * DEG2RAD, compR), rB = eclPt(nextZ.start * DEG2RAD, compR);
        ctx.beginPath();
        ctx.moveTo(cx, cy); ctx.lineTo(rA.x, rA.y);
        ctx.moveTo(cx, cy); ctx.lineTo(rB.x, rB.y);
        ctx.stroke();

        ctx.globalAlpha = 0.88 * zodiacFade;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let k = 0; k <= arcSteps; k++) {
          const pt = eclPt((z.start + (k / arcSteps) * spanDeg) * DEG2RAD, compR);
          if (k === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      const bRad = z.start * DEG2RAD;
      ctx.strokeStyle = isSelZ ? theme.accent : theme.compass;
      ctx.globalAlpha = (isSelZ ? 0.85 : 0.24) * zodiacFade;
      ctx.lineWidth = 1;
      const bp0 = eclPt(bRad, compR), bp1 = eclPt(bRad, compR + 7);
      ctx.beginPath();
      ctx.moveTo(bp0.x, bp0.y);
      ctx.lineTo(bp1.x, bp1.y);
      ctx.stroke();

      const mRad = z.mid * DEG2RAD;
      const labelR = compR + (theme.doubleRing ? 18 : 16);
      const zp = eclPt(mRad, labelR);
      const zx = zp.x, zy = zp.y;

      if (isSelZ) {
        ctx.strokeStyle = theme.accent;
        ctx.globalAlpha = 0.78 * zodiacFade;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(zx, zy, 11, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = isSelZ ? theme.accent : theme.zodiac;
      ctx.globalAlpha = (isSelZ ? 1.0 : 0.65) * zodiacFade;
      ctx.fillText(z.glyph, zx, zy);
      renderedZodiac.push({ ...z, x: zx, y: zy });
    }
    ctx.globalAlpha = 1;
    ctx.textAlign = "start";
    ctx.textBaseline = "alphabetic";
  }
  // 12 IAU Zodiac constellation stick-figures (when toggled ON, or highlighted for tapped zodiac)
  for (const z of ZODIAC_RING) {
    const isSelZ = state.selectedKind === "zodiac" && state.selectedId === z.abbr;
    if (!state.showConstellations && !isSelZ) continue;
    const pat = ZODIAC_PATTERNS[z.abbr];
    if (!pat) continue;
    const pts = pat.stars.map(st => skyPoint(st.lonRad, st.latDeg));
    ctx.strokeStyle = isSelZ ? theme.accent : theme.zodiac;
    ctx.globalAlpha = isSelZ ? 0.62 : 0.19;
    ctx.lineWidth = isSelZ ? 1.15 : 0.75;
    ctx.beginPath();
    for (const [i, j] of pat.edges) {
      ctx.moveTo(pts[i].x, pts[i].y);
      ctx.lineTo(pts[j].x, pts[j].y);
    }
    ctx.stroke();

    ctx.fillStyle = isSelZ ? theme.accent : (theme.isLight ? "#2A241E" : theme.zodiac);
    ctx.globalAlpha = isSelZ ? 0.85 : 0.35;
    for (const pt of pts) {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, isSelZ ? 1.8 : 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;


  const planetList = state.view === "inner" ? PLANETS.slice(0, 4) : PLANETS;
  const isGeo = state.frame === "geo";
  const startR = maxR * (state.view === "inner" ? 0.25 : 0.16);
  const stepR = (maxR - startR) / (planetList.length - 1);
  const maxAU = state.view === "inner"
    ? (isGeo ? 2.65 : 1.68)
    : (state.showMinors ? (isGeo ? 42.0 : 41.0) : (isGeo ? 31.8 : 30.8));
  const pxPerAU = maxR / maxAU;
  const geoScale = (isGeo && state.orbitMode !== "true" && state.view === "inner") ? 0.62 : (isGeo && state.orbitMode !== "true" ? 0.76 : 1.0);

  const radialAnchors = planetList.map((p, i) => ({
    lnA: Math.log(p.a),
    px: (startR + i * stepR) * geoScale
  }));
  function auToCompressedPx(rAU) {
    const lnR = Math.log(Math.max(rAU, 1e-6));
    const last = radialAnchors.length - 1;
    if (lnR <= radialAnchors[0].lnA) {
      const slope = (radialAnchors[1].px - radialAnchors[0].px) / (radialAnchors[1].lnA - radialAnchors[0].lnA);
      return Math.max(2, radialAnchors[0].px + (lnR - radialAnchors[0].lnA) * slope);
    }
    if (lnR >= radialAnchors[last].lnA) {
      const slope = (radialAnchors[last].px - radialAnchors[last - 1].px) / (radialAnchors[last].lnA - radialAnchors[last - 1].lnA);
      const damp = planetList.length > 4 ? 0.45 : 1.0;
      return radialAnchors[last].px + (lnR - radialAnchors[last].lnA) * slope * damp;
    }
    for (let i = 0; i < last; i++) {
      if (lnR <= radialAnchors[i + 1].lnA) {
        const t = (lnR - radialAnchors[i].lnA) / (radialAnchors[i + 1].lnA - radialAnchors[i].lnA);
        return radialAnchors[i].px + t * (radialAnchors[i + 1].px - radialAnchors[i].px);
      }
    }
    return radialAnchors[last].px;
  }
  const radiusToPx = rAU => state.orbitMode === "true" ? rAU * pxPerAU : auToCompressedPx(rAU);

  function helioVecInteractive(body, idxIfPlanet, tMs) {
    const st = bodyPos(body, tMs);
    const aPx = radiusToPx(st.a);
    const drawR = state.orbitMode === "circular" ? aPx : radiusToPx(st.r);
    const u = bodyUnit3D(st.lonRad, body.id);
    return { ...st, aPx, drawR, x3: u.ux * drawR, y3: u.uy * drawR, z3: u.uz * drawR };
  }

  const earthIdx = planetList.findIndex(p => p.id === "earth");
  const earthRef = isGeo ? helioVecInteractive(PLANETS[2], earthIdx >= 0 ? earthIdx : 2, state.simTimeMs) : null;
  const sunX3 = isGeo ? -earthRef.x3 : 0;
  const sunY3 = isGeo ? -earthRef.y3 : 0;
  const sunZ3 = isGeo ? -earthRef.z3 : 0;
  const sunProj = project3D(sunX3, sunY3, sunZ3);
  const sunX = cx + sunProj.sx;
  const sunY = cy + sunProj.sy;

  if (state.view === "full") {
    const drift = (state.simTimeMs / 86400000) * 0.0022;
    ctx.fillStyle = theme.beltColor;
    for (const b of belt) {
      const a = b.angle + drift;
      const r = radiusToPx(b.au);
      const bp = project3D(sunX3 + Math.cos(a) * r, sunY3 + Math.sin(a) * r, sunZ3 + Math.sin(b.inc || 0) * r);
      ctx.globalAlpha = b.alpha;
      ctx.beginPath();
      ctx.arc(cx + bp.sx, cy + bp.sy, b.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  const activeMinors = state.showMinors
    ? (state.view === "inner" ? [] : MINOR_BODIES)
    : [];

  renderedBodies = [];
  renderedMoon = null;
  renderedSubMoons = [];
  const moon = moonPhase(state.simTimeMs);

  function computeVisualOrbit(body, idxIfPlanet) {
    const v = helioVecInteractive(body, idxIfPlanet, state.simTimeMs);
    const wx3 = sunX3 + v.x3, wy3 = sunY3 + v.y3, wz3 = sunZ3 + v.z3;
    const prj = project3D(wx3, wy3, wz3);
    const isSelected = state.selectedKind === "body" && state.selectedId === body.id;
    return { ...v, idxIfPlanet, wx3, wy3, wz3, x: cx + prj.sx, y: cy + prj.sy, depth: prj.depth, isSelected };
  }

  const planetStates = planetList.map((p, idx) => computeVisualOrbit(p, idx));
  const minorStates = activeMinors.map(m => computeVisualOrbit(m, -1));
  const allBodies = [...minorStates, ...planetStates];

  // Draw orbits & wakes (Tychonic orbits + true Ptolemaic epicycle trails in Geocentric mode)
  for (const rb of allBodies) {
    const isMinor = rb.p.kind === "minor";
    const isEarth = rb.p.id === "earth";
    const pCol = theme.isLight ? rb.p.lightColor : rb.p.color;
    if (state.showOrbits || rb.isSelected) {
      ctx.strokeStyle = rb.isSelected ? theme.accent : (isMinor ? theme.minorOrbit : theme.orbit);
      ctx.globalAlpha = rb.isSelected ? 0.90 : isMinor ? 0.14 : (isEarth ? theme.earthOrbitAlpha : theme.orbitAlpha);
      ctx.lineWidth = rb.isSelected ? 1.5 : isMinor ? 0.65 : (isEarth ? 1.0 : 0.85);
      if (isMinor && !rb.isSelected) ctx.setLineDash([3, 4]);
      const ox3 = (isGeo && isEarth) ? 0 : sunX3;
      const oy3 = (isGeo && isEarth) ? 0 : sunY3;
      const oz3 = (isGeo && isEarth) ? 0 : sunZ3;
      const orbWBar = (isGeo && isEarth) ? (rb.wBarRad + Math.PI) : rb.wBarRad;
      strokeBodyOrbit(cx, cy, ox3, oy3, oz3, rb.a, rb.aPx, rb.e, orbWBar, radiusToPx, rb.p.id, w, h);
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    }

    if (state.showTrails && !isMinor) {
      if (isGeo) {
        if (!isEarth) {
          const spanDays = rb.p.id === "mercury" ? 210 : rb.p.id === "venus" ? 580 : rb.p.id === "mars" ? 680 : 540;
          const segs = 56;
          let prevX = rb.x;
          let prevY = rb.y;
          for (let i = 1; i <= segs; i++) {
            const frac = i / segs;
            const tMs = state.simTimeMs - frac * spanDays * 86400000;
            const ev = helioVecInteractive(PLANETS[2], earthIdx >= 0 ? earthIdx : 2, tMs);
            const pv = helioVecInteractive(rb.p, rb.idxIfPlanet, tMs);
            const prj = project3D(pv.x3 - ev.x3, pv.y3 - ev.y3, pv.z3 - ev.z3);
            const nx = cx + prj.sx, ny = cy + prj.sy;
            ctx.strokeStyle = pCol;
            ctx.globalAlpha = (1 - frac) * (rb.isSelected ? 0.88 : (theme.isLight ? 0.44 : 0.54));
            ctx.lineWidth = (rb.isSelected ? 2.1 : 1.35) * (1 - frac * 0.55);
            ctx.beginPath();
            ctx.moveTo(prevX, prevY);
            ctx.lineTo(nx, ny);
            ctx.stroke();
            prevX = nx;
            prevY = ny;
          }
          ctx.globalAlpha = 1;
        }
      } else {
        const trailDeg = state.view === "inner" ? 60 : 46;
        const segs = 18;
        const isCirc = state.orbitMode === "circular";
        const pLat = rb.a * (1 - rb.e * rb.e);
        function evalTrailPt(ang) {
          const r = isCirc ? rb.aPx : radiusToPx(pLat / (1 + rb.e * Math.cos(ang - rb.wBarRad)));
          const u = bodyUnit3D(ang, rb.p.id);
          const pr = project3D(u.ux * r, u.uy * r, u.uz * r);
          return { x: cx + pr.sx, y: cy + pr.sy };
        }
        let prevAng = rb.lonRad;
        let prevPt = evalTrailPt(prevAng);
        for (let i = 0; i < segs; i++) {
          const t0 = i / segs;
          const t1 = (i + 1) / segs;
          const nextAng = (rb.lonDeg - t1 * trailDeg) * DEG2RAD;
          const nextPt = evalTrailPt(nextAng);
          ctx.strokeStyle = pCol;
          ctx.globalAlpha = (1 - t0) * (rb.isSelected ? 0.85 : (theme.isLight ? 0.42 : 0.50));
          ctx.lineWidth = (rb.isSelected ? 2.2 : 1.45) * (1 - t0 * 0.55);
          ctx.beginPath();
          const st = { drawing: false };
          strokeAdaptiveSegment(evalTrailPt, prevAng, nextAng, prevPt, nextPt, w, h, st, 10);
          if (st.drawing) ctx.stroke();
          prevAng = nextAng;
          prevPt = nextPt;
        }
        ctx.globalAlpha = 1;
      }
    }

    renderedBodies.push(rb);
  }

  const pulse = theme.isLight ? 1.0 : (1 + 0.03 * Math.sin(now * 0.0022));
  const useTrueSizes = state.orbitMode === "true" && state.trueSizes;
  const sunR = useTrueSizes
    ? Math.max(1.5, PHYS_RADIUS_AU.sun * pxPerAU)
    : (state.orbitMode === "true"
      ? Math.max(3.5, Math.min(14, pxPerAU * 0.14))
      : Math.max(6, maxR * (state.view === "inner" ? (isGeo ? 0.068 : 0.085) : (isGeo ? 0.054 : 0.066))));
  renderedSun = { x: sunX, y: sunY, r: Math.max(20, sunR * 1.8) };

  function drawSunBody() {
    const sunGrad = ctx.createRadialGradient(sunX, sunY, sunR * 0.15, sunX, sunY, sunR * 3.4 * pulse);
    sunGrad.addColorStop(0, theme.sunCore);
    sunGrad.addColorStop(0.28, theme.sunMid);
    sunGrad.addColorStop(0.55, theme.isLight ? "rgba(201, 126, 40, 0.22)" : "rgba(255, 174, 66, 0.30)");
    sunGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR * 3.4 * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = theme.sunCore;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR * 0.86, 0, Math.PI * 2);
    ctx.fill();

    if (state.selectedKind === "sun") {
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR + 8, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Draw minor bodies, planets & Sun depth-sorted back-to-front
  const zoomScale = Math.min(1.35, Math.max(0.85, Math.pow(state.zoom, 0.28)));
  const labelFont = theme.style === "atlas"
    ? 'italic 11.5px "Baskerville", Georgia, serif'
    : theme.style === "flight"
      ? '500 10px "SF Mono", Menlo, monospace'
      : '500 11px "Avenir Next", -apple-system, sans-serif';

  function drawSaturnRingHalf(rb, ringR, pCol, frontHalf) {
    if (ringR < 2.2) return;
    // True J2000 Saturn ring plane in ecliptic coords: inc = 28.05°, ascending node = 169.53°
    const inc = 28.05 * DEG2RAD, node = 169.53 * DEG2RAD;
    const cosN = Math.cos(node), sinN = Math.sin(node);
    const cosI = Math.cos(inc), sinI = Math.sin(inc);
    const e1x = cosN, e1y = sinN, e1z = 0;
    const e2x = -sinN * cosI, e2y = cosN * cosI, e2z = sinI;
    const dA = project3D(e1x, e1y, e1z).depth;
    const dB = project3D(e2x, e2y, e2z).depth;
    const phi = Math.atan2(dB, dA);
    const aStart = frontHalf ? (phi - Math.PI * 0.5) : (phi + Math.PI * 0.5);
    const aEnd = aStart + Math.PI;
    const steps = Math.max(32, Math.min(112, Math.ceil(ringR * 0.55)));
    function ringPt(a, r) {
      const ca = Math.cos(a), sa = Math.sin(a);
      const p = project3D(
        rb.wx3 + (ca * e1x + sa * e2x) * r,
        rb.wy3 + (ca * e1y + sa * e2y) * r,
        rb.wz3 + (ca * e1z + sa * e2z) * r
      );
      return { x: cx + p.sx, y: cy + p.sy };
    }
    ctx.save();
    if (ringR < 9.5) {
      ctx.strokeStyle = pCol;
      ctx.globalAlpha = 0.78;
      ctx.lineWidth = Math.max(1.1, ringR * 0.24);
      ctx.beginPath();
      for (let k = 0; k <= steps; k++) {
        const pt = ringPt(aStart + (k / steps) * (aEnd - aStart), ringR * 0.84);
        if (k === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
    } else {
      // Multi-band Saturn rings (C ring, bright B ring, Cassini Division gap, outer A ring)
      const bands = [
        [0.545, 0.673, theme.isLight ? 0.22 : 0.24],
        [0.673, 0.859, theme.isLight ? 0.72 : 0.78],
        [0.893, 1.000, theme.isLight ? 0.54 : 0.58]
      ];
      ctx.fillStyle = pCol;
      for (const [rInFrac, rOutFrac, alpha] of bands) {
        const rIn = ringR * rInFrac;
        const rOut = ringR * rOutFrac;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        for (let k = 0; k <= steps; k++) {
          const pt = ringPt(aStart + (k / steps) * (aEnd - aStart), rOut);
          if (k === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        for (let k = steps; k >= 0; k--) {
          const pt = ringPt(aStart + (k / steps) * (aEnd - aStart), rIn);
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function collectParentSubMoons(rb, pr) {
    if (state.orbitMode !== "true") return [];
    const moons = PLANET_MOONS.filter(m => m.parent === rb.p.id);
    const out = [];
    for (const m of moons) {
      const mOrb = m.aAU * pxPerAU;
      if (mOrb < pr + 3) continue;
      const isSelM = state.selectedKind === "submoon" && state.selectedId === m.id;
      const wRad = (m.wDeg || 0) * DEG2RAD;
      const incRad = (m.incDeg || 0) * DEG2RAD;
      const nodeRad = (m.nodeDeg || 0) * DEG2RAD;
      const e = m.e || 0;
      if (state.showOrbits || isSelM) {
        ctx.strokeStyle = isSelM ? theme.accent : theme.orbit;
        ctx.globalAlpha = isSelM ? 0.65 : 0.24;
        ctx.lineWidth = isSelM ? 1.0 : 0.65;
        ctx.beginPath();
        const steps = Math.max(64, Math.min(256, Math.ceil(Math.PI * 2 / Math.sqrt(1.2 / Math.max(20, mOrb)))));
        for (let k = 0; k <= steps; k++) {
          const E = (k / steps) * Math.PI * 2;
          const pt = projectOrbitalPointAU(m.aAU, e, E, wRad, incRad, nodeRad);
          const prj = project3D(rb.wx3 + pt.xAU * pxPerAU, rb.wy3 + pt.yAU * pxPerAU, rb.wz3 + pt.zAU * pxPerAU);
          if (k === 0) ctx.moveTo(cx + prj.sx, cy + prj.sy);
          else ctx.lineTo(cx + prj.sx, cy + prj.sy);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      const off = subMoonOffsetAU(m, state.simTimeMs);
      const mp = project3D(rb.wx3 + off.xAU * pxPerAU, rb.wy3 + off.yAU * pxPerAU, rb.wz3 + off.zAU * pxPerAU);
      const mr = useTrueSizes ? Math.max(1.0, m.physRadiusAU * pxPerAU) : (state.view === "inner" ? 2.0 : 1.7);
      const mx = cx + mp.sx, my = cy + mp.sy;
      renderedSubMoons.push({ m, x: mx, y: my, r: mr });
      out.push({ m, mx, my, mr, mOrb, isSelM, depth: mp.depth });
    }
    return out;
  }

  function drawSubMoonDot(item) {
    const { m, mx, my, mr, mOrb, isSelM } = item;
    if (isSelM) {
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.arc(mx, my, Math.max(mr + 4.5, 7), 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = isSelM ? theme.accent : (theme.isLight ? m.lightColor : m.color);
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fill();
    if ((state.labelMode !== "off" && mOrb >= 20) || isSelM) {
      ctx.font = '500 9.5px "Avenir Next", -apple-system, sans-serif';
      ctx.fillStyle = isSelM ? theme.accent : theme.textMuted;
      ctx.globalAlpha = isSelM ? 0.96 : 0.76;
      ctx.fillText(m.name, mx + mr + 4, my + 3);
      ctx.globalAlpha = 1;
    }
  }

  const renderQueue = [
    { kind: "sun", depth: sunProj.depth },
    ...renderedBodies.map(rb => ({ kind: "body", rb, depth: rb.depth }))
  ];
  renderQueue.sort((a, b) => a.depth - b.depth);

  for (const item of renderQueue) {
    if (item.kind === "sun") {
      drawSunBody();
      continue;
    }
    const rb = item.rb;
    const isMinor = rb.p.kind === "minor";
    const pCol = theme.isLight ? rb.p.lightColor : rb.p.color;
    const pr = useTrueSizes
      ? Math.max(1.2, (PHYS_RADIUS_AU[rb.p.id] || 0.000002) * pxPerAU)
      : (rb.p.radiusPx[state.view] * (isMinor ? 0.9 : 0.82) * zoomScale);

    const subMoons = collectParentSubMoons(rb, pr);
    for (const sm of subMoons) if (sm.depth < rb.depth) drawSubMoonDot(sm);

    if (rb.isSelected) {
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(rb.x, rb.y, Math.max(pr + 7, 9), 0, Math.PI * 2);
      ctx.stroke();
    }

    if (isMinor) {
      ctx.save();
      ctx.fillStyle = rb.isSelected ? theme.accent : pCol;
      ctx.globalAlpha = rb.isSelected ? 1.0 : 0.86;
      if (useTrueSizes) {
        ctx.beginPath();
        ctx.arc(rb.x, rb.y, pr, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.translate(rb.x, rb.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-pr, -pr, pr * 2, pr * 2);
      }
      ctx.restore();
      ctx.globalAlpha = 1;
      for (const sm of subMoons) if (sm.depth >= rb.depth) drawSubMoonDot(sm);

      if ((state.showMinorLabels && state.labelMode !== "off") || rb.isSelected) {
        const useSym = state.labelMode === "symbols";
        ctx.font = useSym ? '12px "Apple Symbols", "STIXGeneral", "Times New Roman", serif' : labelFont;
        ctx.fillStyle = rb.isSelected ? theme.accent : theme.textMuted;
        ctx.fillText(useSym ? rb.p.symbol : rb.p.name, rb.x + pr + 5, rb.y + 4);
      }
      continue;
    }

    if (!theme.isLight) {
      const pGrad = ctx.createRadialGradient(rb.x, rb.y, pr * 0.3, rb.x, rb.y, pr * 2.4);
      pGrad.addColorStop(0, rb.p.glow);
      pGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.arc(rb.x, rb.y, pr * 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    const ringRx = rb.p.hasRings ? (useTrueSizes ? (0.000914 * pxPerAU) : (pr * 2.25)) : 0;
    if (rb.p.hasRings) drawSaturnRingHalf(rb, ringRx, pCol, false);

    const useShaded = state.planetShading === "shaded" || (state.planetShading === "auto" && !theme.isLight);
    if (!useShaded) {
      ctx.fillStyle = pCol;
      ctx.beginPath();
      ctx.arc(rb.x, rb.y, pr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = theme.isLight ? "rgba(30, 26, 21, 0.35)" : "rgba(255, 255, 255, 0.22)";
      ctx.lineWidth = 0.8;
      ctx.stroke();
    } else {
      const toSun = Math.atan2(sunY - rb.y, sunX - rb.x);
      const litX = rb.x + Math.cos(toSun) * pr * 0.36;
      const litY = rb.y + Math.sin(toSun) * pr * 0.36;
      const bodyGrad = ctx.createRadialGradient(litX, litY, pr * 0.12, rb.x, rb.y, pr * 1.15);
      bodyGrad.addColorStop(0, "#ffffff");
      bodyGrad.addColorStop(0.28, pCol);
      bodyGrad.addColorStop(1, theme.isLight ? "rgba(28, 22, 16, 0.72)" : "#0d0f18");
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.arc(rb.x, rb.y, pr, 0, Math.PI * 2);
      ctx.fill();
      if (theme.isLight) {
        ctx.strokeStyle = "rgba(30, 26, 21, 0.22)";
        ctx.lineWidth = 0.65;
        ctx.stroke();
      }
    }

    if (rb.p.hasRings) drawSaturnRingHalf(rb, ringRx, pCol, true);

    const trueMoonPx = 0.00257 * pxPerAU;
    const showMoon = rb.p.id === "earth" && (state.orbitMode === "true" ? trueMoonPx >= pr + 3 : true);
    if (showMoon) {
      const moonSelected = state.selectedKind === "moon";
      let mx, my;
      if (state.orbitMode === "true") {
        const em = earthMoonOffsetAU(rb.lonRad, moon.angleRad, state.simTimeMs);
        if (state.showOrbits || moonSelected) {
          ctx.strokeStyle = moonSelected ? theme.accent : theme.orbit;
          ctx.globalAlpha = moonSelected ? 0.65 : 0.28;
          ctx.lineWidth = moonSelected ? 1.1 : 0.75;
          ctx.beginPath();
          const steps = Math.max(64, Math.min(256, Math.ceil(Math.PI * 2 / Math.sqrt(1.2 / Math.max(20, trueMoonPx)))));
          const cosN = Math.cos(em.nodeRad), sinN = Math.sin(em.nodeRad);
          const cosI = Math.cos(em.incRad), sinI = Math.sin(em.incRad);
          for (let k = 0; k <= steps; k++) {
            const th = (k / steps) * Math.PI * 2;
            const rAU = (em.a * (1 - em.e * em.e)) / (1 + em.e * Math.cos(th - em.wRad));
            const u = th - em.nodeRad;
            const xAU = rAU * (cosN * Math.cos(u) - sinN * Math.sin(u) * cosI);
            const yAU = rAU * (sinN * Math.cos(u) + cosN * Math.sin(u) * cosI);
            const zAU = rAU * (Math.sin(u) * sinI);
            const op = project3D(rb.wx3 + xAU * pxPerAU, rb.wy3 + yAU * pxPerAU, rb.wz3 + zAU * pxPerAU);
            if (k === 0) ctx.moveTo(cx + op.sx, cy + op.sy);
            else ctx.lineTo(cx + op.sx, cy + op.sy);
          }
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        const mp = project3D(rb.wx3 + em.xAU * pxPerAU, rb.wy3 + em.yAU * pxPerAU, rb.wz3 + em.zAU * pxPerAU);
        mx = cx + mp.sx; my = cy + mp.sy;
      } else {
        const mOrb = pr + (state.view === "inner" ? 10 : 5.5);
        if (state.showOrbits || moonSelected) {
          ctx.strokeStyle = moonSelected ? theme.accent : theme.orbit;
          ctx.globalAlpha = moonSelected ? 0.65 : 0.28;
          ctx.lineWidth = moonSelected ? 1.1 : 0.75;
          ctx.beginPath();
          const steps = Math.max(64, Math.min(256, Math.ceil(Math.PI * 2 / Math.sqrt(1.2 / Math.max(20, mOrb)))));
          for (let k = 0; k <= steps; k++) {
            const a = (k / steps) * Math.PI * 2;
            const op = project3D(rb.wx3 + Math.cos(a) * mOrb, rb.wy3 + Math.sin(a) * mOrb, rb.wz3);
            if (k === 0) ctx.moveTo(cx + op.sx, cy + op.sy);
            else ctx.lineTo(cx + op.sx, cy + op.sy);
          }
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        const mRad = rb.lonRad + Math.PI + moon.angleRad;
        const mp = project3D(rb.wx3 + Math.cos(mRad) * mOrb, rb.wy3 + Math.sin(mRad) * mOrb, rb.wz3);
        mx = cx + mp.sx; my = cy + mp.sy;
      }
      const mr = useTrueSizes ? Math.max(1.0, PHYS_RADIUS_AU.moon * pxPerAU) : (state.view === "inner" ? 2.3 : 1.7);
      renderedMoon = { x: mx, y: my, r: mr };
      if (moonSelected) {
        ctx.strokeStyle = theme.accent;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(mx, my, mr + 4.5, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = moonSelected ? theme.accent : theme.textPrimary;
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const sm of subMoons) if (sm.depth >= rb.depth) drawSubMoonDot(sm);

    if (state.labelMode !== "off" || rb.isSelected) {
      const hideCrowded = state.orbitMode === "true" && state.view === "full" && state.zoom < 3.2 && rb.a < 2.0 && !rb.isSelected;
      if (!hideCrowded) {
        const useSym = state.labelMode === "symbols";
        ctx.font = useSym ? '13px "Apple Symbols", "STIXGeneral", "Times New Roman", serif' : labelFont;
        ctx.fillStyle = rb.isSelected ? theme.accent : theme.textPrimary;
        ctx.globalAlpha = rb.isSelected ? 1.0 : 0.88;
        ctx.fillText(useSym ? rb.p.symbol : rb.p.name, rb.x + pr + (rb.p.hasRings ? 10 : 6), rb.y + 4);
        ctx.globalAlpha = 1;
      }
    }
  }

  if (now - lastHudSync > 100) {
    lastHudSync = now;
    const d = new Date(state.simTimeMs);
    const months = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
    dateText.textContent = months[d.getMonth()] + " " + String(d.getDate()).padStart(2, "0") + ", " + d.getFullYear();
    moonPctEl.textContent = moon.illumination + "%";
    moonPhaseEl.textContent = moon.name;
    moonLitPath.setAttribute("d", moonPhaseSVGPath(moon.ph));
    syncDatePicker();
    if (state.selectedId) updateInspector();
  }

  requestAnimationFrame(render);
}

requestAnimationFrame(render);
</script>
</body>
</html>`;
}

// ============================================================================
// 7. ENTRY POINT
// ============================================================================

async function main() {
  const opts = parseOptions();

  if (config.runsInWidget) {
    const widget = buildWidget(opts);
    Script.setWidget(widget);
    Script.complete();
  } else {
    const wv = new WebView();
    await wv.loadHTML(buildInteractiveHTML(opts));
    await wv.present(true);
    Script.complete();
  }
}

await main();
