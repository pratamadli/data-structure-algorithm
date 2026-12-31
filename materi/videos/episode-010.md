---
episode: "010"
series: DSA Made Simple
brand: CodeAMPP
title: "Variasi Binary Search: Kemunculan Pertama, Terakhir, dan Dua Batas"
level: Pemula
chapter: "09"
session: 2
section: "9.4 Jika nilainya kembar, cari batas"
web_url: "https://data-structure-algorithm-jade.vercel.app/#bab-09/2"
primary_language: Python
voice_over: id
subtitle: en
target_duration: "06:20"
---

# CodeAMPP — Episode 010: Dua Batas Binary Search

## Tujuan belajar

- Membedakan posisi sisip dari indeks kemunculan pertama dan terakhir.
- Menelusuri keputusan saat nilai tengah sama dengan target pada kedua pencarian batas.
- Menghitung jumlah kecocokan dan menerapkan dua batas pada filter harga.

## Naskah per segmen

### 00:00–00:35 | Ketemu satu, ada berapa?

**Visual:** Susun enam kartu harga `[1, 2, 2, 2, 4, 5]` dalam ribuan rupiah. Beri indeks 0 sampai 5. Buka kartu indeks 3, lalu sorot dua kartu lain dengan harga sama.

**Narasi (ID):** Kamu sedang membuat filter harga untuk sebuah toko. Enam produknya sudah diurutkan dari yang termurah. Di layar, harga ditulis dalam ribuan rupiah. Cari harga dua ribu dengan cara kemarin. Tebakan pertama, indeks tiga, langsung cocok! Tapi di tombol filter kita ingin menulis jumlah produk yang cocok. Apa kita harus berjalan mundur dan menghitung satu per satu?

**Subtitle (EN):** You're building a price filter for a store. Its six products are already sorted from cheapest to most expensive. Prices on screen are in thousands of rupiah. Search for two thousand using yesterday's method. The first guess, index three, is already a match! But we want the filter button to show how many products match. Do we have to walk backward and count them one by one?

### 00:35–01:35 | Garis sebelum angka dua

**Visual:** Mulai dari `[0, 6)`. Gambar garis batas di sela kartu, bukan di atas angka. Tampilkan rentang setelah membaca `mid` berturut-turut 3, 1, 0. Pertahankan garis terakhir di posisi 1.

```text
lower: [0, 6) → [0, 3) → [0, 1) → [1, 1)
```

**Narasi (ID):** Bayangkan kita akan menyisipkan satu produk baru sebelum semua produk lain yang harganya sama. Di mana kita harus membuka ruang? Kita mencari posisi pertama dengan harga lebih besar dari atau sama dengan dua. Namanya lower bound.

Kita tetap memakai rentang setengah terbuka. Low mulai di nol, high di enam. Di indeks tiga kita melihat dua. Jangan berhenti. Posisi tiga mungkin jawabannya, tapi mungkin ada dua yang lebih awal. Geser high ke tiga.

Indeks tengah berikutnya satu. Isinya juga dua. Geser high ke satu. Sekarang tinggal indeks nol. Harganya satu, terlalu kecil. Low maju ke satu. Kedua batas bertemu. Di sinilah kita meletakkan garis pertama.

**Subtitle (EN):** Imagine inserting a new product before all the other products at the same price. Where should we make room? We're looking for the first position with a price greater than or equal to two. That's the lower bound.

We still use a half-open interval. Low starts at zero and high at six. At index three we see a two. Don't stop. Position three could be the answer, but there might be an earlier two. Move high to three.

The next middle index is one. It holds another two. Move high to one. Now only index zero remains. Its price is one, too small. Low advances to one. The boundaries meet. That's where we draw the first line.

### 01:35–02:30 | Garis setelah angka dua

**Visual:** Pertahankan garis `lower` dengan warna berbeda. Mulai ulang pencarian di seluruh array. Gerakkan `mid` ke 3, 5, 4. Saat garis kedua berhenti, beri warna hanya pada indeks 1, 2, 3.

```text
upper: [0, 6) → [4, 6) → [4, 5) → [4, 4)
```

**Narasi (ID):** Sekarang sisipkan produk tadi setelah semua harga yang sama. Kita mencari posisi pertama dengan harga yang benar-benar lebih besar dari dua. Ini upper bound.

Mulai lagi dari seluruh daftar. Di indeks tiga, kita kembali melihat dua. Kali ini kita justru melewatinya. Low maju ke empat. Indeks lima berisi lima, terlalu besar, jadi high turun ke lima. Indeks empat berisi empat, juga lebih besar dari dua. Turunkan high ke empat.

Kedua batas pencarian bertemu di empat. Perhatikan, indeks empat adalah tempat harga berikutnya dimulai. Itu bukan indeks terakhir yang berisi dua.

**Subtitle (EN):** Now insert that product after all the equal prices. We're looking for the first position with a price strictly greater than two. That's the upper bound.

Start again with the whole list. At index three we see a two again. This time we skip it. Low advances to four. Index five holds five, which is too large, so high drops to five. Index four holds four, also greater than two. Move high down to four.

The search boundaries meet at four. Notice that index four is where the next price begins. It's not the last index holding a two.

### 02:30–03:40 | Satu fungsi untuk dua batas

**Visual:** Tampilkan kode Python per fungsi. Pasangkan `kanan=False` dengan `<` dan `kanan=True` dengan `<=`. Saat menampilkan hasil pertama, beri label `lower, upper, first, last, count` tepat di atas lima nilai.

```python
def batas(data, target, kanan=False):
    low, high = 0, len(data)
    while low < high:
        mid = (low + high) // 2
        lewati = data[mid] <= target if kanan else data[mid] < target
        if lewati:
            low = mid + 1
        else:
            high = mid
    return low

def kemunculan(data, target):
    lower = batas(data, target)
    upper = batas(data, target, kanan=True)
    first = lower if lower < upper else None
    last = upper - 1 if lower < upper else None
    return lower, upper, first, last, upper - lower

harga = [1, 2, 2, 2, 4, 5]
print(kemunculan(harga, 2))  # (1, 4, 1, 3, 3)
print(kemunculan(harga, 3))  # (4, 4, None, None, 0)
print(kemunculan([], 2))  # (0, 0, None, None, 0)
print(kemunculan([2, 2, 2], 2))  # (0, 3, 0, 2, 3)
```

**Narasi (ID):** Di Python kita cukup menulis satu fungsi pencari batas. Perhatikan variabel lewati. Untuk garis kiri, kita hanya melewati nilai yang lebih kecil dari target. Untuk garis kanan, kita juga melewati nilai yang sama. Hanya keputusan saat sama yang berubah.

Panggil fungsi itu dua kali. Sekarang kita punya garis di posisi satu dan empat. Ada berapa kartu di antaranya? Empat dikurangi satu, hasilnya tiga. Kita tidak perlu menambah satu karena garis kanan tidak ikut.

Karena ada kecocokan, kemunculan pertama ada di indeks satu. Untuk yang terakhir, mundur satu posisi dari empat, jadi indeks tiga. Di layar, dua angka terakhir kebetulan sama. Yang satu menunjukkan indeks terakhir, yang satu lagi jumlah produk.

**Subtitle (EN):** In Python we only need one function to find both boundaries. Look at the variable called lewati, meaning “skip.” For the left line, skip only values below the target. For the right line, also skip equal values. Only the decision on equality changes.

Call that function twice. Now we have lines at positions one and four. How many cards lie between them? Four minus one gives three. We don't add one because the right boundary is excluded.

Since we have a match, the first occurrence is at index one. For the last one, step back one position from four to index three. The final two numbers on screen happen to be equal. One is the last index and the other is the product count.

### 03:40–04:35 | Kalau harganya tidak ada

**Visual:** Jalankan tiga pemanggilan terakhir. Tumpuk kedua garis sebelum harga 4 untuk target 3. Kosongkan deret, lalu tampilkan tiga angka 2. Pada kasus terakhir, gambar garis kanan di luar kartu terakhir.

**Narasi (ID):** Coba ganti target menjadi tiga. Kedua garis berhenti di posisi empat, tepat sebelum harga empat. Itu tempat yang cocok untuk menyisipkan tiga, tapi belum ada produk seharga tiga. Jumlahnya nol. Untuk indeks pertama dan terakhir, kita mengembalikan None. Kalau langsung mengurangi batas kanan dengan satu, kita malah menunjuk harga dua.

Bagaimana kalau daftarnya kosong? Kedua garis ada di nol. Hasilnya tetap tidak ada kecocokan. Sebaliknya, kalau ketiga harga semuanya dua dan kita mencari dua, garisnya ada di nol dan tiga. Indeks pertama nol, indeks terakhir dua, jumlahnya tiga.

**Subtitle (EN):** Try changing the target to three. Both lines stop at position four, just before the price of four. That's the right place to insert three, but no product costs three yet. The count is zero. We return None for both the first and last indices. If we simply subtracted one from the right boundary, we'd point to a price of two instead.

What if the list is empty? Both lines are at zero. There are still no matches. Conversely, if all three prices are two and we search for two, the lines are at zero and three. The first index is zero, the last is two, and the count is three.

### 04:35–05:30 | Dari kode manual ke pustaka

**Visual:** Bandingkan dua hasil pertama dengan dua kolom batas dari fungsi manual. Untuk target 6, tandai posisi sisip 6 di kanan daftar. Tampilkan `O(log n)` untuk pencarian dan `O(k)` untuk menyalin `k` hasil.

```python
from bisect import bisect_left, bisect_right

def dua_batas(data, target):
    return bisect_left(data, target), bisect_right(data, target)

harga = [1, 2, 2, 2, 4, 5]
print(dua_batas(harga, 2))  # (1, 4)
print(dua_batas(harga, 3))  # (4, 4)
print(dua_batas(harga, 6))  # (6, 6)
print(dua_batas([], 2))  # (0, 0)
```

**Narasi (ID):** Untuk pekerjaan sehari-hari, Python sudah menyediakan bisect left dan bisect right. Keduanya menghasilkan posisi sisip yang sama dengan fungsi manual tadi. Cari enam, misalnya. Kedua hasilnya enam, panjang daftar. Jangan membaca indeks enam karena kartunya tidak ada.

Dua pencarian biner tetap membutuhkan waktu logaritmik dan ruang kerja konstan. Kalau hanya ingin menampilkan jumlah produk, cukup kurangkan kedua batas. Kalau ingin menyalin produknya, ada pekerjaan tambahan untuk setiap hasil. Di toko sungguhan, filter bisa melibatkan kueri basis data, indeks, dan pembagian hasil ke beberapa halaman.

**Subtitle (EN):** For everyday work, Python already provides bisect left and bisect right. They give the same insertion positions as our manual function. Search for six, for example. Both results are six, the length of the list. Don't read index six because there's no card there.

Two binary searches still take logarithmic time and constant working space. If you only want to display the product count, just subtract the two boundaries. If you want to copy the products, there's extra work for each result. In a real store, filtering may involve database queries, indexes, and splitting results across pages.

### 05:30–06:20 | Tantangan dan penutup

**Visual:** Kembalikan enam kartu semula. Tampilkan filter `2 ≤ harga ≤ 4`. Jeda lima detik. Letakkan garis sebelum 2 pertama dan sesudah 4, lalu sorot `[2, 2, 2, 4]`. Tutup dengan tautan sesi kedua.

**Narasi (ID):** Sekarang coba pasang filter dari dua sampai empat ribu rupiah. Harga empat ribu ikut dihitung. Di mana kedua garisnya? Berapa produk yang lolos?

Untuk awal, cari lower bound dari dua, yaitu satu. Untuk akhir, cari upper bound dari empat, yaitu lima. Lima dikurangi satu menghasilkan empat produk. Kalau memakai lower bound di kedua ujung, harga empat ribu justru tertinggal.

Coba geser batasnya sendiri di bagian 9.4 Ruang DSA. Di episode berikutnya, kita akan melihat bagaimana min heap menjaga nilai terkecil tetap di atas.

**Subtitle (EN):** Now set the filter from two thousand to four thousand rupiah, including four thousand. Where do the two lines go? How many products make the cut?

For the start, find the lower bound of two, which is one. For the end, find the upper bound of four, which is five. Five minus one gives four products. If we used the lower bound at both ends, we'd leave out the four-thousand-rupiah product.

Try moving the boundaries yourself in section 9.4 of Ruang DSA. Next time we'll see how a min heap keeps the smallest value at the top.

## Acuan dan referensi

Python 3.10+. Untuk `n` harga terurut, dua pencarian batas memakai waktu O(log n) dan ruang kerja O(1), di luar masukan dan hasil berukuran tetap. Indeks yang tidak ada ditandai `None` (`null` di JS/TS). Menyalin `k` produk memerlukan tambahan waktu dan ruang O(k). `findIndex` pada contoh pembanding JS/TS di web memindai secara linear.

- [Ruang DSA — Dua batas, 9.4](https://data-structure-algorithm-jade.vercel.app/#bab-09/2)
- [Python — `bisect_left`, `bisect_right`, dan contoh pencarian](https://docs.python.org/3/library/bisect.html)
- [NIST — Binary search](https://xlinux.nist.gov/dads/HTML/binarySearch.html)
