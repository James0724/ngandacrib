# ── Stage 1: install dependencies ────────────────────────────────────────────
FROM node:20-alpine AS deps
WORKDIR /app
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json ./
RUN npm ci

# ── Stage 2: build ────────────────────────────────────────────────────────────
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# NEXT_PUBLIC_* vars are baked into the client bundle at build time.
# Pass them via --build-arg in CI (GitHub Actions) or docker build.
ARG NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
ENV NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=$NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
# GitHub Actions runners have ~7 GB RAM — 2 GB is fine there.
# Do NOT build on the VPS directly; use the pre-built image instead.
ENV NODE_OPTIONS="--max-old-space-size=2048"
RUN npm run build

# ── Stage 3: production runner ────────────────────────────────────────────────
FROM node:20-alpine AS runner
WORKDIR /app

RUN apk add --no-cache libc6-compat

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Non-root user for security
RUN addgroup -S nganda && adduser -S nganda -G nganda

# Standalone output only — no node_modules copy needed
COPY --from=builder --chown=nganda:nganda /app/public ./public
COPY --from=builder --chown=nganda:nganda /app/.next/standalone ./
COPY --from=builder --chown=nganda:nganda /app/.next/static ./.next/static

USER nganda

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
