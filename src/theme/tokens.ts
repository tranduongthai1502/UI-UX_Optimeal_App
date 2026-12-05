export const colors = {
  // Brand
  primary: "#146C43",
  primaryDark: "#0F5132",
  primaryLight: "#E6F4EA",
  primarySoft: "#D1E7DD",

  // Accents & Status
  accentOrange: "#F59E0B",
  warningBg: "#FEF3C7",
  warningText: "#B45309",
  urgent: "#EA580C",
  danger: "#DC2626",
  dangerBg: "#FEE2E2",
  info: "#0284C7",
  infoBg: "#E0F2FE",

  // Surfaces & Backgrounds
  background: "#F6F8F7",
  surface: "#FFFFFF",
  surfaceMuted: "#F1F5F9",

  // Text
  textPrimary: "#111827",
  textSecondary: "#4B5563",
  textMuted: "#9CA3AF",
  textInverse: "#FFFFFF",

  // Borders
  border: "#E5E7EB",
  borderFocus: "#146C43",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const typography = {
  h1: { fontSize: 24, fontWeight: "700" as const, lineHeight: 32 },
  h2: { fontSize: 18, fontWeight: "700" as const, lineHeight: 26 },
  h3: { fontSize: 16, fontWeight: "600" as const, lineHeight: 22 },
  body: { fontSize: 14, fontWeight: "400" as const, lineHeight: 20 },
  bodyMedium: { fontSize: 14, fontWeight: "600" as const, lineHeight: 20 },
  caption: { fontSize: 12, fontWeight: "500" as const, lineHeight: 16 },
  overline: {
    fontSize: 11,
    fontWeight: "700" as const,
    lineHeight: 14,
    letterSpacing: 0.5,
    textTransform: "uppercase" as const,
  },
};

export const shadows = {
  card: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  floating: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 5,
  },
} as const;

export const theme = { colors, spacing, radius, typography, shadows };
export type AppTheme = typeof theme;
