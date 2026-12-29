# Pola pemecahan masalah

## Sesi 1: Two pointers

Pengguna punya saldo 10 ribu dan ingin membeli dua camilan yang totalnya pas. Ada seribu harga. Sebelum menulis dua loop, cari tahu: **apakah harganya sudah terurut?**

### 17.1 Mulai dari solusi paling mudah diperiksa

Untuk daftar kecil, coba setiap pasangan berbeda. Ini O(n²), tetapi mudah dijadikan pembanding. Jangan memakai satu barang dua kali kecuali memang ada stok dua. Sepakati apakah yang dicari satu pasangan, semua pasangan, atau hanya ada dan tidaknya.

```text
Harga (ribu)   1   3   4   6   8
Langkah 1      ↑               ↑    1 + 8 = 9, kurang
Langkah 2          ↑           ↑    3 + 8 = 11, lebih
Langkah 3          ↑       ↑        3 + 6 = 9, kurang
Langkah 4              ↑   ↑        4 + 6 = 10, pas
```

### 17.2 Two pointers: dua telunjuk

Taruh satu telunjuk di angka terkecil dan satu di terbesar. Kalau jumlahnya terlalu kecil, angka kiri bahkan tidak cukup saat dipasangkan dengan yang terbesar. Coret angka kiri. Jika terlalu besar, alasan sebaliknya berlaku untuk kanan. Ini bukti kenapa kita tidak melewatkan jawaban.

```python
def ada_pasangan(harga, target):
    kiri, kanan = 0, len(harga) - 1
    while kiri < kanan:
        total = harga[kiri] + harga[kanan]
        if total == target:
            return True
        if total < target:
            kiri += 1
        else:
            kanan -= 1
    return False

print(ada_pasangan([1, 3, 4, 6, 8], 10))  # True
```

Setiap langkah memperpendek jarak satu posisi. Untuk data terurut, waktu O(n), ruang tambahan O(1). Pada daftar acak kamu bisa mengurutkan dahulu, atau simpan harga yang sudah terlihat dalam set lalu cari `target - harga` sebelum memasukkan harga sekarang. Set rata-rata O(n) waktu tetapi O(n) ruang.

<details>
<summary>Kenapa teknik ini bisa gagal pada [4, 8, 6, 1] dengan target 10?</summary>

Empat ditambah satu terlalu kecil, jadi teknik dua ujung mencoret empat. Padahal empat berpasangan dengan enam. Bukti bahwa angka terakhir adalah yang terbesar tidak lagi berlaku. Urutkan dahulu atau gunakan set.

</details>

## Sesi 2: Sorting

Tiga pesanan memiliki prioritas berbeda. Dua pesanan yang prioritasnya sama harus dilayani sesuai waktu kedatangan. Bagaimana mengurutkan tanpa merusak urutan penting itu?

### 17.3 Mempersiapkan data

Mengurutkan seperti menyusun map menurut tanggal sebelum mengarsipkannya. Di Python, `sorted(data)` membuat daftar baru; `data.sort()` mengubah daftar asli. Untuk data tampilan yang juga dipakai komponen lain, pertimbangkan salinan supaya urutan asli tidak ikut berubah.

```python
pesanan = [("Rani", 2), ("Dio", 1), ("Eka", 2)]
print(sorted(pesanan, key=lambda p: p[1]))
# [('Dio', 1), ('Rani', 2), ('Eka', 2)]
```

Pengurutan Python **stabil**: dua nilai sama mempertahankan urutan relatifnya. Rani tetap sebelum Eka. Jika urutan asal dari API tak menentu, pakai kunci tambahan seperti `(prioritas, id)` agar halaman konsisten. Pastikan harga adalah angka, bukan teks: secara alfabetis `"100"` mendahului `"20"`.

### 17.4 Divide and conquer

**Merge sort** membagi daftar menjadi dua hingga masing-masing tinggal satu elemen. Untuk menggabungkan `[1, 6]` dan `[3, 8]`, ambil kepala lebih kecil: 1, lalu 3, lalu 6, lalu sisa 8. Saat seri, ambil dari kiri agar stabil.

Ada sekitar log₂ n tingkat pembagian. Di setiap tingkat, total elemen yang digabung n, sehingga waktunya O(n log n) dengan ruang bantu array O(n). Ide yang sama berguna saat menyatukan dua aliran log terurut. Berbeda dari DP, dua bagian ini bisa diselesaikan sendiri tanpa saling meminta hasil yang sama.

```python
from heapq import merge

server_a = [(1, "A"), (6, "A")]
server_b = [(3, "B"), (8, "B")]
for waktu, asal in merge(server_a, server_b, key=lambda catatan: catatan[0]):
    print(waktu, asal)  # 1 A, 3 B, 6 A, 8 B
```

Setiap sumber sudah diurutkan menurut kunci yang sama. `merge` mengeluarkan hasil satu per satu tanpa perlu membuat daftar gabungan terlebih dahulu. Untuk dua aliran dengan panjang n dan m, jumlah pekerjaan O(n + m). Kalau salah satu sumber masih acak, menggabungkan seperti ini tidak menjamin urutan akhir benar.

<details>
<summary>Urutan sudah stabil, mengapa pesanan masih meloncat saat pindah halaman?</summary>

Stabil hanya mempertahankan urutan input untuk nilai sama. Jika server mengirim urutan seri yang berbeda pada setiap permintaan, browser tidak tahu urutan sebenarnya. Tetapkan kunci total seperti prioritas, waktu masuk, lalu ID di sisi yang melakukan paginasi.

</details>

## Sesi 3: Pilih pola

Kamu perlu mencari potongan data, tetapi kata “cari” saja belum menentukan algoritmanya. Tentukan lebih dulu apakah elemennya harus bersebelahan, boleh dilompati, atau dihubungkan oleh panah.

### 17.5 Kenali petunjuk, bukan nama soal

| Petunjuk | Pola untuk dicoba | Syarat atau jebakan |
| --- | --- | --- |
| Pasangan dari dua ujung | Two pointers | Urutan harus mendukung keputusan mencoret |
| Total 10 menit terakhir | [Sliding window](02-array.md) | Data waktu terurut, keluarkan yang kedaluwarsa |
| Ada putaran pada jalur tunggal | [Fast & slow pointers](04-linked-list.md) | Tiap langkah hanya satu penerus |
| Bagian bisa diolah independen | Divide and conquer | Biaya menggabungkan perlu dihitung |
| Kombinasi terlalu banyak namun bisa dibagi dua | Meet in the middle | Butuh memori untuk hasil parsial |

Untuk jendela **berukuran berubah**, misalkan cari rentang terpendek dengan jumlah minimal 8 dari `[2, 3, 5]`. Perluas sampai 10, lalu buang 2 karena masih 8. Hasil `[3, 5]`. Strategi menyusut berdasarkan jumlah ini mengandalkan angka nonnegatif. Pada `[-3, 8]`, jumlah keseluruhan tidak mencapai 8 padahal `[8]` valid.

**Meet in the middle:** untuk mencari subset berjumlah 10 dari `[2, 4, 5, 6]`, daftar jumlah kiri `{0,2,4,6}` dan kanan `{0,5,6,11}`. Untuk 4 di kiri, cari 6 di kanan. Dengan 40 barang, buat dua kelompok sekitar sejuta kemungkinan per sisi alih-alih sekitar satu triliun kombinasi penuh. Ruang untuk daftar perantara bisa besar.

### 17.6 Uji aturan geser dengan angka negatif

```python
def panjang_minimum(data, target):
    if target <= 0 or any(x < 0 for x in data):
        raise ValueError("Butuh target positif dan data nonnegatif")
    kiri = total = 0
    terbaik = len(data) + 1
    for kanan, nilai in enumerate(data):
        total += nilai
        while total >= target:
            terbaik = min(terbaik, kanan - kiri + 1)
            total -= data[kiri]
            kiri += 1
    return None if terbaik > len(data) else terbaik

print(panjang_minimum([2, 3, 5], 8))  # 2
print(panjang_minimum([2, 3], 8))     # None
```

Mengapa ada `while` di dalam `for` tetapi tetap linear? Kedua penunjuk hanya bergerak maju. Setiap angka masuk satu kali dan keluar paling banyak sekali. Berbeda dari jendela berukuran tetap di [bab 02](02-array.md), di sini lebarnya berubah mengikuti syarat jumlah.

<details>
<summary>Dari [2, 4, 5, 6], bolehkah 4 dan 6 dipakai bersama untuk target 10?</summary>

Boleh jika pertanyaannya subset atau dua barang berbeda. Tidak untuk segmen berurutan karena ada 5 di tengah. Pastikan arti “kombinasi” disepakati sebelum menulis solusi.

</details>

## Sesi 4: Uji asumsi

Optimasi baru lolos satu contoh yang kamu buat sendiri. Sebelum mengganti kode produksi, adu dengan versi sederhana yang memeriksa semua pasangan posisi berbeda.

### 17.7 Uji dengan pembanding

Versi dua telunjuk hanya menerima daftar terurut. Uji ini sengaja memakai `combinations` sebagai pembanding yang tidak bergantung pada cara membuang kandidat. Jika optimasi keliru, `assert` menyebutkan data yang gagal.

```python
from itertools import combinations

def ada_pasangan(harga, target):
    kiri, kanan = 0, len(harga) - 1
    while kiri < kanan:
        total = harga[kiri] + harga[kanan]
        if total == target:
            return True
        if total < target:
            kiri += 1
        else:
            kanan -= 1
    return False

for data in [[], [5], [5, 5], [-3, 0, 8], [1, 3, 4, 6, 8]]:
    for target in range(-5, 18):
        benar = any(a + b == target for a, b in combinations(data, 2))
        assert ada_pasangan(data, target) == benar, (data, target)
print("115 kasus cocok")
```

Daftar kosong, satu nilai, nilai kembar, angka negatif, dan target tak ditemukan menguji keputusan batas. Baru setelah hasil cocok, ukur waktunya seperti di [bab 01](01-dasar.md). Sertakan biaya sorting bila memang perlu dilakukan di setiap permintaan.

### 17.8 Buat tes yang bisa gagal

Coba sengaja rusak satu syarat, jalankan tes dan lihat masukan pertama yang gagal. Kembalikan syarat yang benar lalu jalankan lagi. Dengan begitu kamu tahu tes memang melindungi perilaku penting. Lolos 115 contoh menambah keyakinan, tetapi bukan bukti untuk semua kemungkinan input.

Apa yang rusak jika kondisi `kiri < kanan` diganti menjadi `kiri <= kanan`?

<details>
<summary>Lihat pembahasan</summary>

Masukan `[5]` dengan target 10 akan dianggap berhasil. Kedua telunjuk menunjuk barang yang sama. Sementara `[5, 5]` memang sah karena ada dua posisi berbeda.

</details>
