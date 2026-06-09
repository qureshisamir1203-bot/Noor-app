/**
 * @ummah/schemas
 *
 * Shared Zod schemas + inferred TypeScript types, consumed by both the API
 * (apps/api) and the clients (apps/web, apps/mobile). This guarantees a single
 * contract between front-end and back-end (§8.7 of the master doc).
 *
 * Phase 1 scaffold: only the foundational role enum + a health-check contract
 * are defined here. Domain schemas (auth, masjid, donation, …) are added by
 * their respective later phases.
 */
import { z } from 'zod'

/** Canonical 4-tier role hierarchy (FR-R-01). */
export const RoleSchema = z.enum(['namazi', 'masjid_molana', 'markaz_admin', 'state_pro_admin'])
export type Role = z.infer<typeof RoleSchema>

/** Standard API error envelope (§7 conventions). */
export const ApiErrorSchema = z.object({
  ok: z.literal(false),
  code: z.string(),
  message: z.string(),
  details: z.unknown().optional(),
})
export type ApiError = z.infer<typeof ApiErrorSchema>

/** Health-check response contract (used to validate Phase 1 wiring). */
export const HealthResponseSchema = z.object({
  ok: z.literal(true),
  service: z.string(),
  version: z.string(),
  timestamp: z.string(),
})
export type HealthResponse = z.infer<typeof HealthResponseSchema>

export { z }
