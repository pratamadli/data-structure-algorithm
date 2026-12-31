---
episode: "002"
series: DSA Made Simple
brand: CodeAMPP
title: "Time Complexity & Big-O: Kenapa Ada Kode yang Lebih Cepat?"
level: Pemula
chapter: "01"
session: 2
section: "1.5–1.6 Membaca Big O"
web_url: "https://data-structure-algorithm-jade.vercel.app/#bab-01/2"
primary_language: Python
voice_over: id
subtitle: en
target_duration: "06:10"
---

# CodeAMPP — Episode 002: Time Complexity & Big-O

## Tujuan belajar

- Memilih ukuran input dan operasi yang dihitung.
- Membedakan O(1), O(n), dan O(n²) dari jumlah pekerjaan.
- Menjelaskan kapan set membantu mendeteksi username kembar dan apa biayanya.

## Naskah per segmen

### 00:00–00:35 | Dari empat kamar ke sepuluh ribu

**Visual:** Kembalikan empat kartu kamar episode 001. Gandakan menjadi delapan, lalu perkecil menjadi daftar panjang. Ganti stopwatch dengan penghitung pemeriksaan.

**Narasi (ID):** Ingat aplikasi hotel kita? Untuk menampilkan semua kamar yang tersedia, kita memeriksa empat kamar. Sekarang bayangkan hotel itu bergabung dengan ratusan hotel lain. Daftarnya tumbuh sampai sepuluh ribu kamar. Kodenya sama persis. Bagian mana yang jadi lebih berat? Sebelum membuka stopwatch, coba hitung berapa kali program harus membaca status kamar.

**Subtitle (EN):** Remember our hotel app? We checked four rooms to list every available one. Now imagine hundreds of hotels joining in. The list grows to ten thousand rooms. The code hasn't changed. Which part gets more expensive? Before starting a stopwatch, count how many room statuses the program has to read.

### 00:35–01:25 | Apa yang bertambah?

**Visual:** Tandai `n = jumlah kamar`. Geser penghitung `4 → 8 → 16`. Tampilkan dua laptop dengan waktu berbeda tetapi jumlah pemeriksaan sama.

**Narasi (ID):** Kita beri nama ukuran masukannya. Di sini, n adalah jumlah kamar. Satu operasi yang kita amati adalah memeriksa satu status. Untuk delapan kamar kita melakukan delapan pemeriksaan. Untuk enam belas kamar, enam belas pemeriksaan. Hubungan antara ukuran input dan jumlah pekerjaan ini disebut time complexity.

Big O adalah cara menuliskan batas atas laju pertumbuhan itu ketika input membesar. Kita pilih batas yang cukup dekat dengan pola kerjanya. Dua laptop bisa menyelesaikan tugas dalam waktu berbeda, tetapi keduanya tetap memeriksa enam belas kamar. Jadi Big O tidak memberi tahu kita berapa detik aplikasi akan berjalan.

**Subtitle (EN):** Let's name the input size. Here, n is the number of rooms. One operation is checking one status. Eight rooms take eight checks. Sixteen rooms take sixteen checks. This relationship between input size and work is called time complexity.

Big O describes an upper bound on how that work grows as the input gets larger. We choose a bound that closely reflects the pattern. Two laptops may finish at different times, but both still check sixteen rooms. Big O doesn't tell us how many seconds the app will take.

### 01:25–02:15 | O(1) dan O(n)

**Visual:** Beri indeks pada tiga kartu nama. Sorot satu kartu, lalu gerakkan penunjuk melewati semua kartu. Tampilkan hasil setiap baris secara terpisah.

```python
pengguna = ["Ayu", "Bima", "Citra"]
print(pengguna[0])  # Ayu
for orang in pengguna:
    print(orang)  # Ayu, Bima, Citra pada baris terpisah
```

**Narasi (ID):** Sekarang kita pakai daftar pengguna. Kalau aku minta nama di indeks nol, kamu langsung membuka posisi itu. Selama indeksnya valid, menambah seribu pengguna di belakang tidak menambah posisi yang harus dibuka. Kita sebut akses ini O satu, atau konstan. Konstan tidak berarti komputer menjalankan tepat satu instruksi.

Sekarang aku minta kamu membacakan semua nama. Satu nama baru berarti satu kunjungan lagi. Kalau jumlah pengguna dua kali lipat, jumlah kunjungannya juga dua kali lipat. Ini O n, atau linear. Kita menghitung kunjungan, bukan lamanya mencetak setiap huruf.

**Subtitle (EN):** Let's use a list of users. If I ask for the name at index zero, you go straight there. As long as the index is valid, adding a thousand users at the end doesn't change how many positions you open. That's O(1), or constant time. Constant doesn't mean exactly one machine instruction.

Now read every name aloud. One more name means one more visit. Double the users and you double the visits. That's O(n), or linear time. We're counting visits, not the time to print every letter.

### 02:15–03:30 | Dua loop, dua pola

**Visual:** Pada simulasi 1.6, pilih tiga orang dan dua produk. Tampilkan tabel pasangan baris demi baris. Lalu ubah ke `3 × 3` dan `6 × 6`. Beri jeda sebelum membuka total.

```python
pengguna = ["Ayu", "Bima", "Citra"]
produk = ["Kopi", "Teh"]
langkah = 0
for orang in pengguna:
    for barang in produk:
        langkah += 1
print(langkah)  # 6
```

**Narasi (ID):** Ada tiga pengguna dan dua produk. Ayu dipasangkan dengan kopi dan teh. Bima juga. Citra juga. Berapa pasangan? Enam. Sekarang baca ketiga nama dua kali, tanpa memasangkannya dengan produk. Hasil hitungannya juga enam. Apakah dua program ini tumbuh dengan cara yang sama?

Kalau kita membaca daftar dua kali secara bergantian, kita melakukan dua kali n kunjungan. Faktor dua tetap, jadi polanya linear. Tapi untuk pasangan, setiap orang memulai lagi seluruh daftar produk. Dengan n orang dan m produk, ada n kali m pasangan.

Kalau kedua daftar sama-sama panjangnya n, tiga kali tiga menghasilkan sembilan. Enam kali enam menghasilkan tiga puluh enam. Ukuran masing-masing dua kali lipat, pekerjaan empat kali lipat. Itulah O n kuadrat. Kalau produknya selalu dua, bagaimana? Dua kali n saja. Jadi, jangan menebak kompleksitas hanya dengan menghitung jumlah loop.

**Subtitle (EN):** We have three users and two products. Pair Ayu with coffee and tea. Do the same for Bima and Citra. How many pairs? Six. Now read the three names twice, without pairing them with products. That's also six visits. Do these programs grow the same way?

Two consecutive passes take twice n visits. Two is a fixed factor, so growth is linear. But when pairing items, every user starts a full pass over the products. With n users and m products, we have n times m pairs.

If both lists have length n, three times three gives nine. Six times six gives thirty-six. Double both sizes and the work quadruples. That's O(n²). What if we always have just two products? Only twice n. Don't guess complexity by counting loops.

### 03:30–04:55 | Registrasi: username kembar

**Visual:** Bandingkan pasangan nama dengan catatan set. Tampilkan set kosong, lalu `{ayu}`, lalu `{ayu, bima}`. Saat `ayu` muncul lagi, sorot pemeriksaan sebelum penambahan. Tampilkan juga contoh tanpa duplikat.

```python
def ada_duplikat(nama):
    terlihat = set()
    for akun in nama:
        if akun in terlihat:
            return True
        terlihat.add(akun)
    return False

print(ada_duplikat(["ayu", "bima", "ayu"]))  # True
print(ada_duplikat(["ayu", "bima"]))         # False
```

**Narasi (ID):** Misalnya kita memeriksa daftar username sebelum mengimpor akun. Kita bisa membandingkan nama pertama dengan semua nama setelahnya, nama kedua dengan semua nama setelahnya, dan seterusnya. Kalau semuanya unik, untuk empat nama ada tiga tambah dua tambah satu perbandingan. Untuk daftar panjang, pola ini kuadrat.

Bagaimana kalau kita membawa catatan? Di Python, buat set kosong. Nama pertama, ayu, belum ada. Catat. Berikutnya bima, belum ada juga. Catat. Sekarang muncul ayu lagi. Kali ini namanya sudah ada. Kita langsung mengembalikan benar. Kalau seluruh daftar habis tanpa pengulangan, hasilnya salah.

Kenapa kita mengecek sebelum menambahkan nama? Kalau urutannya dibalik, nama pertama pun akan terlihat seperti duplikat. Kalau kamu biasa memakai JavaScript, pemeriksaan dengan kata `in` pada set Python ini mirip memanggil `has` pada Set.

**Subtitle (EN):** Suppose we're checking usernames before importing accounts. We could compare each name with every name after it. If all four names are unique, that's three plus two plus one comparisons. For a long list, this pattern is quadratic.

What if we keep a record? Start with an empty Python set. The first name, ayu, isn't there. Add it. Next comes bima. Add that too. Now ayu appears again. It's already in the set, so we immediately return true. If we reach the end without a repeat, we return false.

Why check before adding the name? Reverse the order and even the first name looks like a duplicate. If you know JavaScript, Python's `in` check on a set is like calling `has` on a Set.

### 04:55–05:30 | Apa harga catatan itu?

**Visual:** Tampilkan `O(n)` waktu rata-rata dan `O(n)` ruang maksimum. Bedakan `Ayu` dan `ayu` pada kartu.

**Narasi (ID):** Anggap panjang username dibatasi, lalu mengecek dan menambah anggota set rata-rata butuh waktu konstan. Satu putaran penuh berarti O n waktu rata-rata. Tapi catatannya bisa menyimpan sampai n nama berbeda. Kita menukar memori untuk mengurangi perbandingan. Contoh ini membedakan huruf besar dan kecil. Untuk registrasi sungguhan, tentukan dulu aturan penulisan dan pastikan penyimpanan juga menjaga keunikan.

**Subtitle (EN):** Assume usernames have bounded length and set lookups and insertions take constant time on average. A full pass takes O(n) time on average. But the set may hold up to n distinct names. We trade memory for fewer comparisons. Our example is case-sensitive. For a real registration system, define the naming rules and enforce uniqueness in storage too.

### 05:30–06:10 | Tantangan dan penutup

**Visual:** Tampilkan pertanyaan satu per satu, jeda tiga detik setiap kali. Tutup dengan Ruang DSA 1.6 dan teaser episode 003.

**Narasi (ID):** Coba jawab tiga pertanyaan. Baca satu indeks yang valid? Konstan. Kunjungi seluruh daftar sekali? Linear. Pasangkan setiap elemen dengan semua elemen dari daftar lain yang sama panjang? Kuadrat.

Di bagian 1.6 Ruang DSA, coba ubah jumlah pengguna tanpa mengubah jumlah produk. Tebak dulu hasilnya. Di episode berikutnya, kita akan mencari satu nama. Kenapa kadang cukup satu langkah, tapi kadang harus membuka seluruh daftar?

**Subtitle (EN):** Try three questions. Read one valid index? Constant. Visit the entire list once? Linear. Pair every item with every item in another list of the same length? Quadratic.

In section 1.6 of Ruang DSA, change the user count while keeping the product count fixed. Predict the result first. Next time, we'll look for one name. Why does it sometimes take one step and sometimes the entire list?

## Acuan dan referensi

Untuk editor: jangan gunakan tinggi grafik sebagai waktu nyata. Pada daftar kosong, deteksi duplikat menghasilkan `False`; jangan menjalankan akses indeks nol pada daftar kosong.

- [Ruang DSA — Membaca Big O](https://data-structure-algorithm-jade.vercel.app/#bab-01/2)
- [NIST — Big-O notation](https://xlinux.nist.gov/dads/HTML/bigOnotation.html)
- [Python — Sets](https://docs.python.org/3/tutorial/datastructures.html#sets)
