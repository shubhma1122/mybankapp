# backend/Dockerfile
FROM node:22.15.1

WORKDIR /app

# Copy dependency manifests and install dependencies
COPY package*.json ./
RUN npm install

# Copy all source code
COPY app/ .

# Start the app
CMD ["npm", "run", "start:prod", "8003"]
