# Stage 1: Build
FROM node:latest AS builder

WORKDIR /app
# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy source code and .env file
COPY . .
COPY .env .    
RUN npm run build

# Stage 2: Final runtime image
FROM node:latest

WORKDIR /app

# Copy built assets from builder stage
COPY --from=builder /app/build ./ 

# Install serve to serve the frontend
RUN npm install -g serve

EXPOSE 4431
# .env must be injected at runtime
CMD ["serve", "-s", ".", "-l", "4431"]
