FROM node:20-alpine

ENV NODE_ENV=production
WORKDIR /app

# Install dependensi dulu supaya layer ter-cache
COPY package*.json ./
RUN npm install --omit=dev && npm cache clean --force

COPY index.js ./

# Jalankan sebagai user non-root
USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/health || exit 1

CMD ["node", "index.js"]
