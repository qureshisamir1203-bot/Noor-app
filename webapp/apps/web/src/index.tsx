import { Hono } from 'hono'
import { renderer } from './renderer'
import { colors } from '@ummah/design-tokens'
import { RoleSchema } from '@ummah/schemas'

const app = new Hono()

app.use(renderer)

app.get('/', (c) => {
  // Phase 1 wiring proof: both shared workspace packages resolve at build time.
  const roles = RoleSchema.options
  return c.render(
    <main id="landing">
      <section id="hero-section" style={`border-color:${colors.gold}`}>
        <h1>Ummah Connect</h1>
        <p>Phase 1 — Project Setup &amp; Foundations ✅</p>
        <p>
          Monorepo scaffolded. Shared <code>@ummah/design-tokens</code> and{' '}
          <code>@ummah/schemas</code> are linked.
        </p>
        <ul id="role-list">
          {roles.map((role) => (
            <li>{role}</li>
          ))}
        </ul>
      </section>
    </main>
  )
})

export default app
