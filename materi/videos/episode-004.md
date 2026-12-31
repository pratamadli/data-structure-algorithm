---
episode: "004"
series: DSA Made Simple
brand: CodeAMPP
title: "Space Complexity: Seberapa Banyak Memori yang Dibutuhkan Kode Kita?"
level: Pemula
chapter: "01"
session: 3
section: "1.8 Space complexity: berapa meja yang dibutuhkan?"
web_url: "https://data-structure-algorithm-jade.vercel.app/#bab-01/3"
primary_language: Python
voice_over: id
subtitle: en
target_duration: "06:20"
---

# CodeAMPP — Episode 004: Space Complexity

## Tujuan belajar

- Mengukur memori yang diperlukan bersamaan, bukan menjumlahkan semua alokasi.
- Membedakan input, ruang kerja, output, dan ruang total.
- Mengenali pertumbuhan konstan, linear, dan kuadrat serta biaya memori cache.

## Naskah per segmen

### 00:00–00:35 | Satu meja atau satu gudang?

**Visual:** Dua orang menghitung baris ERROR. Orang pertama menumpuk semua halaman, orang kedua membaca satu lalu menyingkirkannya. Tampilkan jumlah akhir yang sama.

**Narasi (ID):** Kamu diminta menghitung berapa baris bertanda ERROR dalam log lima gigabita. Temanmu membuka seluruh isi file sekaligus. Kamu membacanya sedikit demi sedikit sambil mencatat jumlahnya. Kalian melihat data yang sama dan mendapatkan jawaban yang sama. Tapi kalau ruang di meja terbatas, cara siapa yang bisa selesai tanpa kehabisan tempat?

**Subtitle (EN):** You need to count lines marked ERROR in a five-gigabyte log. Your friend loads the entire file. You read a little at a time and keep a running count. You see the same data and get the same answer. But with limited desk space, who can finish without running out of room?

### 00:35–01:45 | Pisahkan tiga jenis ruang

**Visual:** Gambar tiga area: `Input`, `Kerja`, `Output`. Gunakan empat kartu hotel dari episode 001 dan pindahkan hanya nomor yang lolos ke daftar hasil. Tampilkan `n = 4`, `k = 3`.

**Narasi (ID):** Di episode sebelumnya kita menghitung pemeriksaan. Sekarang kita menghitung apa yang harus tetap ada di memori pada saat paling penuh. Itulah cara kita melihat space complexity. Memakai ulang satu kotak seribu kali berbeda dari menyimpan seribu kotak sekaligus.

Ingat contoh kamar hotel? Empat kartu yang sudah kita terima adalah input space. Untuk memeriksa satu kamar, kita perlu tahu kartu yang sedang dibaca. Tempat bekerja ini disebut auxiliary space. Lalu ada tiga nomor kamar yang dikembalikan ke pengguna. Itu output space.

Di seri ini, kita pisahkan hasil dari ruang kerja. Ruang total mencakup masukan, pekerjaan sementara, dan keluaran yang masih ada bersamaan. Kalau dua nama menunjuk data yang sama, datanya tidak otomatis menjadi dua salinan. Saat membaca analisis orang lain, cek dulu apakah mereka ikut menghitung hasil.

**Subtitle (EN):** Last time we counted checks. Now we count what needs to be in memory at the busiest moment. That's how we'll look at space complexity. Reusing one box a thousand times is different from keeping a thousand boxes at once.

Remember the hotel example? The four room records we received are input space. To check one room, we keep track of the current record. This working memory is auxiliary space. The three room numbers returned to the user take up output space.

In this series, we count the result separately from working memory. Total space includes the input, temporary work, and output that coexist. Two names pointing to the same data don't automatically create two copies. When reading someone else's analysis, check whether they include the result.

### 01:45–03:00 | Satu angka atau semua angka?

**Visual:** Sorot `total`: `0 → 2 → 6 → 12`. Lalu buat daftar kedua dengan tiga slot. Ganti ukuran daftar dari tiga ke enam tanpa mengubah jumlah penghitung.

```python
def jumlah(data):
    total = 0
    for nilai in data:
        total += nilai
    return total

def salin(data):
    return data.copy()

data = [2, 4, 6]
print(jumlah(data))  # 12
print(salin(data))   # [2, 4, 6]
```

**Narasi (ID):** Coba jumlahkan dua, empat, dan enam. Mulai dari nol. Tambah dua, sekarang dua. Tambah empat, sekarang enam. Tambah enam, hasilnya dua belas. Kita hanya perlu nilai total terbaru. Nilai lama tidak disimpan sebagai riwayat.

Anggap setiap angka muat dalam satu slot. Meskipun kita harus mengunjungi n angka, banyaknya tempat kerja tetap konstan. Waktunya O n, ruang kerjanya O satu. Ukuran daftar masukan tetap O n.

Sekarang jalankan fungsi kedua. Kita mengembalikan salinan daftar. Tiga angka memerlukan tiga slot hasil. Enam angka memerlukan enam. Jadi keluarannya O n. Di luar daftar hasil itu, penyalinan ini hanya butuh ruang kerja konstan. Kalau salinan tadi justru dipakai sementara untuk menghitung satu jawaban, salinan itu masuk ruang kerja. Yang menentukan adalah kegunaannya.

**Subtitle (EN):** Add two, four, and six. Start at zero. Add two to get two. Add four to get six. Add six to get twelve. We only need the current total. We're not storing a history of previous totals.

Assume each number fits in one slot. Even though we visit n numbers, working memory stays constant. The time is O(n) and the working space is O(1). The input list still occupies O(n) space.

Now run the second function. We return a copy of the list. Three numbers need three output slots. Six need six. That's O(n) output space. Apart from that result, the copy takes constant working space. If we used the copy temporarily to compute a single answer instead, it would count as working memory. Its purpose matters.

### 03:00–04:05 | Matriks dan panjang sisi

**Visual:** Gunakan simulasi web bagian 1.8. Geser `n` dari 3 ke 6. Di visual kode, isi sel dengan nol; di simulasi, angka adalah nomor slot.

```python
def buat_matriks(n):
    return [[0] * n for _ in range(n)]

matriks = buat_matriks(3)
matriks[0][0] = 1
print(matriks)  # [[1, 0, 0], [0, 0, 0], [0, 0, 0]]
```

**Narasi (ID):** Sekarang bayangkan papan kotak dengan tiga baris dan tiga kolom. Ada sembilan sel. Kalau panjang sisinya menjadi enam, ada berapa? Bukan delapan belas, melainkan tiga puluh enam. Kita menggandakan jumlah baris sekaligus jumlah kolom.

Di Python, bagian dalam membuat satu baris berisi n angka nol. Perulangan di luar membuat baris baru sebanyak n kali. Kita sengaja membuat setiap baris secara terpisah. Saat sel kiri atas diubah menjadi satu, sel di bawahnya tetap nol.

Di sini n adalah panjang sisi. Membuat dan menyimpan n kali n sel butuh waktu dan ruang hasil O n kuadrat. Kalau yang kita hitung hanya tempat bekerja di luar hasil, kita tidak menyimpan papan kedua.

**Subtitle (EN):** Picture a board with three rows and three columns. That's nine cells. What happens when the side length becomes six? Not eighteen cells, but thirty-six. We doubled both the rows and the columns.

In Python, the inner expression makes one row of n zeros. The outer loop creates a fresh row n times. We deliberately create each row separately. When we change the top-left cell to one, the cell below it stays zero.

Here n is the side length. Creating and storing n times n cells takes O(n²) time and output space. If we count only the work outside the result, we're not storing a second board.

### 04:05–04:55 | Log lima gigabita

**Visual:** Di simulasi memori, tampilkan 20 blok berukuran 250 MB. Sorot 20 blok sekaligus di atas dan satu blok bergantian di bawah. Bandingkan dengan cara baca per baris.

**Narasi (ID):** Kembali ke file log. Dalam simulasi, kita punya dua puluh blok, masing-masing dua ratus lima puluh megabita. Memuat semuanya berarti lima ribu megabita. Kalau kita bisa menyelesaikan satu blok lalu melepasnya, cukup satu blok pada satu waktu. Jumlah data yang dibaca tetap sama.

Membaca per baris juga bisa hemat, tetapi ada syaratnya. Kita perlu tempat untuk baris terpanjang. Kalau seluruh file ternyata satu baris raksasa, keuntungannya hilang. Dan kalau kita menyimpan semua baris yang cocok, ruang untuk hasil bisa ikut membesar.

**Subtitle (EN):** Back to the log. Our simulation has twenty blocks of 250 megabytes each. Loading everything takes five thousand megabytes. If we can finish and release each block, we only need one at a time. The amount of data read stays the same.

Reading line by line can also save memory, with a catch. We need room for the longest line. If the file is one giant line, the advantage disappears. And if we keep every matching line, the result can grow too.

### 04:55–05:40 | Cache harga produk

**Visual:** Permintaan pertama membaca harga dari layanan, kedua dari cache. Ubah harga di sumber, tandai salinan lama, lalu hapus dan ambil ulang.

**Narasi (ID):** Kadang kita sengaja memakai lebih banyak memori. Misalnya halaman toko berulang kali meminta harga produk yang sama. Kita simpan hasil pertama di cache. Permintaan berikutnya bisa memakai salinan itu selama masih berlaku, tanpa selalu menghubungi layanan harga.

Apa yang terjadi kalau harga berubah? Kita perlu memperbarui atau membuang salinan lama. Tentukan juga kapan data kedaluwarsa dan berapa banyak produk yang boleh disimpan. Kalau setiap produk cuma dilihat sekali, apakah biaya menyimpan semuanya masih sepadan?

**Subtitle (EN):** Sometimes we deliberately use more memory. Suppose a store page keeps requesting the same product price. We cache the first result. Later requests can reuse that copy while it's valid, without always contacting the pricing service.

What if the price changes? We need to update or discard the old copy. Decide when entries expire and how many products to keep. If every product is viewed only once, is storing them all still worth it?

### 05:40–06:20 | Tantangan dan penutup

**Visual:** Tampilkan tiga kartu tanpa jawaban. Beri jeda sebelum mengungkap `O(1)`, `O(n)`, `O(n²)`. Akhiri dengan gambar tumpukan panggilan.

**Narasi (ID):** Tiga pertanyaan cepat. Satu penghitung yang dipakai ulang, berapa ruang kerjanya? O satu. Salinan berisi n angka yang dikembalikan, berapa ruang keluarannya? O n. Matriks persegi dengan panjang sisi n? O n kuadrat.

Di sesi ketiga Ruang DSA, coba geser ukuran matriks. Lalu pikirkan ini: bagaimana sebuah fungsi bisa menghabiskan memori meski tidak pernah membuat daftar? Di episode berikutnya, kita akan melihat tumpukan panggilan dalam rekursi.

**Subtitle (EN):** Three quick questions. One reusable counter: how much working space? O(1). A returned copy of n numbers: how much output space? O(n). A square matrix with side length n? O(n²).

Try changing the matrix size in session three of Ruang DSA. Then consider this: how can a function run out of memory without creating a list? Next time, we'll look at the call stack in recursion.

## Acuan dan referensi

Hitung slot, bukan ukuran objek Python dalam byte. Matriks kosong untuk `n = 0`; contoh perubahan sel memerlukan `n ≥ 1`. Jika panjang baris terpanjang `L`, membaca per baris memerlukan O(L) ruang kerja ditambah buffer tetap. Model blok mengabaikan biaya tambahan dan mengandaikan data dapat diproses per blok.

- [Ruang DSA — Waktu & memori](https://data-structure-algorithm-jade.vercel.app/#bab-01/3)
- [Ruang DSA — Cache LRU](https://data-structure-algorithm-jade.vercel.app/#bab-04/2)
- [Python FAQ — Multidimensional lists](https://docs.python.org/3/faq/programming.html#how-do-i-create-a-multidimensional-list)
- [Python — File iteration and StringIO](https://docs.python.org/3/library/io.html#io.StringIO)
