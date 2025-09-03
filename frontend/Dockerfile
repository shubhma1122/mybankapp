    # ---------- Stage 1: Build & Obfuscate ----------
    FROM node:18-alpine AS builder

    WORKDIR /app

    # Copy package files and install dependencies
    COPY package*.json ./
    RUN npm ci

    # Copy all source and build
    COPY . .
    RUN npm run build

    # Install obfuscator + cpx (build-time only)
    RUN npm install -g javascript-obfuscator cpx

    # Create dist folder
    RUN mkdir -p dist

    # Copy everything EXCEPT JS files into dist
    RUN cpx "build/**/!(*.js)" dist

    # Obfuscate only JS files and put them in dist/static/js
    RUN javascript-obfuscator build/static/js --output dist/static/js

    # ---------- Stage 2: Runtime ----------
    FROM node:18-alpine AS runner

    WORKDIR /app

    # Install serve globally
    RUN npm install -g serve

    # Copy obfuscated dist folder from builder
    COPY --from=builder /app/dist ./dist

    # Expose port
    EXPOSE 4432

    # Serve obfuscated build
    CMD ["serve", "-s", "dist", "-l", "4432"]
