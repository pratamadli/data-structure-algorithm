# Panduan belajar DSA

Kalau besok kamu harus mempercepat halaman pesanan, kamu lebih butuh tahu kenapa kode memeriksa daftar berkali-kali daripada bisa menulis algoritma Sudoku. Itu dasar penilaian [silabus asli](../data-structure-algorithm.md) ini: pekerjaan frontend, backend, dan aplikasi AI, bukan lomba pemrograman.

## Cara menjalankan web lokal

Dari folder `dsa`, gunakan Node.js 22.12+ atau 24 dan jalankan:

```sh
npm install
npm run dev
```

Buka alamat lokal yang tercetak di terminal. Setelah instalasi, materi, font, dan simulasi tidak membutuhkan internet. Progres disimpan di browser untuk alamat tersebut, bukan di akun. Untuk versi statis, jalankan `npm run build` lalu `npm run preview`. Contoh Python 3.10+ bisa disalin dan dijalankan sendiri, tanpa paket tambahan.

Untuk memantau kunjungan dan performa, aktifkan **Web Analytics** dan **Speed Insights** di dasbor proyek Vercel lalu deploy ulang. Pada build produksi, setiap sesi memakai rute tersendiri, misalnya `#bab-02/2` tampil sebagai `/bab-02/2`. `npm run dev` tidak memuat kedua layanan ini.

## Memilih bahasa contoh kode

Pilih **Python** (bawaan), **JavaScript**, atau **TypeScript** di bagian atas halaman. Pilihan tersimpan di browser. Coba contoh pencarian paket di [Bab 01, bagian 1.3](materi/01-dasar.md). Tab di atas kode hanya mengganti bahasa contoh itu, tanpa mengubah pilihan utama. Tombol **Salin** mengambil kode yang sedang tampil.

Setiap sesi punya contoh dalam ketiga bahasa. Diagram dan perintah terminal tidak ikut berganti bahasa. Untuk TypeScript, gunakan lingkungan yang mendukung TypeScript, bukan konsol JavaScript biasa.

<details>
<summary>Menulis satu contoh dalam beberapa bahasa</summary>

Di dalam subbab, bungkus blok kode yang setara dengan `<div data-code-group>` dan `</div>`. Sisakan baris kosong setelah tag pembuka, di antara blok, dan sebelum tag penutup. Gunakan satu blok berpagar per bahasa dengan label `python`, `javascript`, lalu `typescript`. Setiap blok harus bisa dijalankan sendiri. Contoh pertama menjadi acuan waktu baca. Samakan masukan dan hasil, lalu jelaskan perbedaan seperti `None` dan `null` di luar grup. Biarkan diagram `text` dan perintah `sh` di luar grup.

Jalankan `node --test` untuk memeriksa struktur grup, navigasi Heap, dan kesesuaian naskah dengan sesi web. Jalankan juga contoh kode secara terpisah untuk memeriksa hasilnya.

</details>

## Produksi video CodeAMPP

Di Copilot Chat, gunakan [skill video-dsa](.github/skills/video-dsa/SKILL.md) dengan `/video-dsa 001` (ganti nomor sesuai naskah). Periksa **Chat: Open Customizations → Skills** jika belum muncul. Skill menyiapkan paket suara dari [naskah episode](materi/videos/), lalu menunggu rekaman. [Template voice-tts.html](video/voice-tts.html) bisa dibuka langsung untuk tes; versi yang sudah terisi disimpan per episode.

1. Salin gaya dan narasi secara terpisah ke Google AI Studio. Unduh satu file per potongan, misalnya `VO-01.wav`, lalu unggah kembali di chat dengan `/video-dsa lanjut 001`. Tidak perlu API key di proyek.
2. Skill menyusun animasi React berdasarkan naskah dan durasi rekaman. Tinjau preview, terutama timing subtitle Inggris yang awalnya berupa perkiraan. Setelah disetujui, skill merender MP4 1080p 30 fps dan memeriksa hasilnya.

Untuk menjalankan alat secara manual dari root (Node 24):

```sh
node video/produce.js vo 001
# Simpan rekaman di video/work/001/audio/ sesuai nama pada halaman VO.
npm ci --prefix video
node video/produce.js sync 001
# Buat video/scenes/001.jsx sesuai kontrak skill, lalu periksa frame dan preview.
node video/produce.js still 001 0
node video/produce.js preview 001
node video/produce.js render 001
```

Dependensi video terpisah dari web. Render pertama membutuhkan browser Remotion. Cadangkan `video/work/NNN/` (checkpoint, audio, timeline, subtitle dan hasil render) karena folder ini tidak ikut Git.

## Audit 18 bab

**Inti** berarti sering dipakai langsung. **Kontekstual** berarti pelajari saat masalahnya muncul. **Pendalaman** berarti cukup kenali dulu. Kolom terakhir bukan daftar materi yang salah, melainkan hal yang kurang sepadan dengan waktu belajar awal.

| Bab | Prioritas | Berguna untuk | Bisa ditunda |
| --- | --- | --- | --- |
| [01 Dasar DSA](materi/01-dasar.md) | Inti | Menemukan kerja berulang dan mengukur biaya | Pembuktian formal batas asimtotik |
| [02 Array](materi/02-array.md) | Inti | Daftar UI, laporan, metrik berjalan | Menghafal Kadane |
| [03 String](materi/03-string.md) | Inti | Pencarian, normalisasi teks sebelum pengindeksan | Menulis KMP dan Rabin-Karp sendiri |
| [04 Linked list](materi/04-linked-list.md) | Pendalaman | Memahami cache LRU dan biaya memindahkan simpul | Membalik rantai dan mencari siklus dari nol |
| [05 Stack](materi/05-stack.md) | Inti | Undo, struktur bersarang, penelusuran | Notasi prefix dan monotonic stack |
| [06 Queue](materi/06-queue.md) | Inti | Antrean tugas AI, buffer, pembatasan beban | Menulis ring buffer sendiri |
| [07 Hashing](materi/07-hashing.md) | Inti | Deduplicasi, menyatukan data API, frekuensi | Implementasi tabel hash |
| [08 Tree](materi/08-tree.md) | Kontekstual | Menu, komentar, hierarki komponen | LCA dan implementasi BST |
| [09 Binary search](materi/09-binary-search.md) | Kontekstual | Rentang waktu pada data terurut | Array berotasi |
| [10 Heap](materi/10-heap.md) | Kontekstual | Top K dokumen, penjadwalan | Menulis heap sendiri |
| [11 Graph](materi/11-graph.md) | Kontekstual | Dependensi tugas, rute, relasi | Bellman-Ford jika bobot tak pernah negatif |
| [12 Greedy](materi/12-greedy.md) | Kontekstual | Jadwal, penggabungan interval | Konstruksi kode Huffman |
| [13 Dynamic programming](materi/13-dp.md) | Pendalaman | Optimasi dengan batas biaya, perbandingan teks | DP pada pohon jika tak ada kasusnya |
| [14 Backtracking](materi/14-backtracking.md) | Pendalaman | Mencari kombinasi yang memenuhi aturan | N-Queens dan Sudoku sebagai tujuan akhir |
| [15 Operasi bit](materi/15-bit.md) | Pendalaman | Membaca izin dan format data ringkas | Trik bit sebagai pengganti kode yang jelas |
| [16 Struktur lanjutan](materi/16-lanjutan.md) | Pendalaman | Autocomplete, konektivitas, agregat dinamis | Segment tree sebelum ada masalah pembaruan |
| [17 Pola pemecahan](materi/17-pola.md) | Inti | Memilih pola, sorting, menguji asumsi | Meet in the middle |
| [18 Bedah aplikasi](materi/18-aplikasi.md) | Inti | Menggabungkan beberapa teknik dalam satu fitur | Meniru skala infrastruktur perusahaan besar |

## Rute yang disarankan

- **Baru mulai:** 01 → 02 → 07 → 03 → 05 → 06 → 17 → 18. Ambil satu masalah per sesi. Baca bagian lain saat butuh, tidak perlu menamatkan teori dulu.
- **Frontend:** lanjutkan dengan 08 → 09 → 12. Coba buat menu bertingkat dan filter riwayat pesanan berdasarkan tanggal.
- **AI dan otomasi:** lanjutkan dengan 10 → 11 → 13. Coba susun antrean pengindeksan, pilih tiga potongan teks, lalu batasi total biayanya.
- **Jika penasaran cara kerja pustaka:** 04 → 14 → 15 → 16. Untuk wawancara, tambahkan latihan yang tadinya ditunda sesuai kebutuhan posisi.

## Apa yang kurang dari silabus?

1. **Sorting** justru tidak punya bagian sendiri. Bab 17 membahas urutan, stabilitas, dan biaya; bab 09 dan 12 menunjukkan kapan mengurutkan data dulu itu berguna.
2. **Pengukuran dan pengujian** belum ada. Bab 01 membedakan jumlah langkah dari waktu nyata. Bab 17 menguji hasil dengan kasus batas dan pembanding sederhana.
3. **Topik berulang** bisa dipakai untuk mengingat, bukan mengulang hafalan. Bab 02 menghitung jendela, bab 17 memilih polanya. Bab 03 menjelaskan KMP, bab 16 membandingkannya dengan Z.
4. **Batas model sederhana.** Antrean di memori belum menjamin pekerjaan selamat saat proses mati. Top K belum membuat hasil relevan. Bab 06 dan 18 menunjukkan bagian sistem yang masih perlu dirancang.

## Cara belajar tanpa menghafal

18 bab dibagi menjadi 65 sesi. Pilih sesi di bawah judul. Tombol **Isi sesi** membuka daftar subbab sesi aktif. Progres selesai dihitung per bab, bukan per sesi. Alamat setiap sesi bisa ditandai di browser. Jalankan satu blok kode utuh per percobaan. Gunakan konsol browser atau Node.js untuk JavaScript. Untuk TypeScript, pilih target ES2022 dengan pemeriksaan tipe ketat.

Di Bab 02, coba ubah posisi tiket, lebar jendela, dan tanggal laporan sebelum menekan **Lanjut**. Untuk sesi terakhir, bandingkan pilihan **Laba & rugi** dengan **Semua rugi**. Perhatikan perbedaan antara hari yang sedang diproses dan rentang terbaik sejauh ini.

Untuk mengikuti seri CodeAMPP, buka sesi yang sesuai dengan episode. Gunakan Python untuk mengikuti naskah, lalu bandingkan tab JavaScript dan TypeScript dengan masukan yang sama.

| Episode | Latihan pendamping |
| --- | --- |
| 001–002 | [Filter kamar](#bab-01) dan [pertumbuhan jumlah operasi](#bab-01/2) |
| 003–005 | [Kasus pencarian dan memori](#bab-01/3), lalu [call stack](#bab-01/4) |
| 006–008 | [Indeks dan traversal](#bab-02), lalu [sisip, hapus, dan resize](#bab-02/2) |
| 009–010 | [Bagi dua](#bab-09) dan [batas nilai kembar](#bab-09/2) |
| 011–012 | [Pohon dan array pada min heap dan max heap](#bab-10) |
| 013–014 | [Insert dan bubble up](#bab-10/insert), lalu [extract dan bubble down](#bab-10/extract) |

Di Bab 10, tautan lama [Top K](#bab-10/2) dan [Pencarian AI](#bab-10/3) tetap menuju materi yang sama setelah dua sesi baru disisipkan.

Sisihkan 20 menit: tebak hasil contoh, jalankan simulasi satu langkah, lalu jelaskan perubahan datanya dengan bahasamu sendiri. Salin contoh Python dan ubah satu masukan. Buka pembahasan latihan hanya setelah mencoba. Kamu siap lanjut kalau bisa menyebutkan **kapan teknik ini justru bukan pilihan yang baik**.

## Audit lanjutan: apa yang perlu bisa kamu jelaskan?

Konsep dasarnya sudah ada di silabus. Kekurangan utamanya ada pada asumsi yang belum terlihat, contoh yang saling bergantung, dan pilihan teknik ketika aturan produk berubah. Pakai kolom terakhir untuk menguji pemahaman setelah mencoba simulasi.

| Bab | Bagian yang diperdalam | Uji diri |
| --- | --- | --- |
| 01 | Biaya membangun indeks, ruang tambahan, dan pengukuran | Kalau hanya mencari sekali, apakah indeks masih sepadan? |
| 02 | Pergeseran, batas tanggal, dan rentang negatif | Mengapa rentang terbaik belum tentu tiga hari terbaik? |
| 03 | Normalisasi, KMP, dan frekuensi | Kapan dua judul yang terlihat sama gagal dicocokkan? |
| 04 | Sambungan, LRU, dan pelari Floyd | Mengapa tahu posisi ekor belum cukup untuk menghapusnya? |
| 05 | Dua riwayat, urutan operand, dan harga kembar | Apa bedanya harga lebih tinggi dan setidaknya sama tinggi? |
| 06 | Kapasitas antrean dan kebijakan saat penuh | Bolehkah tugas tertua ditimpa seperti sampel sensor? |
| 07 | ID tak ditemukan, tabrakan laci, dan pemrosesan ulang | Mengapa pernah diterima berbeda dari selesai? |
| 08 | Urutan kunjungan, jalur menu, dan validitas BST | Apakah anak kanan yang lebih besar selalu valid? |
| 09 | Rentang setengah terbuka dan pencarian kapasitas | Bagaimana menjamin setiap iterasi mempersempit rentang? |
| 10 | Perubahan heap, Top K, dan arah skor | Kapan angka terkecil justru hasil terbaik? |
| 11 | Contoh BFS, DFS, Dijkstra, dan dependensi yang berdiri sendiri | Apa beda rute tak tersedia dan biaya nol? |
| 12 | Bukti greedy, interval, dan contoh tandingan | Kapan barang utuh menggagalkan pilihan berdasarkan rasio? |
| 13 | Isi cache, arah pengisian tabel, teks, dan grid | Mengapa kapasitas diproses mundur tetapi kolom grid maju? |
| 14 | Pertumbuhan kombinasi dan pemangkasan cabang | Apakah satu cabang gagal berarti tidak ada solusi? |
| 15 | Semua izin vs salah satu serta validasi mask | Apa hasil syarat kosong? |
| 16 | Pembaruan Fenwick, maksimum, konektivitas, dan Z | Mengapa dua maksimum prefix tidak cukup untuk menghitung maksimum rentang? |
| 17 | Asumsi setiap pola dan pengujian dengan pembanding | Kasus kecil apa yang membongkar kesalahan batas? |
| 18 | Lima fitur, kode mandiri, dan proyek lintas sesi | Bisakah toko paling laris kalah karena waktu antar atau akses jalan? |
