# Ummah Connect (Noor App — Phases 4–6)

Hierarchical Islamic community platform. **pnpm monorepo.**

## Status — Phase 1 ✅ Complete
Per `MASTER_PRO_APP_DEVELOPMENT.md` (strict linear roadmap). Next pending: **Phase 2 — Design System**.

## Structure
```
apps/web              Hono + Cloudflare Pages (runnable, deployable)
apps/api              Fastify API — /api/v1/health + smoke test
apps/mobile           Nusuk (React Native/Expo) placeholder — type-checks
packages/schemas      Shared Zod schemas (Role, ApiError, HealthResponse)
packages/design-tokens  Nusuk × Ummah Connect tokens + :root CSS
.github/workflows/ci.yml  CI: lint · format · type-check · test · build
```

## Commands (run from repo root)
- `pnpm install` — install all workspaces
- `pnpm dev` — boot web + api in parallel
- `pnpm build` / `pnpm lint` / `pnpm type-check` / `pnpm test` / `pnpm format:check`

## Preview
- Web (sandbox): https://3000-i59934quj8d9t3ztryasz-18e660f9.sandbox.novita.ai
- API health: `GET http://localhost:4000/api/v1/health`

## Notes
- `apps/web` wrangler pinned to `^3.114` for Node 20 (wrangler v4 needs Node 22).
- Stack: pnpm · TypeScript · Hono · Fastify · Zod · ESLint · Prettier.
- **Last Updated:** 2026-06-09
