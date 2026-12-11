# syntax=docker/dockerfile:1

# Production image of the Met Club site: Vite builds the SPA with
# .env.production (VITE_API_URL is baked in at build time) and an unprivileged
# nginx serves it on port 8080. The host's nginx terminates TLS in front.

# ---- build ----
FROM node:24-bookworm-slim AS build
WORKDIR /app
# Same pnpm as the old server build; the lockfile is installed as is.
RUN corepack enable && corepack prepare pnpm@12.29.0 --activate
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm run build

# ---- runtime ----
FROM nginxinc/nginx-unprivileged:1.29-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=3 \
    CMD wget -q -O /dev/null http://127.0.0.1:8080/ || exit 1
