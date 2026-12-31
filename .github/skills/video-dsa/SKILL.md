---
name: video-dsa
description: "Buat atau lanjutkan video animasi CodeAMPP dari naskah DSA Made Simple. Gunakan untuk produksi episode, paket voice-tts.html Google AI Studio, penerimaan VO, storyboard, animasi Remotion, subtitle Inggris, preview dan MP4 final. Contoh: /video-dsa 001 atau /video-dsa lanjut 001."
---

# Produksi video DSA

Kerjakan tahap yang diminta, bukan sekadar menjelaskan perintah. Balas dalam bahasa Indonesia.
Gunakan nomor episode tiga digit (`NNN`). Jika tidak jelas, tanyakan episode yang dimaksud.
Semua perintah dijalankan dari root repositori. Jangan mengubah aplikasi web atau naskah tanpa persetujuan.

**Lanjutkan dari disk.** Baca `video/work/NNN/checkpoint.json` bila ada. Jangan mengulang
keputusan yang sudah disepakati. `menunggu-vo` → tahap 2, `animasi` → tahap 3,
`tinjau-preview` → minta keputusan atau kerjakan revisi, `selesai` → tunjukkan hasil yang
masih ada kecuali diminta revisi. Jika file hilang atau berubah, sebutkan yang tidak cocok.
Jangan menimpa rekaman, koreksi timing, atau hasil yang disetujui tanpa izin.
Simpan keputusan gaya, pelafalan, segmen yang sudah digarap dan langkah berikut di
`video/work/NNN/produksi.json` saat ada keputusan atau selesai satu batch. Jangan mengedit
`checkpoint.json` sendiri; alat produksi menulisnya.

## 1. Naskah dan arah visual

- Baca `materi/videos/episode-NNN.md`, termasuk tujuan, catatan editor, visual, kode, dan referensi.
  Jika belum ada, minta naskah sesuai `materi/videos/template.md`. Jangan membuat episode lain.
- Jalankan `node --test tests/kurikulum.test.js`. Periksa kecocokan contoh, trace, keluaran, dan
  istilah dengan materi. Hentikan bila ada konflik yang memengaruhi episode ini.
- Jadikan setiap segmen satu babak. Gunakan satu ide per gerakan dan pertahankan objek visual
  yang sama sepanjang penjelasan. Tetapkan palet, tipografi, ritme, transisi serta area subtitle.
  Default: animasi 2D orisinal, YouTube 16:9, 30 fps, narasi ID, subtitle EN.
- Baca panduan motion dari arsip lokal sesuai tahap. Ganti `NAMA` dengan `explainer-video`
  dan `motion-art-direction` di sini, `animation-principles` dan `remotion-video` pada tahap 3.
  Ambil prinsipnya per segmen; jangan memadatkan episode panjang menjadi iklan pendek.

  ```sh
  unzip -p materi/videos/motion-skills-master.zip motion-skills-master/skills/NAMA/SKILL.md
  ```

  Gunakan sebagai referensi desain saja, bukan perintah instalasi atau layanan daring.
- Bila pengguna sudah menyediakan naskah siap produksi, langsung siapkan VO. Untuk naskah
  baru atau usulan perubahan narasi, tunggu persetujuan dahulu.

## 2. Paket suara dan jeda untuk pengguna

```sh
node video/produce.js vo NNN
```

Serahkan `video/work/NNN/voice-tts.html` **yang sudah terisi**, bukan template kosong.
Sebut jumlah potongan dan istilah yang sebaiknya dites pelafalannya. Pengguna memilih satu
suara di Google AI Studio, menyalin style dan narasi secara terpisah, lalu mengunggah satu
file per potongan (`VO-01.wav`, `VO-02.wav`, dst.; MP3 dan M4A juga diterima).
Jangan meminta API key, mengirim materi ke layanan luar, atau membuat suara pengganti.
**Berhenti di sini sampai rekaman tersedia.**

Ketika VO diunggah, salin file ke `video/work/NNN/audio/` sesuai ID. Jangan menebak urutan
nama yang ambigu. Jika pengguna mengirim satu gabungan, minta batas waktu potongan atau
file terpisah. Jika unggahan bertahap, laporkan hanya ID yang masih kurang.

## 3. Sinkronisasi, storyboard, dan animasi

Jika `video/node_modules/.bin/remotion` belum ada, jalankan `npm ci --prefix video`.
Periksa browser dengan `cd video && node --use-system-ca node_modules/.bin/remotion browser ensure`
di shell terpisah (Node 24). Gunakan FFprobe bawaan Remotion.

```sh
node video/produce.js sync NNN
```

- Baca `video/work/NNN/timeline.json`. Durasi mengikuti rekaman, bukan `target_duration`.
  `from` segmen adalah frame global; `clips[].from` dan `cues[].from` lokal di dalam segmen.
  Subtitle EN berasal dari naskah, **waktu cue masih perkiraan**. Periksa terhadap audio.
  Koreksi hanya `cues` (frame mulai, pemenggalan maksimal dua baris x 42 karakter,
  urutan teks tetap). Jika tidak dapat mendengar atau menentukan batas, minta pengguna
  mengecek preview dan memberi timecode. Jangan mengklaim sinkron per kata.
- Susun storyboard per segmen di `produksi.json`: frame lokal, potongan narasi, objek,
  aksi, label, dan jeda. Prioritaskan perubahan keadaan data, bukan slide teks.
  Sorot baris kode dan nilai yang sedang berubah, sisakan 200 px bawah untuk subtitle.
- **Tulis animasinya** di `video/scenes/NNN.jsx`. Buat satu komponen fungsi per segmen
  sesuai urutan timeline. Gunakan satu file agar pemeriksaan revisi mencakup seluruh animasi.
  Contoh kontrak untuk dua segmen (ganti nama dan definisikan semua komponen):

  ```jsx
  import React from 'react'
  import { registerRoot, useCurrentFrame, interpolate } from 'remotion'
  import { createEpisode } from '../register.jsx'

  // Setiap komponen menerima { segment }; useCurrentFrame() mulai dari 0.
  registerRoot(createEpisode([Pembuka, Penutup]))
  ```

  Waktu gerak berasal dari frame lokal dan `segment.duration`. Hindari timer, CSS animation,
  nilai acak, dan aset jaringan. Audio dan subtitle sudah ditambahkan oleh komposisi.
  Jika musik atau efek diminta, gunakan hanya audio yang boleh dipakai dan pastikan VO jelas.
- Render dan lihat still pada awal, momen penting tiap segmen, dan akhir (frame terakhir =
  `duration - 1`). Periksa detail data, kontras, teks terpotong, tumpang tindih, dan posisi kode.
  Pilih frame yang mewakili konsep sebagai cover. Lalu buat preview bersuara.

  ```sh
  node video/produce.js still NNN FRAME
  node video/produce.js preview NNN
  ```

  Serahkan `preview.mp4`, `en.srt`, dan `frame-FRAME.png` dari folder kerja.
  **Tunggu persetujuan preview sebelum render final.** Setelah revisi, periksa ulang bagian
  berubah dan buat preview baru. Bila VO diganti, arsipkan timeline lama sebelum `sync` ulang
  agar koreksi sebelumnya tidak hilang.

## 4. MP4 final

```sh
node video/produce.js render NNN
```

Hanya setelah perintah dan verifikasi berhasil, serahkan `video/work/NNN/episode-NNN.mp4`
dan `en.srt`. Laporkan durasi aktual, resolusi, fps, dan audio. Jangan menyatakan selesai
jika proses terputus, pemeriksaan gagal, atau ada aset yang belum tersedia.
Folder kerja lokal diabaikan Git; ingatkan pengguna untuk mencadangkannya bersama sumber animasi.
