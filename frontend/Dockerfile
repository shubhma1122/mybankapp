# frontend/Dockerfile
FROM node:18

WORKDIR /app

COPY app/ .

# Serve with a static server
RUN npm install -g serve 
CMD ["serve", "-s", ".", "-l", "4430"]