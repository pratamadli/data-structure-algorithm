# Panduan belajar DSA

Kalau besok kamu harus mempercepat halaman pesanan, kamu lebih butuh tahu kenapa kode memeriksa daftar berkali-kali daripada bisa menulis algoritma Sudoku. Itu dasar penilaian [silabus asli](../data-structure-algorithm.md) ini: pekerjaan frontend, backend, dan aplikasi AI, bukan lomba pemrograman.

## Cara menjalankan web lokal

Dari folder `dsa`, gunakan Node.js 22.12+ atau 24 dan jalankan:

```sh
npm install
npm run dev
```

Buka alamat lokal yang tercetak di terminal. Setelah instalasi, materi, font, dan simulasi tidak membutuhkan internet. Progres disimpan di browser untuk alamat tersebut, bukan di akun. Untuk versi statis, jalankan `npm run build` lalu `npm run preview`. Contoh Python 3.10+ bisa disalin dan dijalankan sendiri, tanpa paket tambahan.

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

18 bab dibagi menjadi 63 sesi. Pilih sesi di bawah judul. Tombol **Isi sesi** membuka daftar subbab sesi aktif. Progres selesai dihitung per bab, bukan per sesi. Alamat setiap sesi bisa ditandai di browser. Setiap blok Python dan JavaScript bisa dijalankan sendiri. Gunakan konsol browser atau Node.js untuk contoh JavaScript.

Di Bab 02, coba ubah posisi tiket, lebar jendela, dan tanggal laporan sebelum menekan **Lanjut**. Untuk sesi terakhir, bandingkan pilihan **Laba & rugi** dengan **Semua rugi**. Perhatikan perbedaan antara hari yang sedang diproses dan rentang terbaik sejauh ini.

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
