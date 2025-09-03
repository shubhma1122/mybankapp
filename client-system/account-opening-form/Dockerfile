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

# Copy the .env file to final image (if needed at runtime)
COPY --from=builder /app/.env .  

# Install serve to serve the frontend
RUN npm install -g serve

EXPOSE 4502
CMD ["serve", "-s", ".", "-l", "4431"]
