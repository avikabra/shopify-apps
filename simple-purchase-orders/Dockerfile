FROM node:24-slim AS base
WORKDIR /app

# Install backend deps (devDeps needed for the build; pruned before runtime)
COPY package.json package-lock.json* ./
RUN npm ci --no-audit --no-fund

# Build the embedded frontend
COPY web/package.json web/package-lock.json* ./web/
RUN cd web && npm ci --no-audit --no-fund
COPY web ./web
RUN cd web && npm run build

# Backend sources + prisma
COPY tsconfig.json ./
COPY prisma ./prisma/
COPY src ./src
COPY data ./data
COPY media ./media

# Binary media (screencast) is stored in the repo as base64 text chunks
# (media-b64/) because the GitHub sync path is text-only. Reassemble here.
COPY media-b64 ./media-b64
RUN for p in media-b64/*.b64.000; do n=$(basename "$p" | sed 's/\.b64\.000$//'); cat media-b64/$n.b64.* | base64 -d > media/$n; done

RUN npx prisma generate

# Compile backend (prisma generate + tsc -> dist/)
RUN npm run build

# Drop devDependencies for the slimmer runtime image
RUN npm prune --omit=dev --no-audit --no-fund
ENV NODE_ENV=production

EXPOSE 3000
CMD ["sh", "-c", "npx prisma db push --accept-data-loss && node dist/index.js"]
