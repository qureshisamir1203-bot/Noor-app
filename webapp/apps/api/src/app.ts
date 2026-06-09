/**
 * Ummah Connect API — Fastify application factory.
 *
 * Phase 1 scaffold: a runnable, empty-but-healthy Fastify app with security
 * middleware (helmet, cors) and a versioned health endpoint under /api/v1.
 * Domain modules (auth, masjids, donations, …) are registered by later phases
 * via `app.register(...)`.
 */
import Fastify, { type FastifyInstance } from 'fastify'
import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import { type HealthResponse } from '@ummah/schemas'

export const API_VERSION = '1.0.0'

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({
    logger: {
      level: process.env.LOG_LEVEL ?? 'info',
    },
  })

  await app.register(helmet)
  await app.register(cors, { origin: true })

  // Versioned API surface (§5.4 — REST under /api/v1/*).
  app.get('/api/v1/health', async (): Promise<HealthResponse> => {
    return {
      ok: true,
      service: 'ummah-connect-api',
      version: API_VERSION,
      timestamp: new Date().toISOString(),
    }
  })

  return app
}
