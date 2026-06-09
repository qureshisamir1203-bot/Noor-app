/**
 * @ummah/design-tokens
 *
 * Canonical design tokens for the "Nusuk × Ummah Connect" design language.
 * Source of truth: 02_DESIGN_SYSTEM.md.
 *
 * These TypeScript objects are consumed by:
 *  - apps/web   (Tailwind config / CSS variables)
 *  - apps/mobile (React Native StyleSheet objects)
 *
 * NOTE (Phase 1): Only the token *structure* is scaffolded here. The full
 * component-level values are finalized in Phase 2 (Design System Implementation).
 */

export const colors = {
  gold: '#C9A24B',
  emerald: '#0E5C4A',
  ink: '#0B0B0C',
  paper: '#FBF9F4',
  white: '#FFFFFF',
} as const

export const spacing = {
  s1: 4,
  s2: 8,
  s3: 12,
  s4: 16,
  s6: 24,
  s8: 32,
  s12: 48,
  s16: 64,
  s20: 80,
} as const

export const radius = {
  sm: 8,
  md: 12,
  lg: 20,
  pill: 999,
} as const

export const shadow = {
  card: '0 8px 24px rgba(11, 11, 12, 0.08)',
  float: '0 12px 40px rgba(11, 11, 12, 0.12)',
} as const

export const motion = {
  buttonPress: 100,
  dialog: 220,
  bottomSheet: 280,
} as const

export const fonts = {
  ui: 'Syne',
  serif: 'Amiri',
  mono: 'JetBrains Mono',
} as const

export const tokens = { colors, spacing, radius, shadow, motion, fonts } as const

export type Tokens = typeof tokens
