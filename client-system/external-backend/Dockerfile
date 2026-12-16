FROM node:20-alpine
WORKDIR /app

# Install build dependencies for sqlite3
RUN apk add --no-cache python3 make g++

# Copy package files first
COPY package*.json ./

# Install dependencies and rebuild sqlite3 for the container architecture
RUN npm install && npm rebuild sqlite3 

# Copy source code (excluding node_modules via .dockerignore)
COPY . .

# Expose port
EXPOSE 5420

# .env must be injected at runtime
CMD sh -c "node init-db.js && node index.js"
