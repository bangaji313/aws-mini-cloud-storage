/**
 * Controller untuk operasi file: upload, list, download (redirect), delete.
 * Menggunakan S3Client dari AWS SDK v3 dan pool MySQL dari mysql2/promise.
 */
const { PutObjectCommand, DeleteObjectCommand } = require('@aws-sdk/client-s3');
const s3Client = require('../config/s3');
const { pool } = require('../config/db');

/**
 * Upload file ke S3 dan simpan metadata ke tabel `files`.
 * Bahasa komentar: Bahasa Indonesia yang eksplisit.
 */
async function uploadFile(req, res) {
  try {
    // Pastikan multer telah menempatkan file di req.file
    if (!req.file) {
      return res.status(400).json({ message: 'Tidak ada file yang diunggah.' });
    }

    // Buat nama file unik menggunakan timestamp dan nama asli (tanpa spasi)
    const originalName = req.file.originalname || 'file';
    const key = `${Date.now()}-${originalName.replace(/\s+/g, '_')}`;

    const bucket = process.env.AWS_BUCKET_NAME;
    if (!bucket) {
      return res.status(500).json({ message: 'AWS_BUCKET_NAME belum dikonfigurasi.' });
    }

    // Siapkan parameter untuk PutObjectCommand
    const putParams = {
      Bucket: bucket,
      Key: key,
      Body: req.file.buffer,
      ContentType: req.file.mimetype,
      //ACL: 'public-read',
    };

    // Upload ke S3
    await s3Client.send(new PutObjectCommand(putParams));

    // Buat URL publik (virtual-hosted style jika region tersedia)
    const region = process.env.AWS_REGION;
    const fileUrl = region
      ? `https://${bucket}.s3.${region}.amazonaws.com/${key}`
      : `https://${bucket}.s3.amazonaws.com/${key}`;

    // Simpan metadata ke database
    const uploadDate = new Date();
    const fileSize = String(req.file.size || 0);
    const insertSql = 'INSERT INTO files (file_name, file_url, file_size, upload_date) VALUES (?, ?, ?, ?)';
    const [result] = await pool.execute(insertSql, [key, fileUrl, fileSize, uploadDate]);

    return res.status(201).json({
      message: 'File berhasil diunggah.',
      file: {
        id: result.insertId,
        file_name: key,
        file_url: fileUrl,
        file_size: fileSize,
        upload_date: uploadDate,
      },
    });
  } catch (err) {
    console.error('uploadFile error:', err);
    return res.status(500).json({ message: 'Terjadi kesalahan saat mengunggah file.' });
  }
}

/**
 * Ambil semua metadata file dari tabel `files`.
 */
async function listFiles(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM files ORDER BY upload_date DESC');
    return res.json(rows);
  } catch (err) {
    console.error('listFiles error:', err);
    return res.status(500).json({ message: 'Terjadi kesalahan saat mengambil daftar file.' });
  }
}

/**
 * Redirect pengguna ke URL S3 berdasarkan id file di database.
 */
async function downloadFile(req, res) {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM files WHERE id = ?', [id]);

    if (!rows || rows.length === 0) {
      return res.status(404).json({ message: 'File tidak ditemukan.' });
    }

    const file = rows[0];
    return res.redirect(file.file_url);
  } catch (err) {
    console.error('downloadFile error:', err);
    return res.status(500).json({ message: 'Terjadi kesalahan saat mengunduh file.' });
  }
}

/**
 * Hapus file di S3 dan hapus metadata dari database.
 */
async function deleteFile(req, res) {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM files WHERE id = ?', [id]);

    if (!rows || rows.length === 0) {
      return res.status(404).json({ message: 'File tidak ditemukan.' });
    }

    const file = rows[0];
    const bucket = process.env.AWS_BUCKET_NAME;
    if (!bucket) {
      return res.status(500).json({ message: 'AWS_BUCKET_NAME belum dikonfigurasi.' });
    }

    // Hapus objek di S3
    const deleteParams = {
      Bucket: bucket,
      Key: file.file_name,
    };
    await s3Client.send(new DeleteObjectCommand(deleteParams));

    // Hapus record di DB
    await pool.execute('DELETE FROM files WHERE id = ?', [id]);

    return res.json({ message: 'File berhasil dihapus.' });
  } catch (err) {
    console.error('deleteFile error:', err);
    return res.status(500).json({ message: 'Terjadi kesalahan saat menghapus file.' });
  }
}

module.exports = {
  uploadFile,
  listFiles,
  downloadFile,
  deleteFile,
};
