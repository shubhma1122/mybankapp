# frontend/Dockerfile
FROM node:18

WORKDIR /app

COPY build/ .

# Serve with a static server
RUN npm install -g serve 
CMD ["serve", "-s", ".", "-l", "3000"]

