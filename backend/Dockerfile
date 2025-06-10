FROM node:22.15.1

WORKDIR /app

# Copy dependency manifests from root directory
COPY package*.json ./
RUN npm install

# Copy all obfuscated source code from app/ directory
COPY app/ .

# Copy the updated package.json again to overwrite
COPY package.json ./

RUN npm --version && node --version

CMD ["npm", "run", "start:prod"]