# ---------- Stage 1: Builder ----------
FROM node:22.15.1 AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

# Copy all source code (including drizzle.config.ts)
COPY . .

# Build + obfuscate
RUN npm run build:prod

# ---------- Stage 2: Production Runtime ----------
FROM node:22.15.1-slim AS runner

WORKDIR /app
RUN mkdir -p logs

# Copy obfuscated code
COPY --from=builder /app/dist-obf ./
COPY --from=builder /app/package*.json ./

RUN npm install --omit=dev

ENV NODE_ENV=production
EXPOSE 4430

# .env must be injected at runtime via docker-compose or ECS task definition
CMD ["npm", "run", "start:prod"]
