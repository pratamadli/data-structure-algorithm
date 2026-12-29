# Struktur data lanjutan

## Sesi 1: Trie

Ketik **ko** di kolom pencarian. Muncul “kopi”, “kota”, dan “kotak”. Kalau katalog punya jutaan kata, bisakah kita langsung menuju rak yang berawalan sama?

### 16.1 Satu jalur untuk satu awalan

Bayangkan lemari berisi laci huruf. Dari laci k, masuk ke laci o. Semua kata di bawah titik itu berawalan ko. Sebuah tanda khusus menunjukkan bahwa suatu jalur sudah menjadi kata lengkap.

```text
akar
 └─ k ─ o ┬─ p ─ i *
          └─ t ─ a * ─ k *
```

“ko” punya jalur tetapi bukan kata lengkap. “kota” adalah kata lengkap sekaligus awalan “kotak”. Tanpa tanda akhir, kita tidak bisa membedakan keduanya.

```python
akar = {}
akhir = None
for kata in ["kopi", "kota", "kotak"]:
    simpul = akar
    for huruf in kata:
        simpul = simpul.setdefault(huruf, {})
    simpul[akhir] = True

def saran(awalan):
    simpul = akar
    for huruf in awalan:
        if huruf not in simpul:
            return []
        simpul = simpul[huruf]

    def baca(cabang, teks):
        if akhir in cabang:
            yield teks
        for huruf, anak in cabang.items():
            if huruf is not akhir:
                yield from baca(anak, teks + huruf)

    return list(baca(simpul, awalan))

print(saran("kot"))  # ['kota', 'kotak']
```

Mencapai awalan sepanjang m perlu rata-rata O(m) pencarian anak. **Mengambil semua saran tidak gratis**: masih perlu menelusuri cabang dan membentuk teks hasil. Trie bisa boros memori karena banyak kamus kecil. Untuk katalog relatif tetap, coba dulu array kata terurut dan `bisect_left`, lalu baca sampai awalan berubah.

### 16.2 Menentukan tiga saran terbaik

Menemukan cabang `ko` belum memberi tahu produk mana yang paling populer. Jika ada 50 ribu kata di bawahnya, membaca semua kata setiap kali pengguna mengetik bisa mahal. Salah satu pilihan adalah menyimpan tiga ID paling populer di setiap simpul yang sering dibuka. Baca lebih murah, tetapi pembaruan popularitas kini perlu memeriksa beberapa simpul.

<details>
<summary>Jika pengguna mengetik “susu”, apakah trie biasa menemukan “kopi susu”?</summary>

Tidak jika yang dimasukkan hanya judul lengkap. Trie ini mencari awalan, bukan kata di tengah. Untuk pencarian per kata gunakan [indeks kata](18-aplikasi.md); untuk awalan setiap kata, masukkan juga token dan simpan ID produknya.

</details>

## Sesi 2: Koreksi data

Laporan kemarin sudah terbit, tetapi kasir baru mengoreksi transaksi hari kedua. Apa yang bisa diperbarui tanpa menghitung ulang seluruh bulan?

### 16.3 Saat angka lama sering dikoreksi

Di [bab 02](02-array.md), prefix sum memudahkan laporan rentang. Jika transaksi hari pertama sering dikoreksi, kita memperbarui terlalu banyak angka. Dua struktur ini menyimpan ringkasan per blok.

### 16.4 Fenwick tree atau Binary Indexed Tree

Untuk penjualan `[4, 2, 7, 1]`, gunakan indeks mulai 1. Setiap posisi menyimpan jumlah blok yang **berakhir** di posisi itu. Panjang blok `i & -i` mengambil bit 1 paling kanan.

```text
Posisi     Blok yang disimpan    Jumlah
1          [1]                      4
2          [1,2]                    6
3          [3]                      7
4          [1,2,3,4]               14
```

Total tiga hari: ambil blok 3, mundur `3 - 1 = 2`, ambil blok 2. Hasil `7 + 6 = 13`. Untuk menambah 5 di hari kedua, perbarui blok 2 lalu `2 + 2 = 4`. Blok 1 dan 3 tidak berubah. Bergerak turun untuk membaca dan naik untuk memperbarui memerlukan O(log n) langkah. Jumlah rentang tetap selisih dua prefix.

```python
bit = [0] * 5

def tambah(i, delta):
    if not 1 <= i < len(bit):
        raise ValueError("Hari di luar rentang")
    while i < len(bit):
        bit[i] += delta
        i += i & -i

def jumlah(i):
    if not 0 <= i < len(bit):
        raise ValueError("Batas di luar rentang")
    total = 0
    while i:
        total += bit[i]
        i -= i & -i
    return total

for i, nilai in enumerate([4, 2, 7, 1], 1):
    tambah(i, nilai)
print(jumlah(3))  # 13
tambah(2, 5)
print(jumlah(3) - jumlah(1))  # 14 untuk hari 2 dan 3
```

Pembaruan menerima **selisih**, bukan nilai pengganti. Mengubah 2 menjadi 7 berarti menambah 5. Jangan memperbarui indeks 0 karena langkah `0 & -0` selalu nol dan perulangan tidak bergerak. Membuat struktur dengan serangkaian `tambah` seperti ini memerlukan O(n log n).

### 16.5 Segment tree

Pecah rentang menjadi dua terus-menerus. Setiap induk meringkas anaknya. Untuk **maksimum**, gambar yang sama menjadi:

```text
             [1..4] max 7
          /              \
     [1..2] 4          [3..4] 7
      /    \            /    \
     4      2          7      1
```

Cari maksimum hari 2–4 dengan menggabungkan daun 2 dan seluruh blok 3–4. Saat hari ketiga berubah, hitung ulang hanya jalur dari daun itu ke akar. Pembaruan satu titik dan pertanyaan rentang O(log n), ruang O(n). Cocok untuk minimum atau maksimum karena dua maksimum prefix tidak bisa dikurangkan seperti jumlah.

<details>
<summary>Coba: maksimum prefix hari pertama 9, maksimum enam hari 9. Berapa maksimum hari 2–6?</summary>

Tidak cukup informasi. Lima hari berikutnya bisa saja semua 1 atau semua 8. Inilah alasan mengapa trik pengurangan untuk jumlah tidak bekerja pada maksimum.

</details>

## Sesi 3: Union-Find

Setiap kali teknisi memasang kabel, sistem perlu menjawab apakah dua lokasi kini bisa saling terhubung. Kita hanya membutuhkan jawaban ya atau tidak, bukan daftar kabel yang dilalui.

### 16.6 Sudah satu kelompok?

Bayangkan kabel A–B dan C–D. Kita punya dua kelompok. Tambah kabel B–C dan semuanya terhubung. **Disjoint Set Union** menyimpan wakil tiap komponen. `find` mengikuti induk hingga wakil. `union` menghubungkan dua wakil jika berbeda.

```python
induk = {x: x for x in "ABCD"}
ukuran = {x: 1 for x in induk}

def find(x):
    if induk[x] != x:
        induk[x] = find(induk[x])
    return induk[x]

def union(a, b):
    a, b = find(a), find(b)
    if a == b:
        return
    if ukuran[a] < ukuran[b]:
        a, b = b, a
    induk[b] = a
    ukuran[a] += ukuran[b]

union("A", "B")
union("C", "D")
print(find("A") == find("D"))  # False
union("B", "C")
print(find("A") == find("D"))  # True
```

Menempelkan kelompok kecil ke besar membatasi tinggi. `find` memendekkan jalur yang sudah dilewati (*path compression*). Gabung dan cek menjadi nyaris konstan secara amortisasi. Struktur ini tidak memberi jalur terpendek dan tidak langsung menangani kabel yang dicabut.

### 16.7 Kelompok bukan jalur

```text
Sebelum B–C   {A, B}    {C, D}
Sesudah B–C   {A, B, C, D}
```

Wakil kelompok bukan lokasi paling penting dan bukan alamat kabel sebenarnya. `find` boleh memindahkan penunjuk induk untuk mempercepat akses. Karena itu jangan gunakan rantai induk untuk menggambar rute fisik.

<details>
<summary>Jika sekarang kabel A–D ditambahkan, apakah jumlah kelompok berubah?</summary>

Tidak. Keduanya sudah punya wakil yang sama. Untuk graph sederhana tak berarah, menambah sisi baru di antara dua simpul yang sudah terhubung membentuk siklus.

</details>

## Sesi 4: KMP & Z

Temukan semua kemunculan `aba` di `ababa`. Jika setelah menemukan satu kata kamu selalu melompat tiga huruf, kemunculan kedua terlewat karena keduanya berbagi huruf a.

### 16.8 Dua cara mengingat kecocokan

[KMP](03-string.md) mengingat panjang awalan pola yang masih cocok **setelah** membaca sebuah karakter. Algoritma **Z** menghitung panjang kecocokan dengan awalan **mulai** dari setiap posisi. Untuk `aba#ababa`, di posisi 4 dan 6 terdapat kecocokan panjang 3, jadi `aba` muncul di indeks 0 dan 2 pada teks setelah `#`.

Pilih pemisah yang tidak ada pada pola maupun teks. Z menyimpan rentang cocok terjauh agar bagian yang sudah diketahui bisa dipakai ulang. Keduanya bisa bekerja dalam O(n + m). Untuk pencarian substring sehari-hari, gunakan pustaka dulu.

### 16.9 Baca tabel Z

```text
Indeks    0 1 2 3 4 5 6 7 8
Gabungan  a b a # a b a b a
Z         0 0 1 0 3 0 3 0 1
```

Untuk contoh ini `Z[0]` disepakati nol. Mulai posisi 4, tiga huruf sama dengan awalan gabungan. Huruf berikutnya b berbeda dari pemisah. Kecocokan kedua mulai posisi 6. Kurangi keduanya dengan panjang `aba#`, yaitu 4, agar kembali ke indeks teks.

```python
def z_teks(teks):
    z = [0] * len(teks)
    kiri = kanan = 0
    for i in range(1, len(teks)):
        if i < kanan:
            z[i] = min(kanan - i, z[i - kiri])
        while i + z[i] < len(teks) and teks[z[i]] == teks[i + z[i]]:
            z[i] += 1
        if i + z[i] > kanan:
            kiri, kanan = i, i + z[i]
    return z

print(z_teks("aba#ababa"))  # [0, 0, 1, 0, 3, 0, 3, 0, 1]
```

`[kiri, kanan)` adalah rentang yang sudah diketahui sama dengan awalan. Di dalamnya kita boleh menyalin hasil lama sampai batas kanan. Setelah itu harus mencocokkan huruf baru. Batas kanan hanya bergerak maju.

<details>
<summary>Berapa kali “aa” muncul di “aaaa” jika tumpang tindih diperbolehkan?</summary>

Tiga kali: indeks 0, 1, dan 2. Jika hanya menghitung potongan yang tidak bertumpuk, hasilnya dua. Pastikan kebutuhan produk jelas sebelum memilih fungsi pencarian.

</details>
