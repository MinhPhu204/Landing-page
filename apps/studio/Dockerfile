FROM node:22-slim AS base

RUN corepack enable && corepack prepare pnpm@9.15.9 --activate

WORKDIR /app

FROM base AS deps

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/studio/package.json ./apps/studio/package.json

RUN pnpm install --frozen-lockfile --filter @workspace/studio

FROM base AS builder

ARG SANITY_STUDIO_PROJECT_ID
ARG SANITY_STUDIO_DATASET
ARG SANITY_STUDIO_TITLE
ENV SANITY_STUDIO_PROJECT_ID=${SANITY_STUDIO_PROJECT_ID}
ENV SANITY_STUDIO_DATASET=${SANITY_STUDIO_DATASET}
ENV SANITY_STUDIO_TITLE=${SANITY_STUDIO_TITLE}

COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/studio/node_modules ./apps/studio/node_modules

COPY apps/studio ./apps/studio

RUN pnpm --filter @workspace/studio run build

FROM base AS runner

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/studio ./apps/studio

WORKDIR /app/apps/studio

EXPOSE 3333

CMD ["pnpm", "exec", "sanity", "start", "--host", "0.0.0.0", "--port", "3333"]
