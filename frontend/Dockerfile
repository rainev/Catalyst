# Development image for the Vite dev server (hot-reload).
FROM node:22-alpine

WORKDIR /app

# Install deps first so this layer is cached unless package files change.
COPY package.json package-lock.json ./
RUN npm ci

# Source is bind-mounted in dev (see docker-compose.yml), so nothing else to copy.
EXPOSE 5173

CMD ["npm", "run", "dev"]
