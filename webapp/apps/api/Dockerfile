# Ummah Connect API — production container (§5.7 deployment architecture).
# Multi-stage build from the monorepo root context.
FROM node:20-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.9 --activate
WORKDIR /repo

# --- deps ---
FROM base AS deps
COPY pnpm-workspace.yaml package.json ./
COPY packages/schemas/package.json packages/schemas/package.json
COPY apps/api/package.json apps/api/package.json
RUN pnpm install --filter @ummah/api... --frozen-lockfile || pnpm install --filter @ummah/api...

# --- build ---
FROM deps AS build
COPY . .
RUN pnpm --filter @ummah/schemas... --filter @ummah/api run build

# --- runtime ---
FROM node:20-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /repo/apps/api/dist ./dist
COPY --from=build /repo/node_modules ./node_modules
COPY --from=build /repo/apps/api/node_modules ./node_modules
EXPOSE 4000
CMD ["node", "dist/server.js"]
