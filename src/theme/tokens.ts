/**
 * Design tokens (2017: JS objects; 2019 we moved to
 * CSS custom properties generated from these).
 *
 * Naming: color-<role>-<shade>, space-<n>,
 * radius-<n>.
 */

export const color = {
  brand: {
    50: "#eef4ff",
    100: "#d9e6ff",
    500: "#3366cc",
    600: "#2a55ad",
    700: "#22448c",
  },
  neutral: {
    0: "#ffffff",
    100: "#f5f6f8",
    300: "#d0d4da",
    500: "#6b7280",
    700: "#3b4048",
    900: "#1f2328",
  },
  danger: { 500: "#cc3344" },
  ok: { 500: "#2f9e44" },
} as const;

export const space = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 24,
  6: 32,
} as const;

export const radius = {
  sm: 4,
  md: 8,
  lg: 16,
} as const;

export const font = {
  family:
    '-apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  size: { sm: 13, md: 15, lg: 18, xl: 24 },
} as const;
