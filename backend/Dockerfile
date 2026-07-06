# Development image for the Express API (hot-reload via tsx watch).
FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install

# Source is bind-mounted in dev (see docker-compose.yml).
EXPOSE 3000

CMD ["npm", "run", "dev"]
