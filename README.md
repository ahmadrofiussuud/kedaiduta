# Kedai Duta - Company Profile

Website company profile untuk "Kedai Duta" (Ruang Berpikir Progresif). Dibangun menggunakan Next.js (App Router) dan Tailwind CSS.

## Fitur Utama
- **Modern & Minimalist Design**: Fokus pada tipografi, whitespace, dan kontras warna (Hitam/Putih + Aksen Amber).
- **Single Page Application**: Navigasi mulus dengan smooth scroll antar section.
- **Mudah Diedit**: Semua konten teks, data menu, informasi acara, dan link sosial media terpusat di `data/site.js`.
- **Siap Deploy**: Konfigurasi standar Next.js yang kompatibel langsung dengan Vercel.
- **Responsif**: Tampilan dioptimalkan untuk perangkat mobile hingga desktop.

---

## Panduan Menjalankan di Komputer Lokal

Pastikan Anda sudah menginstal **Node.js** (versi 18.17 atau lebih baru).

1. Buka terminal/command prompt di dalam folder proyek ini.
2. Jalankan perintah instalasi dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan (development server):
   ```bash
   npm run dev
   ```
4. Buka browser dan akses alamat: [http://localhost:3000](http://localhost:3000)

---

## Panduan Mengubah Konten & Gambar

### 1. Mengubah Teks dan Tautan (Links)
Semua konten teks utama berada di satu file terpusat:
📂 **`data/site.js`**

Buka file tersebut menggunakan text editor (seperti VS Code atau Notepad). Anda dapat mengubah nilai di dalam tanda kutip untuk mengganti:
- Nama brand, tagline, dan deskripsi paragraf
- Daftar dan harga menu (bagian `menuHighlights`)
- Daftar acara/komunitas (bagian `events`)
- Link alamat, jam buka, URL WhatsApp, Instagram, dan Embed Google Maps

> **Catatan Embed Maps:** Untuk mendapatkan URL Embed Maps, cari lokasi Anda di Google Maps web > klik Share/Bagikan > pilih tab "Embed a map" > Copy link yang ada di dalam `src="..."` (hanya URL-nya saja, mulai dari `https://www.google.com/maps/embed?...`).

### 2. Mengubah Gambar
Semua gambar diletakkan di dalam folder **`public/`**.
- Gambar Galeri: Ganti file di dalam folder **`public/gallery/`** (contoh: `dummy-1.jpg` hingga `dummy-4.jpg`). Pastikan nama file sama agar tidak perlu mengubah kode, atau ubah nama file di file `data/site.js`.
- Gambar OpenGraph (saat link dishare ke WhatsApp/Sosmed): Ganti file **`public/og-image.jpg`**.

Disarankan menggunakan gambar beresolusi baik, namun dengan ukuran file di bawah 500kb agar performa website tetap cepat.

---

## Panduan Deploy ke Vercel

Kode ini sudah dioptimalkan dan siap di-deploy ke Vercel tanpa konfigurasi rumit.

**Cara 1: Via Vercel Dashboard (Rekomendasi)**
1. Upload folder proyek ini ke sebuah repository di GitHub (atau GitLab/Bitbucket).
2. Buat akun atau login di [Vercel](https://vercel.com).
3. Klik tombol **"Add New..."** > **"Project"**.
4. Import repository GitHub Anda yang berisi proyek ini.
5. Biarkan semua pengaturan (Framework Preset: Next.js, Build Command: `npm run build`) secara default.
6. Klik **"Deploy"**. Tunggu 1-2 menit, dan website Kedai Duta sudah online!

**Cara 2: Via Vercel CLI**
Jika Anda sudah familiar dengan terminal:
1. Pastikan Vercel CLI sudah terinstal (`npm i -g vercel`).
2. Jalankan perintah `vercel` di dalam folder proyek ini.
3. Ikuti instruksi di terminal hingga sukses.

---

*Dibuat untuk Kedai Duta - Ruang Berpikir Progresif.*
