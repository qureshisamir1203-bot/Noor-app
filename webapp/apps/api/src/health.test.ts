/** Smoke test: the health endpoint responds with the shared contract. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HealthResponseSchema } from '@ummah/schemas'
import { buildApp } from './app.js'

test('GET /api/v1/health returns a valid HealthResponse', async () => {
  const app = await buildApp()
  const res = await app.inject({ method: 'GET', url: '/api/v1/health' })

  assert.equal(res.statusCode, 200)
  const body = res.json()
  // Validates the response against the shared Zod schema.
  const parsed = HealthResponseSchema.parse(body)
  assert.equal(parsed.ok, true)
  assert.equal(parsed.service, 'ummah-connect-api')

  await app.close()
})
