# Binary search

## Sesi 1: Bagi dua

Sebuah log berisi waktu kejadian yang sudah terurut. Kamu perlu memastikan apakah ada kejadian tepat di detik 40. Berapa banyak waktu yang benar-benar perlu diperiksa?

### 9.1 Seperti menebak harga dengan petunjuk

Kalau tebakanmu terlalu besar, semua angka yang lebih besar ikut gugur. **Binary search** memeriksa tengah supaya kira-kira separuh kandidat gugur pada tiap langkah. Ini hanya aman bila ada aturan yang memisahkan dua sisi.

```text
Cari 40      5    12    18    31    40    55    70
Tengah                        31  → cari di kanan
Tengah                                    55  → cari di kiri
Sisa                                 40  → ketemu
```

### 9.2 Versi klasik: cari nomor persis

```python
def cari(data, target):
    kiri, kanan = 0, len(data)
    while kiri < kanan:
        tengah = (kiri + kanan) // 2
        if data[tengah] == target:
            return tengah
        if data[tengah] < target:
            kiri = tengah + 1
        else:
            kanan = tengah
    return None

print(cari([5, 12, 18, 31, 40, 55, 70], 40))  # 4
print(cari([], 40), cari([40], 41))  # None None
```

Rentang kandidat `[kiri, kanan)` menyertakan kiri, **tidak** menyertakan kanan. Jika tengah terlalu kecil, ia sendiri sudah pasti salah, jadi gunakan `tengah + 1`. Kalau terlalu besar, `kanan = tengah` sudah mengecualikannya. Rentang kosong berarti tidak ditemukan. Ini O(log n) waktu untuk array dan O(1) ruang.

<details>
<summary>Kenapa tidak cukup menulis kiri = tengah?</summary>

Uji `[40]` dengan target 41. Kiri 0, kanan 1, tengah 0. Kalau kiri diisi 0 lagi, tidak ada yang berubah. Algoritma tidak berhenti. Pastikan jumlah kandidat selalu berkurang.

</details>

## Sesi 2: Dua batas

Video berhenti di detik ke-42. Ada ribuan baris subtitle dengan waktu mulai terurut. Bagaimana menemukan baris terakhir yang sudah dimulai tanpa membaca dari awal?

### 9.3 Cari yang terakhir sudah mulai

```text
Waktu mulai   5   12   18   31   40   55   70
Tengah                       31                sudah mulai
Sisa                              40   55   70
Tengah                                 55      belum mulai
Sisa                              40           sudah mulai
```

Pada detik 42, kandidatnya mulai di detik 40. Periksa juga waktu berakhir; mungkin layar seharusnya kosong. Contoh ini menganggap subtitle tidak tumpang tindih.

### 9.4 Jika nilainya kembar, cari batas

Pada `[5, 12, 12, 12, 31]`, versi klasik boleh menemukan sembarang 12. Untuk menghitung banyaknya kemunculan, cari dua pagar:

- **Lower bound:** posisi pertama dengan nilai `>= 12`, yaitu 1.
- **Upper bound:** posisi pertama dengan nilai `> 12`, yaitu 4.
- Selisih kedua posisi adalah `4 - 1 = 3`. Jika pagar berada setelah semua data, posisinya `len(data)`.

```python
from bisect import bisect_left, bisect_right

mulai = [5, 12, 18, 31, 40, 55, 70]
i = bisect_right(mulai, 42) - 1
print(mulai[i] if i >= 0 else None)  # 40
print(bisect_left(mulai, 31))  # 3
```

Kenapa `i >= 0` penting? Sebelum detik 5, `i` bernilai -1. Di Python indeks -1 justru mengambil elemen terakhir. Tanpa pemeriksaan ini, penonton melihat akhir film di awal.

<details>
<summary>Riwayat [5, 12, 12, 12, 31]. Berapa kejadian sejak detik 12 hingga sebelum 31?</summary>

Gunakan `bisect_left(data, 31) - bisect_left(data, 12)`. Hasilnya `4 - 1 = 3`. Batas kanan tidak ikut. Kalau 31 juga harus masuk, pakai `bisect_right` untuk batas akhir.

</details>

## Sesi 3: Cari kapasitas

Armada mengirim paket sesuai urutan. Kamu tidak sedang mencari satu angka di dalam daftar, tetapi **kapasitas terkecil yang cukup**. Petunjuk “terlalu kecil” ternyata masih berlaku.

### 9.5 Dua variasi yang sering muncul

**Array berotasi.** `[40, 55, 70, 5, 12, 18, 31]` dulunya terurut lalu dipotong dan disambung. Dengan angka unik, minimal salah satu sisi dari tengah tetap terurut. Tengah 5, sisi kanan `5…31` terurut. Target 55 tidak mungkin di sana; sisakan kiri. Ulangi sampai ketemu. Angka kembar bisa menyamarkan sisi yang terurut dan membuat kasus terburuk O(n).

**Binary search on answer.** Cari kapasitas minimum untuk mengirim paket berbobot `[3, 2, 4]` dalam dua hari, sesuai urutan dan tanpa membelah paket. Kapasitas 4 membutuhkan tiga hari. Kapasitas 5 memungkinkan `[3, 2]` lalu `[4]`. Semua kapasitas lebih besar juga cukup. Kita mencari perubahan pertama dari “tidak” menjadi “ya”.

```python
def cukup(kapasitas):
    hari, isi = 1, 0
    for berat in [3, 2, 4]:
        if berat > kapasitas:
            return False
        if isi + berat > kapasitas:
            hari, isi = hari + 1, 0
        isi += berat
    return hari <= 2

lo, hi = 4, 9  # paket terberat hingga jumlah seluruh berat
while lo < hi:
    mid = (lo + hi) // 2
    if cukup(mid):
        hi = mid
    else:
        lo = mid + 1
print(lo)  # 5
```

Setiap percobaan membaca semua paket. Jadi biayanya O(n log R) untuk rentang kapasitas berukuran R, bukan sekadar O(log n). Tanpa sifat sekali benar selalu benar, teknik ini bisa membuang jawaban yang tepat.

```text
Kapasitas       4     5     6     7     8     9
Cukup?        tidak   ya    ya    ya    ya    ya
                      ↑
                  batas pertama
```

Mulai pada 6: cukup, tetapi mungkin masih terlalu besar. Simpan 6 sebagai kandidat dan coba 5. Masih cukup. Coba 4, ternyata gagal. Karena urutan paket tetap dan berat positif, mengambil sebanyak mungkin paket yang muat per hari tidak memerlukan lebih banyak hari daripada berhenti lebih awal.

### 9.6 Coba sendiri

Kamu hanya mencari satu ID sekali dalam daftar acak. Perlu mengurutkan dahulu?

<details>
<summary>Lihat pembahasan</summary>

Biasanya tidak. Satu scan O(n) lebih sederhana daripada sorting umum O(n log n) lalu pencarian. Jika pertanyaan berulang, pertimbangkan indeks terurut untuk rentang atau map untuk ID persis.

</details>
