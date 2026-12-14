# Simple Node.js API

Aplikasi REST API sederhana berbasis Node.js dan Express.

## Cara Menjalankan di Lokal

1. Install dependensi:
   ```bash
   npm install
   ```
2. Jalankan server:
   ```bash
   npm start
   ```
3. Buka browser atau gunakan `curl` ke `http://localhost:3000`.

## Cara Menjalankan dengan Docker

### Docker Compose (disarankan)

```bash
docker compose up -d --build
docker container ls -a
curl http://localhost:3000/health
docker compose logs -f
docker compose down
```

### Docker biasa

```bash
docker build -t simple-node-api .
docker run -d --name simple-node-api -p 3000:3000 simple-node-api
```
