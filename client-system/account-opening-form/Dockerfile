# Stage 1: Build
FROM node:latest AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Stage 2: Final runtime image
FROM node:latest

WORKDIR /app

# Copy built assets from the builder stage
# Change 'dist' to 'build' if that's your actual output folder
COPY --from=builder /app/build ./ 

# Serve the frontend
RUN npm install -g serve

EXPOSE 4502
CMD ["serve", "-s", ".", "-l", "4431"]
