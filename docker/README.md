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
