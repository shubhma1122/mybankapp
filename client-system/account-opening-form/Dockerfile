# Stage 1: Build
FROM node:latest AS builder

WORKDIR /app
# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy all source code (including .env if present)
COPY . .    
RUN npm run build

# Stage 2: Final runtime image
FROM node:latest

WORKDIR /app

# Copy built assets from builder stage
COPY --from=builder /app/build ./ 

# Copy .env if you really need it inside the runtime container
COPY --from=builder /app/.env .  

RUN npm install -g serve

EXPOSE 4431
CMD ["serve", "-s", ".", "-l", "4431"]
