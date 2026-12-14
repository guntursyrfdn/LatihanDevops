const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Endpoint utama
app.get('/', (req, res) => {
  res.json({
    message: 'Halo! Aplikasi Node.js sederhana berjalan dengan baik.',
    timestamp: new Date().toISOString()
  });
});

// Endpoint untuk health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP' });
});

app.listen(PORT, () => {
  console.log(`Server berjalan pada port ${PORT}`);
});

// Endpoint versi
app.get('/version', (req, res) => {
  res.json({ version: '1.1.0' });
});
