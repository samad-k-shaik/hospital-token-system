# Frontend image: Node + Vite dev server. Used by docker-compose.yml (service "frontend").
# Needs package.json, which FE-1 (#11) creates.
FROM node:20-alpine

WORKDIR /app

# Install packages first, so Docker can reuse this layer when only code changes.
COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

COPY . .

EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]
