FROM node:24.24.0-alpine3.25 AS tools
WORKDIR /app
RUN apk upgrade --no-cache \
    && npm install --global corepack@0.37.0 \
    && corepack enable

FROM tools AS deps
RUN apk add --no-cache libc6-compat
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

FROM deps AS builder
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
ENV SHARP_IGNORE_GLOBAL_LIBVIPS=1

RUN pnpm build

# Production image, copy all the files and run next
FROM alpine:3.25 AS runner
WORKDIR /app
RUN apk upgrade --no-cache \
    && apk add --no-cache ca-certificates libstdc++
COPY --from=tools /usr/local/bin/node /usr/local/bin/node

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Create necessary directories with proper permissions
RUN mkdir -p .next
RUN chown nextjs:nodejs .next

# Copy the public directory (will be created if it doesn't exist)
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Automatically leverage output traces to reduce image size
# https://nextjs.org/docs/advanced-features/output-file-tracing
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
