/**
 * Middleware konfigurasi multer untuk menerima file melalui memory storage.
 * Menggunakan memoryStorage sehingga file tersedia sebagai Buffer di req.file.
 */
const multer = require('multer');

// Penyimpanan di memory agar file dapat diproses langsung dari buffer
const storage = multer.memoryStorage();

// Ekspor instance multer yang dapat digunakan seperti `upload.single('file')`
const upload = multer({ storage });

module.exports = upload;
