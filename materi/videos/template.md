---
episode: "NNN"
series: DSA Made Simple
brand: CodeAMPP
title: "[Judul episode]"
level: "Pemula"
chapter: "NN"
session: 1
section: "[Nomor dan judul subbab]"
web_url: "https://data-structure-algorithm-jade.vercel.app/#bab-NN"
primary_language: Python
voice_over: id
subtitle: en
target_duration: "07:30"
---

# CodeAMPP - Episode NNN: [Judul]

Gunakan nomor bab dan urutan sesi yang tampil di web. Salin `web_url` dari tautan sesi, jangan menebaknya dari nomor. Di Bab 10, sesi 2 dan 3 memakai `#bab-10/insert` dan `#bab-10/extract`, sedangkan Top K dan Pencarian AI mempertahankan alamat `/2` dan `/3`. Pilih satu konsep utama dari sesi itu. Ganti `target_duration` dengan waktu akhir segmen terakhir dalam format `MM:SS`.

## Alur editorial

1. Cocokkan tujuan episode dengan materi dan simulasi yang sudah ada. Jika ada konsep inti yang belum dibahas, lengkapi sesi web dahulu.
2. Pakai masukan dan hasil yang sama untuk naskah, kode, dan visual. Jalankan contoh untuk kasus biasa dan kasus batas di tiap bahasa yang tersedia.
3. Tulis narasi dan subtitle, cek referensi, lalu uji baca. Perbaiki selisih sebelum menandai naskah siap produksi. Pembuatan media adalah tahap terpisah.

## Tujuan belajar

- Setelah menonton, penonton dapat [menjelaskan konsep dengan contoh].
- Penonton dapat [memprediksi hasil atau menelusuri langkah algoritma].

## Alur episode

Ganti waktu contoh sesuai panjang narasi dan jeda visual. Gabungkan bagian yang tidak perlu berdiri sendiri. Untuk episode konseptual, ganti implementasi dengan demonstrasi yang menjawab tujuan belajar.

| Waktu | Segmen | Isi |
| --- | --- | --- |
| 00:00-00:30 | Pembuka | Ajukan satu masalah nyata. |
| 00:30-01:00 | Kilas balik | Hubungkan prasyarat dengan episode sebelumnya. |
| 01:00-02:00 | Konsep inti | Beri definisi, asumsi, dan analogi sederhana. |
| 02:00-03:30 | Penelusuran | Perlihatkan data awal, setiap perubahan, dan hasil. |
| 03:30-05:00 | Implementasi | Sorot baris Python yang menjelaskan perubahan pada visual. |
| 05:00-05:45 | Batas dan biaya | Jelaskan kasus batas, kesalahan umum, waktu, dan ruang. |
| 05:45-06:30 | Penerapan | Tunjukkan manfaat dan batas model pada aplikasi. |
| 06:30-07:30 | Penutup | Ringkasan, latihan singkat, jawaban, tautan web, dan pengantar berikutnya. |

## Naskah per segmen

Ulangi bagian berikut untuk setiap segmen di atas.

### MM:SS–MM:SS | Nama segmen

**Narasi (ID):** [Tulis kalimat siap dibacakan. Gunakan bahasa percakapan dan istilah teknis yang konsisten dengan web.]

**Visual:** [Jelaskan apa yang terlihat, urutan perubahan, sorotan, dan jeda. Gunakan satu set data yang sama untuk kode dan visual.]

**Teks layar:** [Label atau rumus singkat jika diperlukan.]

**Subtitle (EN):** [Tulis terjemahan Inggris lengkap dan natural untuk narasi segmen ini. Sesuaikan dengan jeda visual.]

## Acuan implementasi

Gunakan Python 3.10+ sebagai bahasa utama. Salin contoh yang bisa dijalankan dari sesi web terkait ke blok `python`, termasuk pemanggilan dan hasil yang diharapkan. Jika contoh disederhanakan, pertahankan asumsi dan perilakunya. Tandai pseudocode dengan `text`.

- Masukan dan hasil: [contoh normal serta kasus batas yang relevan].
- Biaya: [definisikan ukuran input, skenario waktu, ruang kerja dan apakah output dihitung].
- Perbedaan bahasa: [catat perbedaan penting terhadap JS/TS di web hanya bila relevan].

## Referensi

- [Sesi Ruang DSA terkait](https://data-structure-algorithm-jade.vercel.app/#bab-NN)
- [Judul sumber teknis, penerbit, dan tautan yang mendukung penjelasan]

## Checklist sebelum produksi

- [ ] Jalankan `node --test` dari root proyek untuk memeriksa grup kode tiga bahasa, tautan sesi dan referensi, urutan waktu, dan kelengkapan label per segmen. Pemeriksaan ini tidak menggantikan eksekusi kode atau uji baca.
- [ ] Metadata dan tautan mengarah ke sesi yang benar; tujuan belajar terjawab di web.
- [ ] Definisi, batas indeks, nilai saat gagal, serta kompleksitas konsisten dengan materi web.
- [ ] Kode dijalankan untuk contoh normal dan kasus batas; hasil cocok dengan setiap langkah visual.
- [ ] Contoh aplikasi dibedakan dari klaim tentang implementasi perusahaan tertentu.
- [ ] Latihan memiliki jawaban yang sudah diperiksa dan referensi dapat diakses.
- [ ] Narasi Indonesia dan subtitle Inggris lengkap, tanpa placeholder.
- [ ] Waktu berurutan tanpa tumpang tindih. Uji baca termasuk jeda, latihan, dan penutup berlangsung 5-8 menit.
