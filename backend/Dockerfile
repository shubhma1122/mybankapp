# ---------- Stage 1: Builder ----------
FROM node:22.15.1 AS builder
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
# Copy .env file
COPY .env ./
COPY . .
RUN npm run build


# ---------- Stage 2: Production Runtime ----------
FROM node:22.15.1-slim AS runner

WORKDIR /app

RUN mkdir -p logs

COPY --from=builder /app/dist ./
COPY --from=builder /app/package*.json ./

RUN npm install --omit=dev

ENV NODE_ENV=production
EXPOSE 4430
RUN npm install --omit=dev

ENV NODE_ENV=production
EXPOSE 4430

CMD ["npm", "run", "start:prod"]

