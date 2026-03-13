# Mini Cloud Storage (AWS S3 & RDS)

## Deskripsi Singkat

Mini Cloud Storage adalah aplikasi penyimpanan berkas sederhana yang meniru sebagian fungsi dasar layanan penyimpanan cloud seperti Google Drive. Aplikasi ini disusun sebagai API backend menggunakan Node.js dan Express. Berkas-berkas fisik disimpan pada AWS S3 sedangkan metadata berkas (nama, URL, ukuran, tanggal unggah) disimpan pada database MySQL yang dijalankan di AWS RDS.

## Arsitektur Sistem

Alur kerja sistem adalah sebagai berikut:

1. Klien (misalnya aplikasi web atau klien HTTP) mengirim permintaan ke API Node.js/Express.
2. Untuk unggahan berkas, API menerima berkas melalui middleware `multer` (penyimpanan sementara di memori).
3. API mengunggah konten berkas ke bucket AWS S3 menggunakan AWS SDK v3 (`S3Client` dan `PutObjectCommand`). Objek S3 akan diberi nama unik.
4. Setelah unggahan sukses, API menyimpan metadata berkas ke tabel `files` pada database MySQL (AWS RDS). Metadata meliputi: `file_name`, `file_url`, `file_size`, dan `upload_date`.
5. Untuk pengunduhan, API mengambil metadata dari database dan merespons dengan pengalihan (redirect) ke URL S3 publik berkas.
6. Untuk penghapusan, API menghapus objek dari S3 lalu menghapus metadata terkait dari tabel `files`.

Komponen utama:
- Client -> Node.js Express API
- Penyimpanan fisik -> AWS S3
- Penyimpanan metadata -> AWS RDS (MySQL)

## Prasyarat (Prerequisites)

- Node.js (rek. versi LTS saat ini, mis. 18 atau 20)
- npm (disertakan dengan Node.js)
- Akun AWS dengan akses ke:
  - AWS S3 (bucket untuk menyimpan objek)
  - AWS RDS MySQL (instans atau cluster MySQL)
- Kredensial AWS (Access Key ID dan Secret Access Key) yang memiliki izin S3 yang sesuai

## Konfigurasi Environment

Sebelum menjalankan aplikasi, buat file `.env` di root proyek dan isikan variabel-variabel berikut (contoh tanpa kredensial asli):

```
PORT=3000
AWS_REGION=ap-southeast-1
AWS_ACCESS_KEY_ID=YOUR_AWS_ACCESS_KEY_ID
AWS_SECRET_ACCESS_KEY=YOUR_AWS_SECRET_ACCESS_KEY
AWS_BUCKET_NAME=your-s3-bucket-name
DB_HOST=your-rds-endpoint.amazonaws.com
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=your_db_name
```

Keterangan:
- `PORT`: Port yang digunakan oleh server Express.
- `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_BUCKET_NAME`: Digunakan untuk mengonfigurasi koneksi ke AWS S3.
- `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`: Digunakan untuk mengonfigurasi koneksi ke MySQL di AWS RDS.

Catatan keamanan: Jangan pernah menyimpan kredensial nyata pada repositori publik. Gunakan mekanisme rahasia yang sesuai (mis. AWS Secrets Manager, parameter store, atau variabel lingkungan di server produksi).

## Panduan Instalasi & Menjalankan Aplikasi

---
# Mini Cloud Storage (AWS S3 & RDS)

## 🧑‍💻 Identitas Penulis

- Nama: Maulana Seno Aji Yudhantara (Seno)
- NIM : 152022065
- Institusi: Institut Teknologi Nasional Bandung
- Mata Kuliah: Cloud Computing (IFB-452)
- Dosen: Diash Firdaus, M.T.

---

## ✨ Ikhtisar Proyek

Mini Cloud Storage adalah aplikasi backend yang dirancang untuk demonstrasi arsitektur penyimpanan modern: berkas-berkas disimpan secara fisik di AWS S3 sementara metadata disimpan di AWS RDS (MySQL). Aplikasi ini menyajikan antarmuka API sederhana untuk operasi unggah, daftar, unduh, dan hapus berkas—cukup untuk memenuhi kebutuhan praktik kuliah dan prototipe cepat.

Dokumen ini memandu Anda melalui arsitektur, persyaratan, pengaturan lingkungan, instalasi, dan dokumentasi API.

---

## 🚀 Fitur Utama

- Unggah berkas ke AWS S3 dengan nama objek unik.
- Penyimpanan metadata terstruktur pada MySQL (AWS RDS).
- Endpoint untuk daftar, unduh (redirect ke S3), dan hapus berkas.
- Frontend sederhana bergaya Google Drive untuk demonstrasi (HTML + Tailwind + Vanilla JS).

---

## 🏗️ Arsitektur Sistem

Alur sistem secara ringkas:

1. Klien (browser atau klien HTTP) mengirim permintaan ke API Node.js/Express.
2. Untuk unggahan, middleware `multer` menangani penerimaan berkas sebagai buffer memori.
3. API mengunggah berkas ke AWS S3 menggunakan AWS SDK v3 (`S3Client` + `PutObjectCommand`).
4. Setelah berhasil, API menyimpan metadata (`file_name`, `file_url`, `file_size`, `upload_date`) ke tabel `files` pada MySQL di AWS RDS.
5. Untuk unduh, API mengembalikan (atau mengalihkan ke) URL publik S3 yang tersimpan pada metadata.
6. Untuk hapus, API menghapus objek dari S3 lalu menghapus baris metadata yang bersangkutan di database.

Komponen:
- Client → Node.js Express API
- Penyimpanan berkas → AWS S3
- Penyimpanan metadata → AWS RDS (MySQL)

---

## ⚙️ Prasyarat

- Node.js (disarankan versi LTS — mis. 18 atau 20)
- npm
- Akun AWS dengan akses ke S3 dan RDS MySQL
- Kredensial AWS (Access Key ID & Secret Access Key) dengan izin S3 yang memadai

---

## 🔐 Konfigurasi Environment (.env)

Buat file `.env` di direktori root proyek dan isi variabel berikut (contoh tanpa kredensial asli):

```
PORT=3000
AWS_REGION=ap-southeast-1
AWS_ACCESS_KEY_ID=YOUR_AWS_ACCESS_KEY_ID
AWS_SECRET_ACCESS_KEY=YOUR_AWS_SECRET_ACCESS_KEY
AWS_BUCKET_NAME=your-s3-bucket-name
DB_HOST=your-rds-endpoint.amazonaws.com
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=your_db_name
```

Catatan penting:
- Jangan menaruh kredensial nyata pada repositori publik.
- Untuk lingkungan produksi, gunakan layanan manajemen rahasia (mis. AWS Secrets Manager).

---

## 🛠️ Panduan Instalasi & Menjalankan Aplikasi

1. Pasang dependensi:

```cmd
npm install
```

2. Jalankan server dalam mode pengembangan (menggunakan nodemon):

```cmd
npm run dev
```

3. Atau jalankan secara langsung:

```cmd
npm start
```

Setelah server berjalan, buka:

```
http://localhost:3000/
```

Catatan: Pada saat startup, aplikasi akan berupaya menginisialisasi tabel `files` pada database jika belum ada. Jika konfigurasi database tidak benar, proses akan berhenti dan menunjukkan pesan kesalahan.

---

## 📡 Dokumentasi API

Base path: `/api/files`

Semua response menggunakan format JSON, kecuali endpoint unduh yang melakukan pengalihan (redirect) ke URL objek di S3.

### 1) Unggah Berkas (Upload)

- Method: POST
- Path: `/api/files/upload`
- Header: `Content-Type: multipart/form-data`
- Field form: `file` (file yang diunggah)

Contoh (curl):

```cmd
curl -X POST "http://localhost:3000/api/files/upload" -F "file=@/path/to/file.jpg"
```

Contoh respons sukses (201):

```json
{
  "message": "File berhasil diunggah.",
  "file": {
    "id": 1,
    "file_name": "1650000000000-file.jpg",
    "file_url": "https://your-s3-bucket.s3.ap-southeast-1.amazonaws.com/1650000000000-file.jpg",
    "file_size": "12345",
    "upload_date": "2026-03-13T12:34:56.789Z"
  }
}
```

### 2) Daftar Berkas (List)

- Method: GET
- Path: `/api/files/`

Contoh (curl):

```cmd
curl http://localhost:3000/api/files/
```

Respons sukses (200): array objek metadata file.

### 3) Unduh Berkas (Download)

- Method: GET
- Path: `/api/files/download/:id`

Deskripsi: Mengambil metadata berdasarkan `id` lalu mengalihkan (redirect) klien ke URL S3 publik.

Contoh:

```cmd
curl -v http://localhost:3000/api/files/download/1
```

### 4) Hapus Berkas (Delete)

- Method: DELETE
- Path: `/api/files/:id`

Contoh (curl):

```cmd
curl -X DELETE http://localhost:3000/api/files/1
```

Respons sukses (200):

```json
{ "message": "File berhasil dihapus." }
```

---

## 📝 Catatan Teknis dan Rekomendasi

- Middleware `multer` dikonfigurasi menggunakan memory storage sehingga file diproses sebagai buffer di memori. Untuk berkas besar, pertimbangkan strategi streaming atau penyimpanan sementara di disk.
- URL publik yang dibentuk menggunakan gaya virtual-hosted (`https://{bucket}.s3.{region}.amazonaws.com/{key}`). Pastikan kebijakan bucket dan ACL sesuai kebutuhan akses.
- Untuk produksi, gunakan pengelolaan kredensial yang aman (secrets manager), enkripsi koneksi database, dan pembatasan izin minimal untuk IAM role.

---

Jika Anda menghendaki bantuan lebih lanjut — misalnya menambahkan autentikasi, pengujian otomatis, atau integrasi CI/CD — beri tahu saya dan saya akan menyiapkan langkah berikutnya.
