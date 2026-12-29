# Dasar DSA & Big O

## Sesi 1: Fondasi

Bayangkan kamu bekerja di gudang. Ada enam paket di meja dan kamu diminta mencari paket **#105**. Tebak dulu: berapa label yang perlu kamu baca dari kiri sebelum ketemu?

### 1.1 Kenapa engineer perlu belajar DSA?

Senin pagi, daftar pesanan di laptopmu muncul seketika. Jumat, tim operasional mengimpor data setahun. Halaman yang sama sekarang membeku. Padahal tidak ada satu baris kode pun yang berubah.

Hal pertama yang perlu dicari tahu: **pekerjaan apa yang ikut membesar saat data bertambah?** Misalnya, setiap baris pesanan mencari nama pembeli dengan membaca ulang daftar pelanggan dari awal. Seratus pesanan masih terasa ringan. Sepuluh ribu pesanan, masing-masing mencari di antara sepuluh ribu pelanggan, bisa membuat browser memeriksa sampai 100 juta ID.

Kita akan memperbaiki contoh itu di sesi 4. Sekarang, coba lihat masalah yang sama dalam ukuran satu meja.

### 1.2 Menata barang atau mencari barang?

**Data structure** adalah cara menata data. **Algorithm** adalah urutan langkah untuk menyelesaikan masalah dengan data itu. Keduanya disingkat DSA. Susunan paket di meja adalah struktur data. Membaca label dari kiri lalu berhenti ketika cocok adalah algoritma **pencarian linear**.

```text
Posisi      0     1     2     3     4     5
Paket     108   103   101   110   105   102
Periksa    x     x     x     x    ketemu!
```

Bayangkan petugas gudang membuat catatan `nomor paket → posisi rak` setiap pagi. Sekarang kurir bisa langsung melihat `105 → 4`. Catatan seperti ini disebut **indeks**. Menyiapkannya perlu waktu dan tempat. Kalau paket pindah, catatan harus diperbarui.

Kalau cuma satu kurir datang sekali, menyusuri meja bisa lebih murah. Kalau seribu kurir menanyakan paket yang berbeda pada susunan yang sama, kita bisa memakai satu indeks bersama. Tidak ada satu susunan yang selalu menang.

### 1.3 Apa itu input, operasi, dan n?

- **Input** adalah bahan yang kita terima: daftar paket dan nomor yang dicari.
- **Ukuran input** yang kita amati adalah banyaknya paket. Kita singkat menjadi `n`. Di meja ada enam paket, jadi `n = 6`, bukan 105.
- **Operasi** adalah pekerjaan yang kita hitung. Kali ini satu operasi berarti membandingkan satu label dengan nomor tujuan.

```python
def cari(paket, target):
    diperiksa = 0
    for posisi, nomor in enumerate(paket):
        diperiksa += 1
        if nomor == target:
            return posisi, diperiksa
    return None, diperiksa

meja = [108, 103, 101, 110, 105, 102]
print(cari(meja, 105))  # (4, 5)
print(cari(meja, 999))  # (None, 6)
```

`enumerate` memberi pasangan posisi dan isi. Posisi dimulai dari nol, sedangkan pemeriksaan pertama dihitung satu. Jadi **posisi 4** berarti **lima pemeriksaan**. `None` menandakan paket tidak ditemukan. Coba ganti target menjadi 108 sebelum menjalankan kode lagi.

### 1.4 Time complexity: kalau mejanya makin panjang

Anggap paket yang dicari selalu di ujung. Berapa label yang harus dibaca?

```text
 3 paket   ■■■              3 kali
 6 paket   ■■■■■■           6 kali
12 paket   ■■■■■■■■■■■■    12 kali
```

Saat jumlah paket dua kali lipat, pekerjaan juga dua kali lipat. Hubungan antara ukuran masukan dan banyaknya pekerjaan ini disebut **kompleksitas waktu** atau *time complexity*. Kita belum memakai stopwatch. Dua laptop bisa berbeda kecepatan tetapi mengikuti pola pertumbuhan yang sama.

**Jeda sebentar.** Bayangkan petugas menambahkan satu paket baru di ujung. Untuk mencari nomor yang pasti tidak ada, berapa pemeriksaan tambahan yang dibutuhkan? Kalau kamu menjawab satu, kamu sudah menemukan pola linear tanpa perlu menghafal rumus.

## Sesi 2: Membaca Big O

Dua potongan kode sama-sama punya dua loop. Satu membutuhkan 2.000 pemeriksaan, satunya sejuta. Bedanya ada pada **kapan loop kedua dijalankan**.

### 1.5 Lima pola pertumbuhan

**Big O** adalah cara menulis batas atas laju pertumbuhan pekerjaan saat masukan membesar. Di sini kita memilih batas yang cukup rapat untuk membandingkan algoritma. Baca `O(n)` sebagai “pekerjaannya bertambah sejalan dengan jumlah data”, bukan “butuh n detik”.

**O(1) · Buka loker yang sudah diketahui.** Untuk membaca `meja[4]`, kamu langsung menuju posisi 4. Ada enam atau satu juta paket, kamu tetap membaca satu posisi. Ini berbeda dari mencari tahu **di mana** nomor 105 berada. Konstan juga tidak harus persis satu instruksi.

**O(log n) · Cari kata di kamus.** Buka halaman tengah. Kalau kata tujuan ada setelah halaman itu, sisihkan bagian kiri. Ulangi sampai tersisa satu kandidat. Kamu bisa membuang separuh karena kata sudah **terurut**. Pada meja paket yang acak, trik itu tidak aman.

```text
8 halaman → 4 → 2 → 1                       3 kali membagi dua
1.024 → 512 → 256 → ... → 4 → 2 → 1        10 kali membagi dua
```

Itulah arti `log₂ 8 = 3`: berapa kali 8 perlu dibagi dua agar menjadi 1? Sebaliknya, `2 × 2 × 2 = 8`. Kita menghitung pembagian pada model ini, bukan menjanjikan jumlah persis perbandingan di setiap implementasi [binary search](09-binary-search.md).

**O(n) · Periksa daftar hadir.** Untuk tahu jumlah orang yang hadir, baca setiap baris sekali. Dua kali lebih banyak baris berarti dua kali lebih banyak pembacaan.

**O(n log n) · Urutkan slip pesanan.** Bagi delapan slip menjadi dua tumpukan berulang kali sampai masing-masing berisi satu slip. Sekarang gabungkan dua tumpukan terurut dengan selalu memilih slip terdepan yang lebih kecil. Ada tiga tingkat penggabungan: 1 menjadi 2, 2 menjadi 4, lalu 4 menjadi 8. Tiap tingkat memindahkan delapan slip. Maka `8 × 3 = 24` perpindahan. Ini gagasan [merge sort](17-pola.md).

**O(n²) · Cocokkan semua baris.** Untuk masing-masing dari delapan pesanan, periksa seluruh delapan pesanan termasuk dirinya sendiri. Ada `8 × 8 = 64` pasangan berurutan. Kalau jumlah pesanan dua kali lipat, kedua sisi ikut membesar: `16 × 16 = 256`, empat kali lipat!

<div data-lab="growth"></div>

| Model pekerjaan | n = 8 | n = 1.024 | Jika n jadi dua kali |
| --- | ---: | ---: | --- |
| 1 | 1 | 1 | Tetap |
| log₂ n | 3 | 10 | Tambah satu |
| n | 8 | 1.024 | Dua kali |
| n × log₂ n | 24 | 10.240 | Sedikit lebih dari dua kali untuk n besar |
| n² | 64 | 1.048.576 | Empat kali |

Angka di atas adalah ilustrasi rumus pertumbuhan, bukan hasil pengukuran komputer. Pada data kecil, algoritma dengan pertumbuhan lebih lambat belum tentu lebih cepat karena ada biaya persiapan.

### 1.6 Cara membaca kompleksitas dari kode

Mulai dari pekerjaan paling dalam. Hitung berapa kali pekerjaan itu terjadi, lalu lihat apakah kelompok pekerjaannya **bergantian** atau **diulang untuk setiap item**. Anggap membaca dan membandingkan satu ID berukuran tetap biayanya konstan.

```python
pengguna = ["Ayu", "Bima", "Citra"]
produk = ["Kopi", "Teh"]

langkah = 0
for orang in pengguna:
    langkah += 1
print(langkah)  # 3

for orang in pengguna:
    langkah += 1
print(langkah)  # 6 (total dua putaran)
```

Putaran kedua baru mulai setelah yang pertama selesai. Jadi `n + n = 2n`. Mengapa ditulis O(n), bukan harus O(2n)? Coba untuk 3 lalu 30 orang. Pekerjaan berubah dari 6 menjadi 60. Data sepuluh kali lipat, pekerjaan juga sepuluh kali lipat. Angka 2 penting saat mengukur detik, tetapi tidak mengubah pola pertumbuhan.

Sekarang pasangkan setiap pengguna dengan **semua** produk.

```python
pengguna = ["Ayu", "Bima", "Citra"]
produk = ["Kopi", "Teh"]
langkah = 0
for orang in pengguna:
    for barang in produk:
        langkah += 1
print(langkah)  # 6
```

```text
           Kopi   Teh
Ayu          1     2
Bima         3     4
Citra        5     6
```

Hasilnya kebetulan sama-sama 6, tetapi polanya berbeda. Ada `n` orang dan `m` produk, jadi O(n × m). Bila ada 30 orang dan 20 produk, hasilnya 600. Baru ketika kedua daftar sama-sama berukuran `n`, kita mendapat O(n²). Jika jumlah produk selalu dua, `2n` kembali linear.

Sekarang ubah contoh pertama: baca daftar **orang** sekali, lalu daftar **produk** sekali. Untuk tiga orang dan dua produk, hitungannya menjadi `3 + 2 = 5`, bukan 6. Bandingkan dengan enam pasangan di atas. Coba gandakan kedua ukuran menjadi enam orang dan empat produk.

<div data-lab="loops"></div>

**Cara cepat mengecek jawaban:**

1. Beri nama tiap ukuran yang bisa berubah sendiri. Dua daftar belum tentu sama besar.
2. Periksa pekerjaan tersembunyi. `nama in daftar` bisa membaca seluruh daftar meski tidak terlihat ada loop.
3. Jumlahkan tahap berurutan. Untuk loop bersarang, hitung total putaran bagian dalam. Jangan langsung mengalikan bila batasnya berubah.
4. Pertahankan suku dominan. `n² + n` menjadi O(n²) karena saat n besar, bagian kuadrat jauh lebih besar. Tetapi `n + m` tidak boleh disederhanakan menjadi `n` tanpa tahu hubungan keduanya.

<details>
<summary>Uji diri: apakah dua loop bersarang selalu kuadrat?</summary>

Tidak. Jika untuk setiap pengguna kita mengecek tiga izin tetap, jumlahnya `3n`, yaitu O(n). Bahkan loop yang kadang panjang bisa murah secara total jika setiap item hanya diproses sekali sepanjang program. Lihat [monotonic stack](05-stack.md).

</details>

## Sesi 3: Waktu & memori

Enam paket yang sama bisa membutuhkan satu, lima, atau enam pemeriksaan. Pilih target **#108**, **#105**, **#102**, lalu **#999** yang tidak ada. Bandingkan kapan pencarian berhenti.

### 1.7 Terbaik, rata-rata, dan terburuk

- **Best case:** paket langsung ada di depan. Satu pemeriksaan, O(1).
- **Average case:** bila paket pasti ada dan tiap posisi sama mungkin, rata-ratanya `(1 + 2 + ... + 6) / 6 = 3,5` pemeriksaan. Untuk `n` paket, `(n + 1) / 2`, tetap O(n).
- **Worst case:** paket di ujung atau tidak ada. Periksa semua, O(n).

**Rata-rata bukan berarti selalu mencari di tengah.** Bayangkan ada enam kurir dan masing-masing mengambil satu nomor berbeda. Mereka membaca total 21 label, rata-rata 3,5 per kurir. Tidak ada yang benar-benar membaca setengah label. Jika setengah permintaan adalah nomor yang tidak ada, sedangkan sisanya tersebar merata pada enam paket, rata-rata berubah menjadi `0,5 × 6 + 0,5 × 3,5 = 4,75`.

Big O bukan sinonim kasus terburuk. Kita bisa menyatakan pertumbuhan untuk tiap skenario, asalkan jelas apa yang sedang diukur.

### 1.8 Space complexity: berapa meja yang dibutuhkan?

Bayangkan kamu diminta menghitung baris bertanda ERROR dalam log 5 GB. Kamu bisa menumpuk semua halaman di meja, baru menghitung. Atau baca satu halaman, catat hitungan, lalu singkirkan halaman itu. Jumlah halaman yang dibaca sama. **Luas meja yang diperlukan berbeda.**

Kompleksitas ruang menjelaskan bagaimana kebutuhan memori tumbuh. Di sini kita mengukur **ruang tambahan pada saat paling penuh**, di luar masukan yang sudah ada. Memakai ruang yang sama seribu kali tidak sama dengan menyimpan seribu salinan bersamaan.

```python
from io import StringIO

def hitung_error(baris):
    total = 0
    for teks in baris:
        if "ERROR" in teks:
            total += 1
    return total

contoh = "OK\nERROR koneksi\nOK\nERROR waktu habis\n"
with StringIO(contoh) as log:
    print(hitung_error(log.readlines()))  # 2, kumpulkan dahulu

with StringIO(contoh) as log:
    print(hitung_error(log))              # 2, baca bertahap
```

`StringIO` meniru file kecil di memori supaya contoh bisa langsung dicoba. Untuk file sungguhan gunakan `with open("log.txt", encoding="utf-8") as log:`. Jangan membuat string 5 GB untuk menirukan file besar.

<div data-lab="memory"></div>

| Cara baca | Waktu untuk N karakter | Ruang tambahan |
| --- | --- | --- |
| `readlines()` | O(N) | O(N), seluruh baris disimpan |
| Satu baris per giliran | O(N) | O(L) ditambah buffer tetap, L panjang baris terpanjang |

Jika panjang baris dibatasi, ruang kerja cara kedua bisa disebut O(1) terhadap jumlah baris. Jika seluruh file hanya satu baris panjang, keuntungannya hilang. Pilih pembacaan per blok bila batas memori benar-benar ketat.

**Contoh pertukaran waktu dan memori:** kembali ke gudang. Pencarian linear hanya perlu posisi dan label saat ini, O(1) ruang tambahan. Indeks untuk semua paket butuh O(n) ruang, tetapi mempercepat pencarian berulang. Mari lihat pilihan itu pada kode nyata.

## Sesi 4: Praktik kerja

Bagaimana browser menampilkan folder yang berisi folder lain? Kapan indeks membuat dashboard lebih cepat? Kita akan menerapkan dua cara berpikir tadi pada data bertingkat dan daftar transaksi.

### 1.9 Rekursi: siapa yang menunggu siapa?

Bayangkan kamu menyuruh teman menyebut angka 3 lalu meminta teman berikutnya melanjutkan dari 2. Setiap orang menunggu temannya selesai. Orang yang menerima 0 berkata “Selesai!” tanpa memanggil siapa pun.

```python
def hitung_mundur(n):
    if n <= 0:
        print("Selesai!")
        return
    print(n)
    hitung_mundur(n - 1)

hitung_mundur(3)
```

**Rekursi** berarti fungsi memanggil dirinya untuk menyelesaikan versi lebih kecil dari masalah yang sama. Ada dua bagian: kondisi berhenti (*base case*) saat `n <= 0`, dan langkah yang mendekatkan kita ke sana, yaitu `n - 1`. Kalau langkahnya `n + 1`, mulai dari 3 tidak akan pernah mencapai nol.

```text
Masuk:     panggil(3) → panggil(2) → panggil(1) → panggil(0)
Cetak:         3            2            1        Selesai!
Kembali:   selesai(3) ← selesai(2) ← selesai(1) ← selesai(0)
```

<div data-lab="recursion"></div>

Komputer menyimpan panggilan yang belum selesai dalam **call stack**, seperti tumpukan catatan. Yang terakhir masuk selesai dahulu. Untuk `n = 3` ada empat panggilan termasuk nol. Versi ini memakai O(n) waktu dan O(n) ruang panggilan untuk n positif. Untuk hitung mundur biasa, loop lebih sederhana dan hanya memerlukan O(1) ruang tambahan.

**Kapan rekursi terasa alami?** Saat membuka penjelajah file seperti di VS Code, isi sebuah folder bisa berupa file atau folder lagi. Kita tidak tahu kedalamannya di awal. Dalam model ini nama file ditulis sebagai teks dan folder sebagai daftar.

```python
def hitung_file(item):
    if isinstance(item, str):
        return 1
    total = 0
    for anak in item:
        total += hitung_file(anak)
    return total

proyek = ["main.js", ["logo.svg", "ikon.svg"], []]
print(hitung_file(proyek))  # 3
```

Folder dalam mengembalikan 2. Folder kosong tidak masuk loop, jadi mengembalikan 0. Folder utama menjumlahkan `1 + 2 + 0`. Setiap item dikunjungi sekali, waktu O(jumlah item), ruang panggilan mengikuti kedalaman. Pola yang sama muncul pada komentar bersarang dan komponen menu React. Untuk hierarki sangat dalam, gunakan [stack eksplisit](05-stack.md) agar tidak melewati batas rekursi Python.

### 1.10 Bedah kasus: dashboard React dan dokumen AI

**Dashboard React.** Komponen tabel menerima dua daftar dari API. Sebelum menampilkan baris, kita ingin memasangkan transaksi dengan profil pengguna. Jalankan contoh JavaScript ini di konsol browser atau Node.js.

```javascript
const users = [{ id: 1, name: "Ayu" }, { id: 2, name: "Bima" }];
const transactions = [{ userId: 2 }, { userId: 1 }, { userId: 9 }];

const scan = transactions.map(t => ({
  ...t, user: users.find(u => u.id === t.userId)
}));

const byId = new Map(users.map(u => [u.id, u]));
const indexed = transactions.map(t => ({
  ...t, user: byId.get(t.userId)
}));

console.log(scan, indexed);
```

`map` menghasilkan satu baris per transaksi. Pada versi pertama, `find` mulai dari depan untuk **setiap** transaksi. Bima memerlukan dua pemeriksaan, Ayu satu, ID 9 dua karena tidak ada. Total lima. Pada versi kedua, kita membuat buku indeks sekali lalu membaca berdasarkan ID. Keduanya menghasilkan Bima, Ayu, lalu `undefined` untuk profil yang belum tersedia.

| Untuk n transaksi dan m pengguna | Cari berulang | Indeks sekali |
| --- | --- | --- |
| Waktu | O(n × m) kasus terburuk untuk daftar tak kosong | Rata-rata O(m + n) dengan lookup rata-rata konstan |
| Ruang tambahan di luar hasil | O(1) untuk pencarian | O(m) untuk indeks |
| Jika keduanya 10.000 | Hingga 100 juta pemeriksaan | 10 ribu pemasukan dan 10 ribu pencarian, ditambah persiapan pasangan |

Itu bukan jaminan aplikasi 5.000 kali lebih cepat. Membuat map, mengambil data lewat jaringan, dan menggambar tabel memiliki biaya berbeda. Di React, jika daftar pengguna tetap tetapi komponen sering dirender ulang, ukur dulu biaya membangun ulang indeks. Pertimbangkan menyimpan hasilnya sampai data pengguna berubah.

**Periksa aturan data.** `find` mengambil kemunculan pertama, sementara `Map` di atas menyimpan yang terakhir bila ID kembar. Pastikan ID unik atau tentukan aturan penanganan duplikat. Di Python, padanan indeks ini adalah `dict`, dibahas di [bab 07](07-hashing.md).

**Aplikasi AI.** Kamu perlu mengubah 10.000 potongan dokumen menjadi embedding, yaitu deretan angka yang mewakili isi teks. Kalau layanan menerima hingga 100 potongan per permintaan, kamu bisa membaca, mengirim, lalu menyimpan hasil per kelompok. Jangan menunggu seluruh koleksi masuk RAM.

```text
Dokumen → baca 100 potongan → buat embedding → simpan → lanjut
              ↑__________________________________________|
```

Ada 100 kelompok penuh. Kamu tetap memproses 10.000 potongan. Yang berkurang adalah jumlah potongan yang harus ditahan bersamaan. Jika ukuran teks bervariasi, batasi juga jumlah token per kelompok. Jika semua hasil terus ditambahkan ke satu daftar di memori, keuntungan tadi bisa hilang.

## Sesi 5: Ukur & uji

Sekarang buktikan pilihanmu. Kamu akan mengukur biaya membuat indeks, menguji apakah dua solusi benar-benar setara, lalu memilih strategi untuk sebuah layanan harga.

### 1.11 Benchmark: hitung biaya yang benar

**Benchmark** adalah percobaan membandingkan kinerja dengan beban yang jelas. Tebak dahulu siapa yang menang untuk satu pertanyaan. Lalu coba lagi untuk seribu pertanyaan pada daftar yang sama. Kode ini bisa dijalankan sendiri.

```python
from statistics import median
from timeit import repeat

paket = list(range(1_000))
target = -1

def cari():
    for posisi, nomor in enumerate(paket):
        if nomor == target:
            return posisi
    return None

def buat_indeks():
    return {nomor: posisi for posisi, nomor in enumerate(paket)}

rak = buat_indeks()

def cek():
    return rak.get(target)

def ukur(fungsi, kali):
    return median(repeat(fungsi, number=kali, repeat=5)) * 1_000

assert cari() == cek()
bangun = ukur(buat_indeks, 1)
for kali in [1, 1_000]:
    scan = ukur(cari, kali)
    dengan_indeks = bangun + ukur(cek, kali)
    print(f"{kali} pencarian: scan {scan:.4f} ms, indeks {dengan_indeks:.4f} ms")
```

`range(1_000)` menghasilkan nomor 0 sampai 999. Target -1 memaksa pencarian linear membaca semuanya. `assert` menghentikan percobaan jika jawaban berbeda. `repeat` menjalankan lima putaran pengukuran; `median` mengambil nilai tengah. Waktu dikali seribu agar menjadi milidetik. Angka yang lebih kecil berarti lebih cepat untuk beban tersebut.

1. Ganti `1_000` pada ukuran daftar menjadi `10` lalu `10_000`. Biarkan jumlah pencarian tetap. Bagaimana biaya scan berubah?
2. Ganti target menjadi `0`. Sekarang scan selalu berhenti di depan. Apakah membangun indeks masih menguntungkan?
3. Bandingkan **biaya bangun sekali + semua pencarian** dengan semua scan. Jika data berubah setiap permintaan, biaya membangun indeks mungkin berulang juga.

Untuk satu pencarian, selisih waktu bisa sangat kecil dan mudah dipengaruhi proses lain. Jangan menyimpulkan performa seluruh aplikasi dari satu percobaan. Pisahkan waktu jaringan, database, pengolahan data, dan render sebelum memilih bagian yang perlu diubah.

### 1.12 Coba sendiri dan rangkum

**Tantangan 1.** Kamu menerima daftar harga baru setiap menit. Pada menit yang sama, ada 5.000 permintaan harga berdasarkan ID. Kapan sebaiknya membuat catatan ID?

<details>
<summary>Lihat pembahasan</summary>

Buat satu kali setiap daftar baru datang, lalu pakai bersama sampai pembaruan berikutnya. Kalau dibuat di setiap permintaan, kamu tetap mengunjungi seluruh daftar 5.000 kali. Pastikan catatan baru lengkap sebelum mengganti yang lama agar pembaca tidak melihat harga separuh diperbarui.

</details>

**Tantangan 2.** Sebuah layanan memeriksa 200 pelanggan dan 30 voucher. Berapa pemeriksaan jika setiap daftar dibaca sekali secara terpisah? Bagaimana jika tiap pelanggan dicocokkan dengan setiap voucher?

<details>
<summary>Bandingkan kedua jawaban</summary>

Terpisah: `200 + 30 = 230`, O(n + m). Berpasangan: `200 × 30 = 6.000`, O(n × m). Jika hanya jumlah pelanggan yang berlipat dua, hasilnya 430 dan 12.000, bukan keduanya empat kali lipat.

</details>

**Tantangan 3.** Kamu membaca log satu baris sekali, tapi menyimpan setiap baris ERROR dalam sebuah daftar. Apakah ruang tambahannya masih konstan jika panjang baris dibatasi?

<details>
<summary>Cek asumsi memorinya</summary>

Tidak selalu. Jika semua baris bertanda ERROR, daftar menyimpan seluruh isi file. Kalau hanya jumlahnya yang dibutuhkan, simpan penghitung. Kalau teksnya dibutuhkan, pertimbangkan menulisnya langsung ke file hasil.

</details>

**Tantangan 4.** Pindahkan `print(n)` pada hitung mundur ke bawah pemanggilan rekursif. Apa yang tercetak untuk 3?

<details>
<summary>Telusuri arah kembali</summary>

“Selesai!” tercetak lebih dahulu ketika mencapai nol. Panggilan yang menunggu melanjutkan satu per satu dari atas tumpukan, sehingga muncul 1, 2, lalu 3.

</details>

**Bekal sebelum lanjut:** saat melihat kode, sebutkan data apa yang bertambah, pekerjaan yang berulang, apa yang ditahan di memori, dan asumsi yang bisa membuat solusi salah. Jika bisa menjelaskannya dengan contoh sendiri, kamu siap membahas [array](02-array.md).
