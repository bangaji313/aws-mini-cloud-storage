require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Health-Check Route ────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Mini Cloud Storage API is running',
    timestamp: new Date().toISOString(),
  });
});

// ── Mount API routes ──────────────────────────────────────────────────────────
// Sajikan file statis dari folder public
app.use(express.static(path.join(__dirname, '../public')));

// Root route mengarahkan ke index.html di folder public
app.get('/', (req, res) => res.sendFile(path.join(__dirname, '../public/index.html')));

const fileRoutes = require('./routes/fileRoutes');
app.use('/api/files', fileRoutes);

// ── Inisialisasi database dan mulai server ────────────────────────────────────
const { initializeDatabase } = require('./config/db');

const PORT = process.env.PORT || 3000;

// Inisialisasi tabel sebelum mendengarkan port
(async () => {
  try {
    await initializeDatabase();
    app.listen(PORT, () => {
      console.log(`🚀  Server running on http://localhost:${PORT}`);
      console.log(`📋  Health check → http://localhost:${PORT}/api/health`);
    });
  } catch (err) {
    console.error('Gagal menginisialisasi database:', err);
    process.exit(1);
  }
})();

module.exports = app;
