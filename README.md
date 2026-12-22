# Diana Wulandari — Portfolio Website

Static, bilingual (`EN` / `ID`), accessible portfolio website built with vanilla HTML, CSS, and JavaScript so it stays easy to update and ready for GitHub Pages and LinkedIn sharing.

## Cara Menambah / Mengubah Konten

Semua teks, proyek, keahlian, pengalaman, dan tautan sosial tersimpan di satu file: [`data.js`](./data.js).

1. **Update Link LinkedIn & Email:** Ubah bagian `profile` di [`data.js`](./data.js).
2. **Tambah Proyek Baru:** Salin satu blok objek di `projects.items` (di bagian `en` dan `id`) lalu isi judul, kategori, tahun, deskripsi, tags, dan link.
3. **Tambah Pengalaman / Sertifikasi:** Tambahkan objek baru ke `experience.items`.

## Cara Deploy ke GitHub Pages

1. Buat repository baru di GitHub (disarankan `DianaWulan.github.io` agar URL langsung `https://dianawulan.github.io/`).
2. Push seluruh isi folder ini ke branch `main`.
3. Buka **Settings → Pages** di repository GitHub, pilih **Deploy from a branch (`main` / `/ (root)`)**, lalu klik **Save**.
4. Tempel link URL GitHub Pages ke bagian **Featured** atau **Contact Info** di LinkedIn.
