const express = require('express');
const router = express.Router();

const upload = require('../middleware/upload');
const {
  uploadFile,
  listFiles,
  downloadFile,
  deleteFile,
} = require('../controllers/fileController');

// POST /upload -> unggah file (field name: 'file')
router.post('/upload', upload.single('file'), uploadFile);

// GET / -> daftar file
router.get('/', listFiles);

// GET /download/:id -> redirect ke S3 URL
router.get('/download/:id', downloadFile);

// DELETE /:id -> hapus file
router.delete('/:id', deleteFile);

module.exports = router;
