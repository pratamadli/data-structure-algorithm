# Array & sliding window

## Sesi 1: Indeks & traversal

Kamu membuat dasbor toko kopi. Atasanmu bertanya, “Berapa gelas yang terjual hari Rabu?” Lalu, “Hari apa kita menjual tujuh gelas?” Jawabannya ada di kotak yang sama, tetapi **cara mencarinya berbeda**.

### 2.1 Loker bernomor, bukan kotak misteri

Bayangkan lima loker berjajar. Nomor di pintu adalah **indeks**, angka di dalamnya adalah **nilai**. Hari pertama kita taruh di loker 0. Untuk mencapai loker 2 dari awal, kita bergeser dua tempat. Itu sebabnya posisi ketiga punya indeks 2.

```text
Hari        Sen    Sel    Rab    Kam    Jum
Indeks       0      1      2      3      4
Isi        [ 4 ]  [ 2 ]  [ 7 ]  [ 1 ]  [ 5 ]
                           ↑
                     jual[2] = 7
```

**Array** menyimpan elemen berdasarkan posisi. Pada array klasik, ukuran setiap slot sama. Komputer bisa menghitung lokasi slot tujuan dari alamat awal dan ukuran slot, tanpa membaca isi setiap slot sebelumnya.

Di Python kita memakai `list`. Pada CPython, implementasi Python yang umum dipakai, list adalah array dinamis berisi **referensi**. Ibarat loker berisi kartu lokasi barang: kartunya berjajar, tetapi barang aslinya tidak harus bersebelahan. Array dinamis bisa bertambah panjang.

```python
jual = [4, 2, 7, 1, 5]
print(len(jual))   # 5 elemen
print(jual[2])     # 7: Rabu
print(jual[-1])    # 5: elemen terakhir
print(jual[1:4])   # [2, 7, 1]: Selasa sampai Kamis
```

`[1:4]` dibaca **mulai di indeks 1, berhenti sebelum 4**. Jadi ada `4 - 1 = 3` elemen. Ini disebut *slice*. Di Python, mengambil satu elemen list adalah O(1), tetapi mengambil potongan sepanjang k membuat list baru berisi k referensi: O(k) waktu dan ruang.

**Jebakan saat pindah bahasa:** Python `jual[-1]` mengambil elemen terakhir. Untuk array JavaScript biasa, gunakan `jual.at(-1)`. Mengakses `jual[5]` pada list Python di atas memicu `IndexError` karena indeks terakhir adalah `len(jual) - 1`.

### 2.2 Traversal: waktu kita harus membuka loker

Untuk menjawab pertanyaan tentang Rabu, kita tahu posisinya. Untuk mencari hari pertama dengan tujuh penjualan, kita hanya tahu isinya. Pilih **Cari nilai 7** di simulasi. Lalu coba **Cari nilai 9**. Kapan kamu bisa yakin angka 9 tidak ada?

```python
def cari_hari(data, target):
    for i, nilai in enumerate(data):
        if nilai == target:
            return i
    return None

jual = [4, 2, 7, 1, 5]
print(cari_hari(jual, 7))  # 2
print(cari_hari(jual, 9))  # None
```

**Traversal** berarti menelusuri elemen satu demi satu. `enumerate` memberi indeks dan nilai sekaligus. Begitu cocok, `return` menghentikan pencarian. Jika tidak ada, semua elemen terpaksa diperiksa. Ingat [Bab 1](01-dasar.md): terbaik O(1), terburuk O(n), ruang tambahan O(1).

Kalau `cari_hari` mengembalikan `0`, itu jawaban sah. Jangan memakai `if hasil:` untuk mengecek keberhasilan, karena Python juga menganggap nol bernilai salah. Gunakan `if hasil is not None:`.

### 2.3 Satu kali lewat, satu laporan

Untuk menghitung total mingguan, tidak boleh berhenti ketika menemukan angka besar. Kita perlu semua hari. Coba mode **Jumlahkan semua** dan tebak nilai total sebelum setiap langkah.

```python
jual = [4, 2, 7, 1, 5]
total = 0
for gelas in jual:
    total += gelas
    print(total)  # berturut-turut: 4, 6, 13, 14, 19
```

Sesudah setiap langkah, `total` selalu sama dengan jumlah semua hari yang sudah dilalui. Kalimat sederhana yang tetap benar selama perulangan seperti ini disebut **invariant**. Saat hasil program aneh, periksa langkah pertama ketika kalimat itu tidak lagi benar. Untuk kode produksi yang hanya perlu total akhir, `sum(jual)` lebih ringkas dan tetap O(n).

<details>
<summary>Coba: kalau urutan data dari API berubah, apakah indeks 2 tetap Rabu?</summary>

Tidak selalu. Posisi bukan identitas. Hubungan “indeks 2 = Rabu” hanya benar jika data mulai Senin, diurutkan berdasarkan tanggal, dan tidak ada hari hilang atau ganda. Pertahankan tanggal asli sebagai identitas ketika menerima data dari API.

</details>

## Sesi 2: Sisip & hapus

Empat tiket pesanan berjajar dari A sampai D. Tiket **X** baru datang. Berapa tiket lama yang harus pindah jika X masuk paling depan? Bandingkan dengan memasukkannya di belakang.

### 2.4 Mengganti isi berbeda dari menyisipkan

Kalau nama di tiket B salah, cukup ganti isi satu tempat. Kalau X harus dilayani sebelum B, tiket B tidak boleh hilang. Kita perlu membuat ruang.

```text
Indeks              0   1   2   3   4
Awal                A   B   C   D   ·
Geser dari kanan    A   ·   B   C   D
Sisip di indeks 1   A   X   B   C   D
Hapus X             A   B   C   D   ·
```

Mengapa mulai menggeser dari kanan? Kalau B langsung ditulis ke tempat C, C hilang sebelum dipindahkan. Untuk **menghapus**, lakukan kebalikannya: tutup celah dengan menarik elemen di sebelah kanannya ke kiri. Simulasi menghitung elemen lama yang berubah posisi, bukan jumlah seluruh instruksi komputer.

```python
tiket = ["A", "B", "C", "D"]
tiket[1] = "B2"         # ganti satu nilai
tiket.insert(1, "X")    # ['A', 'X', 'B2', 'C', 'D']
keluar = tiket.pop(1)   # hapus berdasarkan indeks dan ambil nilainya
tiket.append("E")       # tambahkan di akhir
print(keluar, tiket)    # X ['A', 'B2', 'C', 'D', 'E']
```

Untuk list dengan `n` elemen sebelum operasi:

| Operasi | Elemen lama yang bergeser | Biaya waktu umum |
| --- | ---: | --- |
| Baca atau ganti indeks i yang valid | 0 | O(1) |
| Tambah di akhir dengan `append` | 0 | O(1) secara amortisasi |
| Sisip sebelum indeks i, dari 0 sampai n | n − i | O(n) terburuk |
| Hapus indeks i, dari 0 sampai n − 1 | n − i − 1 | O(n) terburuk |
| Ambil terakhir dengan `pop()` | 0 | O(1) secara amortisasi |
| Hapus berdasarkan nilai dengan `remove` | Bergantung letaknya | O(n), termasuk pencarian |

**Kenapa append hanya “biasanya” murah?** Bayangkan rak punya slot cadangan. Selama masih kosong, taruh tiket baru di ujung. Sesekali rak penuh dan isinya perlu disalin ke rak lebih besar. Satu penambahan bisa mahal, tetapi jika seluruh biaya dibagi ke banyak penambahan, rata-rata biayanya per operasi tetap konstan. Itulah arti *amortized*, bukan janji setiap operasi selalu cepat.

Kalau tugas utama terus-menerus mengambil tiket paling depan, `pop(0)` menggeser sisa tiket setiap kali. Untuk n tiket, total pergeserannya `(n - 1) + ... + 1`, yaitu `n × (n - 1) / 2`. Itu O(n²). Gunakan [deque](06-queue.md) untuk antrean seperti ini.

### 2.5 Praktik React: mengapa baris yang salah ikut berubah?

Bayangkan pengguna sedang mengedit baris B di posisi 1. Setelah X disisipkan di awal, posisi 1 sekarang milik A. Jika komponen memakai indeks sebagai `key`, React bisa mengaitkan state lokal editor yang lama dengan baris yang berbeda. Gunakan ID stabil untuk item yang bisa berpindah.

```javascript
const awal = [{ id: "A" }, { id: "B" }, { id: "C" }];
const baru = [{ id: "X" }, ...awal];
const sisa = baru.filter(tiket => tiket.id !== "B");

console.log(awal.map(t => t.id));  // A, B, C
console.log(baru.map(t => t.id));  // X, A, B, C
console.log(sisa.map(t => t.id));  // X, A, C
```

Di React, pembaruan seperti `setTiket(lama => [tiketBaru, ...lama])` membuat array baru. Begitu juga `[...lama, tiketBaru]` walaupun item ditambah **di belakang**. Keduanya menyalin referensi lama, O(n) waktu dan ruang tambahan. Ini bukan operasi `append` di tempat pada tabel tadi. Objek di dalamnya juga masih dibagi; menyalin array tidak otomatis menyalin setiap objek.

<details>
<summary>Coba: hapus indeks 1 dari empat tiket. Mengapa yang bergeser bukan tiga?</summary>

A tetap di tempatnya. B dihapus, bukan digeser. Hanya C dan D yang maju satu posisi. Jadi `4 - 1 - 1 = 2`. Jika yang dihapus D, tidak ada tiket lain yang perlu bergeser.

</details>

## Sesi 3: Sliding window

Dasbor perlu menampilkan penjualan **tiga hari terakhir** untuk setiap tanggal. Kemarin kamu sudah menjumlahkan Senin sampai Rabu. Saat Kamis masuk, bagian mana yang masih bisa dipakai?

### 2.6 Geser bingkai, jangan hitung ulang

Bayangkan bingkai foto yang pas menutupi tiga loker. Saat digeser satu tempat, hanya dua angka yang berubah peran: satu keluar di kiri, satu masuk di kanan.

```text
Hari         Sen  Sel  Rab  Kam  Jum
Penjualan      4    2    7    1    5
Sen–Rab       [4    2    7]            13
Sel–Kam            [2    7    1]       13 - 4 + 1 = 10
Rab–Jum                 [7    1    5]  10 - 2 + 5 = 13
```

Itulah **sliding window** atau jendela geser. Yang harus selalu benar: `total` sama dengan jumlah tepat `k` elemen di dalam bingkai. Saat indeks baru `i = 3` dan lebar `k = 3`, angka yang keluar ada di `i - k = 0`. Bukan di indeks 1, karena Selasa masih masuk hitungan.

```python
def total_berjalan(data, k):
    if not 1 <= k <= len(data):
        raise ValueError("Lebar jendela harus antara 1 dan jumlah data")
    total = 0
    for i in range(k):
        total += data[i]
    hasil = [total]
    for i in range(k, len(data)):
        keluar = data[i - k]
        masuk = data[i]
        total = total - keluar + masuk
        hasil.append(total)
    return hasil

jual = [4, 2, 7, 1, 5]
print(total_berjalan(jual, 3))  # [13, 10, 13]
print(total_berjalan(jual, 1))  # [4, 2, 7, 1, 5]
print(total_berjalan(jual, 5))  # [19]
```

Dengan n hari dan lebar k ada `n - k + 1` jendela penuh. Cara langsung menjumlah ulang k angka per jendela, O((n − k + 1) × k). Cara geser membaca k angka di awal lalu melakukan satu pengurangan dan penambahan per geseran, O(n). **Kalau k selalu tiga**, keduanya linear terhadap n. Keuntungan ketika k besar adalah menghindari banyak pembacaan berulang.

Untuk 365 hari dan jendela 30 hari, ada 336 hasil. Cara langsung membaca `336 × 30 = 10.080` nilai. Cara geser membaca `30 + 335 × 2 = 700` nilai dari array. Ini perbandingan pembacaan, bukan janji faktor percepatan aplikasi.

### 2.7 Data langsung dari jaringan

Contoh sebelumnya perlu O(1) ruang kerja di luar input dan O(n − k + 1) untuk daftar hasil. Jika pengukuran datang satu per satu, kita tidak bisa begitu saja membaca `data[i - k]`. Simpan k angka terbaru dalam antrean. Contoh berikut menampilkan rata-rata waktu respons tiga permintaan terakhir.

```python
from collections import deque

def rata_terbaru(aliran, k):
    if k < 1:
        raise ValueError("Ukuran jendela harus positif")
    antrian = deque()
    total = 0
    for durasi in aliran:
        if len(antrian) == k:
            total -= antrian.popleft()
        antrian.append(durasi)
        total += durasi
        if len(antrian) == k:
            yield total / k

for rata in rata_terbaru([90, 120, 150, 60], 3):
    print(rata)  # 120.0 lalu 110.0 milidetik
```

`yield` mengirim satu hasil tanpa menunggu seluruh aliran selesai. Ruang kerjanya O(k). Jika belum ada tiga permintaan, belum ada hasil penuh. Berbeda dari daftar tetap, kita belum tahu kapan data berhenti datang.

**Penting:** tiga permintaan terakhir tidak selalu sama dengan tiga menit terakhir. Untuk jendela waktu, simpan juga waktu kedatangan. Setiap data baru tiba, keluarkan **semua** entri yang sudah kedaluwarsa. Ini mengasumsikan data datang berurutan menurut waktu.

<details>
<summary>Coba: Senin, Selasa, dan Kamis tercatat. Apakah satu jendela berisi tiga hari kalender berturut-turut?</summary>

Tidak. Rabu hilang. Isikan nol hanya jika toko memang tidak menjual apa pun. Jika datanya belum terkirim, tandai periode tidak lengkap. Sebelum menghitung laporan harian, sepakati zona waktu dan gabungkan dulu transaksi pada tanggal yang sama.

</details>

## Sesi 4: Prefix sum

Manajer ingin memilih sendiri tanggal laporan. Sekarang Selasa sampai Kamis, sebentar lagi Senin sampai Jumat. Kalau datanya sama, bisakah setiap pertanyaan dijawab dengan **satu pengurangan**?

### 2.8 Baca meteran sebelum dan sesudah

Meteran listrik tidak menghitung ulang seluruh pemakaian ketika tagihan dibuat. Catat angka di awal dan akhir periode, lalu ambil selisihnya. **Prefix sum** memakai gagasan yang sama: simpan jumlah sejak awal sampai setiap batas.

```text
Hari             Sen   Sel   Rab   Kam   Jum
Terjual           4     2     7     1     5
Batas          0     1     2     3     4     5
Akumulasi      0     4     6    13    14    19
                     ↑                 ↑
                sebelum Sel       sesudah Kam
```

`prefix[4] = 14` mencakup Senin sampai Kamis. `prefix[1] = 4` mencakup Senin saja. Kurangkan bagian sebelum Selasa: `14 - 4 = 10`. Angka 4 pada `prefix[4]` berarti **empat hari sudah lewat**, bukan indeks hari Kamis.

**Kenapa mulai dari nol?** Di batas sebelum hari pertama belum ada penjualan. Akibatnya rentang dari Senin juga memakai rumus yang sama: `prefix[3] - prefix[0] = 13 - 0`. Lima nilai punya enam batas, seperti lima ruas pagar membutuhkan enam tiang.

### 2.9 Dari pilihan tanggal ke indeks Python

Pengguna memilih tanggal awal dan akhir **termasuk keduanya**. Python lebih nyaman dengan `[kiri, kanan)`, artinya batas kanan tidak ikut. Jika Kamis berada di indeks 3, pakai batas 4 agar Kamis masuk. Panjang rentangnya selalu `kanan - kiri`.

```python
def buat_prefix(data):
    prefix = [0]
    for nilai in data:
        prefix.append(prefix[-1] + nilai)
    return prefix

def total_rentang(prefix, kiri, kanan):
    if not 0 <= kiri <= kanan < len(prefix):
        raise ValueError("Batas rentang tidak valid")
    return prefix[kanan] - prefix[kiri]

p = buat_prefix([4, 2, 7, 1, 5])
print(p)                       # [0, 4, 6, 13, 14, 19]
print(total_rentang(p, 1, 4))  # 10: Selasa sampai Kamis
print(total_rentang(p, 2, 3))  # 7: hanya Rabu
print(total_rentang(p, 0, 5))  # 19: seluruh periode
print(total_rentang(p, 2, 2))  # 0: rentang kosong
```

`prefix[-1]` adalah jumlah terakhir yang sudah dihitung. Setelah paham prosesnya, versi pustaka Python adalah `list(accumulate(data, initial=0))` dengan `accumulate` dari `itertools`.

Membuat tabel membutuhkan O(n) waktu dan ruang tambahan. Setelah itu satu pertanyaan O(1), sehingga untuk q pertanyaan totalnya O(n + q). Kalau pertanyaannya hanya satu dan rentangnya pendek, menjumlah langsung bisa lebih murah daripada menyiapkan seluruh tabel.

**Contoh AI:** sebelum mengirim paragraf berurutan ke model, simpan jumlah token tiap paragraf. Untuk biaya `[120, 80, 300, 50]`, akumulasi `[0, 120, 200, 500, 550]` memberi perkiraan paragraf kedua sampai ketiga `500 - 120 = 380` token. Sisakan ruang untuk instruksi dan jawaban. Hitung kembali teks final dengan tokenizer model karena penggabungan teks dan pemisah bisa mengubah jumlah token.

<details>
<summary>Coba: penjualan Selasa dikoreksi dari 2 menjadi 5. Batas mana yang harus diperbarui?</summary>

Tambahkan 3 mulai batas 2 hingga akhir. Akumulasi baru `[0, 4, 9, 16, 17, 22]`. Total Selasa–Kamis kini `17 - 4 = 13`. Menambah hari baru di ujung cukup menambah satu akumulasi, tetapi koreksi hari lama bisa menyentuh O(n) batas. Jika koreksi dan pertanyaan sama-sama sering, lihat [Fenwick tree](16-lanjutan.md).

</details>

## Sesi 5: Kadane & praktik

Kali ini angka berarti **laba bersih** dalam ratusan ribu rupiah. Manajer ingin tahu rentang hari berurutan paling menguntungkan, bebas berapa hari, tetapi minimal satu hari. Apakah hari rugi selalu harus dibuang?

### 2.10 Mulai baru atau lanjutkan?

Laba Senin sampai Jumat adalah `[-4, 5, -2, 6, -8]`. Mengambil hanya angka positif memberi 11, tetapi itu melompati Rabu. Yang diminta satu rentang **tanpa lompatan**, disebut *subarray*. Selasa sampai Kamis memberi `5 - 2 + 6 = 9`, atau Rp900.000.

Bayangkan kamu harus menutup laporan **hari ini**. Hanya ada dua cara: lapor hari ini saja, atau sambung hari ini ke laporan terbaik yang berakhir kemarin. Laporan kemarin yang lebih buruk tidak akan mendadak menang karena semua pilihan mendapat tambahan angka hari ini yang sama. Inilah dasar algoritma **Kadane**.

Kita butuh dua catatan berbeda:

- `akhir`: jumlah terbesar yang wajib berakhir hari ini.
- `terbaik`: rekor terbesar yang pernah terlihat, meskipun rentangnya sudah berakhir.

| Hari | Mulai baru | Lanjut dari kemarin | akhir | terbaik |
| --- | ---: | ---: | ---: | ---: |
| Sen | -4 | — | -4 | -4 |
| Sel | 5 | -4 + 5 = 1 | 5 | 5 |
| Rab | -2 | 5 - 2 = 3 | 3 | 5 |
| Kam | 6 | 3 + 6 = 9 | 9 | 9 |
| Jum | -8 | 9 - 8 = 1 | 1 | 9 |

Hari Jumat memberi `akhir = 1`, tetapi tidak menghapus rekor 9. Jika kita hanya menyimpan `akhir`, jawaban akhirnya keliru. Kita juga tidak perlu menyimpan seluruh tabel: setiap langkah cukup melihat dua catatan tadi.

### 2.11 Jangan hanya memberi angka, tunjukkan tanggalnya

Untuk menggambar rentang terbaik di grafik, ingat kapan rentang aktif dimulai. Saat ada rekor baru, salin juga batasnya. Contoh mengembalikan batas kanan **eksklusif**, sama seperti sesi 4.

```python
def laba_terbaik(data):
    if not data:
        raise ValueError("Perlu minimal satu hari")
    akhir = terbaik = data[0]
    awal = kiri = 0
    kanan = 1
    for i in range(1, len(data)):
        nilai = data[i]
        if nilai > akhir + nilai:
            akhir = nilai
            awal = i
        else:
            akhir += nilai
        if akhir > terbaik:
            terbaik = akhir
            kiri, kanan = awal, i + 1
    return terbaik, kiri, kanan

laba = [-4, 5, -2, 6, -8]
rekor, kiri, kanan = laba_terbaik(laba)
print(rekor, laba[kiri:kanan])  # 9 [5, -2, 6]
print(laba_terbaik([-6, -2, -8]))  # (-2, 1, 2)
```

Waktu O(n), ruang kerja O(1). Membuat potongan `laba[kiri:kanan]` untuk tampilan memakai ruang tambahan sesuai panjang hasil. Jika jumlah seri, contoh mempertahankan rekor yang ditemukan lebih dahulu. Mengawali rekor dari nol akan salah untuk deretan yang semuanya rugi karena nol berarti kita memilih **tidak ada hari**.

### 2.12 Pilih teknik berdasarkan pertanyaannya

| Permintaan di tempat kerja | Pilihan pertama | Alasannya |
| --- | --- | --- |
| Ambil angka pada posisi yang diketahui | Akses indeks | Tidak perlu membaca seluruh daftar |
| Hitung total sekali | Traversal | Tidak perlu tabel tambahan |
| Layani tiket tertua terus-menerus | Deque | Hindari pergeseran di depan |
| Hitung semua rata-rata tujuh hari | Sliding window | Lebarnya tetap, dua ujung berubah |
| Jawab banyak pilihan tanggal pada data tetap | Prefix sum | Biaya awal dibayar sekali |
| Cari rentang laba tertinggi tanpa panjang tetap | Kadane | Pilih mulai baru atau lanjut setiap hari |

**Proyek mini:** toko menampilkan dua kartu. Kartu pertama meminta **tiga hari berturut-turut terbaik**. Kartu kedua meminta **rentang terbaik tanpa batas panjang**. Gunakan laba `[8, -7, 2, 3, -6]`. Sebelum menulis kode, tebak apakah dua kartu pasti memberi hasil yang sama.

<details>
<summary>Lihat pembahasan dua kartu</summary>

Untuk kartu pertama, pakai jendela lebar tiga. Totalnya `3, -2, -1`, jadi rekor 3 pada Senin–Rabu. Untuk kartu kedua, Kadane memilih Senin saja dengan laba 8. Kalau memakai Kadane untuk kedua kartu, angka pertama terlihat bagus, tetapi melanggar syarat tiga hari.

</details>

<details>
<summary>Uji batas: saat hanya ada satu hari, apa yang ditampilkan?</summary>

Belum ada tiga hari penuh, jadi kartu pertama sebaiknya menampilkan “Data belum cukup”, bukan nol. Kartu kedua menampilkan satu hari tersebut, bahkan bila nilainya negatif. Tanpa data sama sekali, keduanya tidak punya rentang yang sah.

</details>

Sebelum lanjut ke [string](03-string.md), pastikan kamu bisa menjelaskan mengapa akses indeks dan pencarian berbeda, kapan posisi elemen bergeser, dan mengapa tiga pertanyaan tentang deretan angka yang sama bisa memerlukan tiga teknik berbeda.
