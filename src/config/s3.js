/**
 * Konfigurasi client AWS S3 menggunakan AWS SDK v3.
 * File ini menginisialisasi dan mengekspor S3Client yang dikonfigurasi
 * berdasarkan variabel lingkungan yang didefinisikan di .env.
 */
const { S3Client } = require('@aws-sdk/client-s3');

// Buat instance S3Client menggunakan kredensial dari environment
const s3Client = new S3Client({
  region: process.env.AWS_REGION || undefined,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || undefined,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || undefined,
  },
});

// Export client agar dapat digunakan oleh controller/service lain
module.exports = s3Client;
