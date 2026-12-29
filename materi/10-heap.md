# Heap & Top K

## Sesi 1: Aturan heap

Bayangkan meja petugas yang harus selalu tahu tugas dengan waktu tunggu paling singkat. Petugas tidak butuh seluruh daftar terurut. Ia hanya perlu kandidat terbaik selalu di depan.

### 10.1 Pohon yang hanya menjamin pemenang

**Min heap** adalah pohon biner yang terisi per tingkat dari kiri ke kanan. Setiap induk tidak lebih besar dari anaknya. Akar selalu minimum. **Max heap** membalik aturan: akar selalu maksimum. Tidak ada janji urutan antara dua saudara.

```text
          3           Array: [3, 8, 6, 12, 9]
        /   \         Indeks  0  1  2   3  4
       8     6
      / \
    12   9
```

Di array berindeks nol, anak posisi `i` ada di `2*i + 1` dan `2*i + 2` jika masih dalam batas. Induk selain akar ada di `(i - 1) // 2`. Tidak perlu menyimpan panah antarobjek.

### 10.2 Mengapa operasi heap murah?

- **Peek:** lihat elemen pertama, O(1).
- **Push:** tempel di slot terakhir, tukar ke atas selama melanggar aturan. Memasukkan 2 di bawah 6 membuat 2 naik melewati 6 lalu 3.
- **Pop:** keluarkan akar, pindahkan elemen terakhir ke akar, turunkan dengan menukar bersama anak terkecil sampai rapi. Push dan pop menempuh paling jauh tinggi pohon, O(log n).
- **Heapify:** mulai dari induk terbawah dan rapikan ke arah akar. Mayoritas simpul dekat daun dan hanya bergerak sedikit; total O(n), bukan mengurutkan seluruh array.

```python
from heapq import heapify, heappush, heappop

tugas = [8, 3, 6, 12, 9]
heapify(tugas)
heappush(tugas, 2)
print(tugas[0])         # 2, belum diambil
print(heappop(tugas))   # 2, dikeluarkan
print(tugas[0])         # 3
```

<details>
<summary>Apakah angka terbesar di min heap pasti berada di slot terakhir?</summary>

Tidak. Pada gambar, nilai 12 berada sebelum 9. Aturan hanya membandingkan induk dan anak. Mencari sembarang nilai masih bisa O(n). Berbeda dari BST, cabang kiri bukan berarti semua nilainya lebih kecil daripada cabang kanan.

</details>

## Sesi 2: Top K

Ada satu juta potongan dokumen, tetapi asisten AI hanya boleh membaca tiga yang paling relevan. Untuk apa mengurutkan peringkat ke-700.000 kalau tidak akan dipakai?

### 10.3 Podium dengan penjaga pintu

Bayangkan podium berkapasitas tiga orang. Penjaga hanya perlu tahu **siapa yang skornya terendah di podium**. Kalau pendatang baru lebih baik, keluarkan yang terendah. Kalau tidak, abaikan.

```text
Skor datang      8    3    6    9    4    7
Isi podium      [8] [3,8] [3,8,6] [6,8,9] [6,8,9] [7,8,9]
Ambang penuh                3       6       6       7
```

### 10.4 Memilih tiga skor tertinggi

```python
from heapq import heappush, heapreplace

def top_k(skor, k):
    if k <= 0:
        raise ValueError("k harus positif")
    podium = []
    for nilai in skor:
        if len(podium) < k:
            heappush(podium, nilai)
        elif nilai > podium[0]:
            heapreplace(podium, nilai)
    return sorted(podium, reverse=True)

print(top_k([8, 3, 6, 9, 4, 7], 3))  # [9, 8, 7]
```

Kenapa **min** heap untuk skor **tertinggi**? Kita perlu akses cepat ke anggota yang akan **dikeluarkan**, bukan pemenangnya. Setelah setiap langkah, podium menyimpan sampai k skor terbaik yang sudah terlihat. Elemen keempat 9 menggantikan 3. Nilai 4 gagal melewati ambang baru 6. Nilai 7 berhasil.

Untuk k kecil, ruang O(k) dan pemindaian O(n log k) untuk k ≥ 2. Hanya k hasil akhir yang diurutkan. Untuk k = 1 cukup `max`. Dalam pekerjaan sehari-hari `heapq.nlargest(k, data, key=...)` sering sudah cukup. Kalau hampir semua data ingin diurutkan, `sorted` lebih jelas.

<details>
<summary>Jika k = 3 tetapi hanya ada dua dokumen, apakah perlu mengisi podium dengan skor nol?</summary>

Tidak. Kembalikan dua dokumen yang benar-benar tersedia. Angka nol buatan bisa mengalahkan skor negatif yang sah. Jika produk mensyaratkan tepat tiga hasil, tampilkan bahwa kandidat belum cukup.

</details>

## Sesi 3: Pencarian AI

Dua layanan pencarian mengembalikan angka yang sama. Yang satu mengukur kemiripan, yang lain mengukur jarak. Jika keduanya diurutkan dari angka terbesar, salah satu daftar justru menampilkan hasil terburuk.

### 10.5 Tentukan arah dan pemecah seri

Simpan pasangan skor dan ID dokumen, bukan skor saja. Tentukan pemecah seri jika dua skor sama. Jika layanan mengembalikan **jarak** yang lebih kecil berarti lebih mirip, arah pembanding harus dibalik. Heap tidak menghitung kemiripan dan tidak menghindarkan kita dari menghitung sejuta skor. Mempersempit kandidat adalah persoalan lain.

```python
from heapq import nsmallest

jarak = {"A": 8, "B": 3, "C": 6, "D": 3}
hasil = nsmallest(2, jarak, key=lambda kode: (jarak[kode], kode))
print(hasil)  # ['B', 'D']
```

Angka 3 lebih dekat daripada 6 dan 8. Saat seri kita memilih berdasarkan ID agar urutannya konsisten. Untuk skor kemiripan, gunakan `nlargest` atau ambil `nsmallest` dengan kunci `(-skor, kode)` agar ID terkecil tetap menang saat seri.

### 10.6 Validasi sebelum memilih

Bayangkan dua kandidat teratas merujuk dokumen yang sama. Jika targetnya dua **dokumen berbeda**, singkirkan duplikat berdasarkan ID dokumen dan simpan skor terbaik masing-masing sebelum memilih. Jika tidak, pengguna mungkin hanya melihat satu hasil. Perhitungkan juga ruang untuk menyimpan skor per ID.

Dengan podium `[7, 8, 9]`, datang skor 7 lagi. Haruskah kita menggantinya?

<details>
<summary>Lihat pembahasan</summary>

Jika hanya nilai yang penting, tidak. Kalau dokumen terbaru harus menang saat seri, bandingkan pasangan skor dan waktu. Jika semua yang seri harus masuk, ukuran hasil bisa melebihi k; itu aturan produk yang berbeda.

</details>
