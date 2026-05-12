# syntax=docker/dockerfile:1
FROM node:22-alpine AS builder
WORKDIR /app

RUN corepack enable && corepack prepare pnpm@10.4.1 --activate

COPY package.json pnpm-lock.yaml ./
COPY patches/ patches/
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

# ---- runtime ----
FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./

RUN corepack enable && corepack prepare pnpm@10.4.1 --activate && \
    pnpm install --prod --frozen-lockfile --ignore-scripts 2>/dev/null || \
    npm install --omit=dev --ignore-scripts 2>/dev/null || true

EXPOSE 3000
CMD ["node", "dist/index.js"]
