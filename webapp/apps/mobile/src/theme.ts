/**
 * Nusuk mobile theme — Phase 1 placeholder.
 *
 * The React Native component library + Expo entrypoint are implemented in
 * Phase 2 (Design System) and Phase 3 (Auth screens). For Phase 1 we only
 * prove that the mobile workspace links the shared token package and
 * type-checks cleanly.
 */
import { colors, spacing, radius, fonts, type Tokens } from '@ummah/design-tokens'
import { RoleSchema, type Role } from '@ummah/schemas'

export const theme = {
  colors,
  spacing,
  radius,
  fonts,
} satisfies Pick<Tokens, 'colors' | 'spacing' | 'radius' | 'fonts'>

/** Default role assigned to a freshly registered user (FR-A-02). */
export const DEFAULT_ROLE: Role = RoleSchema.enum.namazi
