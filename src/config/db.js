/**
 * Konfigurasi koneksi ke RDS MySQL menggunakan mysql2/promise.
 * File ini membuat pool koneksi yang dapat digunakan oleh aplikasi
 * dan menyertakan fungsi untuk menginisialisasi tabel `files` jika belum ada.
 */
const mysql = require('mysql2/promise');

// Buat pool koneksi menggunakan variabel lingkungan dari .env
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || '',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

/**
 * Fungsi untuk menginisialisasi struktur database yang dibutuhkan.
 * Fungsi ini membuat tabel `files` jika belum ada.
 * Skema tabel:
 * - id INT AUTO_INCREMENT PRIMARY KEY
 * - file_name VARCHAR(255)
 * - file_url VARCHAR(255)
 * - file_size VARCHAR(50)
 * - upload_date DATETIME
 */
async function initializeDatabase() {
  const createTableSQL = `
    CREATE TABLE IF NOT EXISTS files (
      id INT AUTO_INCREMENT PRIMARY KEY,
      file_name VARCHAR(255),
      file_url VARCHAR(255),
      file_size VARCHAR(50),
      upload_date DATETIME
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `;

  // Dapatkan koneksi dari pool dan jalankan query pembuatan tabel
  const connection = await pool.getConnection();
  try {
    await connection.query(createTableSQL);
  } finally {
    // Pastikan koneksi dikembalikan ke pool
    connection.release();
  }
}

// Export pool dan fungsi inisialisasi sehingga dapat digunakan di bagian lain aplikasi
module.exports = {
  pool,
  initializeDatabase,
};
