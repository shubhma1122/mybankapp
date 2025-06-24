# account-opening-form/Dockerfile
FROM node:18

WORKDIR /app

COPY build/ .

RUN npm install -g serve


CMD ["serve", "-s", ".", "-l", "4431"]
