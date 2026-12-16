# Stage 1: Build
FROM node:24-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

ARG REACT_APP_BASE_URL
ARG REACT_APP_API_KEY
RUN npm run build

# Stage 2: Runtime
FROM node:24-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/build ./
EXPOSE 4431
CMD ["serve", "-s", ".", "-l", "4431"]