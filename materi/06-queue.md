# Queue & antrean tugas

## Sesi 1: FIFO & deque

Tiga orang mengunggah rekaman untuk ditranskripsi. Model hanya sanggup memproses satu rekaman sekaligus. Daripada membuat semua orang menunggu di halaman unggah, berikan nomor tugas.

### 6.1 Seperti antrean kasir

**First In, First Out** (FIFO) berarti yang pertama masuk dilayani lebih dulu. Menaruh pekerjaan di belakang disebut *enqueue*. Mengambil dari depan disebut *dequeue*. Melihat tugas depan tanpa mengambil disebut *peek*.

```text
Pekerja ← [ A | B | C ] ← pengunggah
Proses A  [ B | C | D ] ← D masuk terakhir
```

Pada antrean sederhana, pisahkan pihak yang membuat tugas (**producer**) dan yang mengambilnya (**consumer**). Simpan ID atau alamat berkas, bukan seluruh rekaman besar di setiap pesan.

```python
from collections import deque

tugas = deque(["A", "B", "C"])
aktif = tugas.popleft()
tugas.append("D")
print(aktif, list(tugas))  # A ['B', 'C', 'D']
```

`deque` dibaca seperti “dek”. Singkatan *double-ended queue*: kedua ujung bisa dipakai untuk menambah dan mengambil dalam O(1). `list.pop(0)` harus menggeser sisa daftar. Untuk antrean 10.000 tugas, pekerjaan menggeser itu terus berulang.

### 6.2 Memilih ujung yang tepat

Bayangkan daftar tunggu restoran. Tambah pelanggan biasa di kanan dengan `append`, panggil dari kiri dengan `popleft`. Kalau pelanggan terakhir membatalkan, `pop` mengambil dari kanan. `appendleft` bisa mengembalikan pelanggan ke depan setelah petugas salah memanggil. Dua operasi terakhir dimungkinkan oleh deque, tetapi bukan aturan FIFO murni.

<details>
<summary>Dua pekerja mengambil A dan B. B selesai lebih dahulu. Apakah FIFO rusak?</summary>

Tidak. Urutan pengambilan tetap A lalu B. Untuk menampilkan hasil sesuai urutan unggahan, simpan nomor urut pada setiap tugas. Jangan mengandalkan waktu selesai.

</details>

## Sesi 2: Buffer melingkar

Dasbor hanya perlu tiga pengukuran suhu terbaru. Apakah kita perlu menggeser seluruh isi daftar setiap kali angka baru masuk?

### 6.3 Meja dengan tiga slot

Bayangkan sabuk bagasi berputar. Setelah slot 2, kembali ke slot 0. `head` menunjukkan item terdepan. Dengan kapasitas 3 dan dua item tersisa, posisi tulis berikutnya adalah `(head + 2) % 3`. Operator `%` memberi sisa pembagian.

```text
Slot fisik         0   1   2       Urutan layanan
Penuh              A   B   C       A B C
Ambil A            -   B   C       B C
Masukkan D         D   B   C       B C D
```

Saat penuh, kebijakannya penting. `deque(maxlen=3)` akan membuang item tertua saat ditambah dari kanan. Bagus untuk tiga sampel sensor terbaru. Buruk untuk rekaman pelanggan yang belum diproses. Untuk tugas berharga, batasi penerimaan atau minta pengirim menunggu, bukan membuang diam-diam.

```python
from collections import deque

terakhir = deque(maxlen=3)
for suhu in [27, 28, 26, 30]:
    terakhir.append(suhu)
    print(list(terakhir))
# Terakhir: [28, 26, 30]
```

Ini contoh perilaku buffer terbatas, bukan gambaran susunan memori internal `deque`. Pada desain melingkar, selain posisi depan kita bisa menyimpan jumlah elemen. Saat jumlah nol berarti kosong; saat jumlah sama dengan kapasitas berarti penuh. Posisi tulis yang sama dengan posisi baca saja belum membedakan keduanya.

<details>
<summary>Kenapa kebijakan ini berbahaya untuk antrean pembayaran?</summary>

Antrean penuh akan menghilangkan tugas terlama tanpa memberitahu pelanggan. Kembalikan status sibuk atau simpan tugas dengan aman. Kebijakan membuang data harus mengikuti kebutuhan produk, bukan kenyamanan struktur data.

</details>

## Sesi 3: Prioritas & beban

Seorang pengguna menunggu jawaban langsung, sementara server sedang membangun ulang indeks di latar belakang. Siapa yang dilayani setelah pekerja selesai dengan tugas saat ini?

### 6.4 Siapa yang perlu didahulukan?

Antrean darurat tidak murni FIFO. Misalnya, permintaan langsung dari pengguna didahulukan dibanding pembuatan ulang indeks malam hari. [Heap](10-heap.md) memungkinkan kita mengambil prioritas terkecil tanpa mengurutkan ulang semuanya.

```python
from heapq import heappush, heappop

antrean = []
for urut, (prioritas, tugas) in enumerate([(2, "indeks"), (1, "A"), (1, "B")]):
    heappush(antrean, (prioritas, urut, tugas))
while antrean:
    print(heappop(antrean)[2])  # A, B, indeks
```

Angka urut memecah seri menurut waktu datang. Masuk dan keluar O(log n). Kalau tugas prioritas tinggi terus datang, tugas biasa bisa tidak pernah dilayani. Salah satu kebijakan: sisihkan satu pekerja untuk antrean biasa.

### 6.5 Dari contoh ke aplikasi

1. Server menyimpan rekaman dan mencatat status `menunggu`. Browser mendapat ID, lalu bisa mengecek status.
2. Pekerja mengambil ID dan menandai `diproses`. Setelah hasil tersimpan, pekerja mengonfirmasi tugas selesai.
3. Bila pekerja mati sebelum konfirmasi, sistem antrean yang mendukung pengiriman ulang bisa mengirim tugas yang sama. Gunakan ID tugas sebagai kunci agar hasil atau tagihan tidak tercatat dua kali.

`deque` saja tidak menyimpan tugas setelah proses mati. Sistem nyata perlu penyimpanan tahan gangguan, batas percobaan ulang, dan tempat memeriksa tugas yang terus gagal. FIFO juga mengatur urutan **mulai**, bukan jaminan urutan selesai jika pekerjanya banyak.

### 6.6 Hitung kapasitas

Pantau **panjang antrean** dan **umur tugas tertua**. Panjang antrean bisa pendek, tetapi satu tugas berprioritas rendah mungkin sudah tertahan satu jam. Menambah pekerja membantu hanya jika sumber daya lain, misalnya kuota API, masih cukup.

Setiap menit masuk 12 tugas, satu pekerja menyelesaikan 8. Berapa tambahan antrean setelah 10 menit jika laju tetap?

<details>
<summary>Lihat pembahasan</summary>

Selisihnya 4 tugas per menit, jadi 40 tugas. Antrean hanya meredam lonjakan sementara. Untuk beban terus-menerus, tambah kapasitas, percepat pekerjaan, atau batasi laju masuk.

</details>
