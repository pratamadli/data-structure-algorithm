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

<div data-code-group>

```python
from collections import deque

tugas = deque(["A", "B", "C"])
aktif = tugas.popleft()
tugas.append("D")
print(aktif, list(tugas))  # A ['B', 'C', 'D']
```

```javascript
const tugas = ["A", "B", "C"];
let depan = 0;
const aktif = tugas[depan];
depan++;
tugas.push("D");
console.log(aktif, tugas.slice(depan)); // A ["B", "C", "D"]
```

```typescript
const tugas: string[] = ["A", "B", "C"];
let depan = 0;
const aktif = tugas[depan];
depan++;
tugas.push("D");
console.log(aktif, tugas.slice(depan)); // A ["B", "C", "D"]
```

</div>

`deque` dibaca seperti “dek”. Singkatan *double-ended queue*: kedua ujung bisa dipakai untuk menambah dan mengambil dalam O(1). `list.pop(0)` harus menggeser sisa daftar. Untuk antrean 10.000 tugas, pekerjaan menggeser itu terus berulang.

Di JS/TS, `shift()` juga bisa memerlukan pergeseran. Di sini kita majukan indeks `depan` saja. `slice(depan)` menyalin sisa antrean hanya untuk ditampilkan. Slot lama masih tersimpan: untuk antrean yang terus berjalan, padatkan array secara berkala atau gunakan [buffer melingkar](#bab-06/2). Sebelum mengambil tugas, pastikan `depan < tugas.length` atau, di Python, `if tugas`. Mengambil dari `deque` kosong memicu `IndexError`.

### 6.2 Memilih ujung yang tepat

Bayangkan daftar tunggu restoran. Pada `deque` Python, tambah pelanggan biasa di kanan dengan `append`, panggil dari kiri dengan `popleft`. Kalau pelanggan terakhir membatalkan, `pop` mengambil dari kanan. `appendleft` bisa mengembalikan pelanggan ke depan setelah petugas salah memanggil. Dua operasi terakhir dimungkinkan oleh deque, tetapi bukan aturan FIFO murni. Pada array JS/TS tanpa indeks depan, padanannya berturut-turut `push`, `shift`, `pop`, dan `unshift`, tetapi biayanya tidak selalu sama.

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

<div data-code-group>

```python
from collections import deque

terakhir = deque(maxlen=3)
for suhu in [27, 28, 26, 30]:
    terakhir.append(suhu)
    print(list(terakhir))
# Terakhir: [28, 26, 30]
```

```javascript
const kapasitas = 3;
const slot = Array(kapasitas);
let head = 0;
let jumlah = 0;
for (const suhu of [27, 28, 26, 30]) {
  const tulis = (head + jumlah) % kapasitas;
  slot[tulis] = suhu;
  if (jumlah === kapasitas) {
    head = (head + 1) % kapasitas;
  } else {
    jumlah++;
  }
  const terakhir = Array.from({ length: jumlah }, (_, i) => slot[(head + i) % kapasitas]);
  console.log(terakhir);
}
// Terakhir: [28, 26, 30]
```

```typescript
const kapasitas = 3;
const slot = Array<number>(kapasitas);
let head = 0;
let jumlah = 0;
for (const suhu of [27, 28, 26, 30]) {
  const tulis = (head + jumlah) % kapasitas;
  slot[tulis] = suhu;
  if (jumlah === kapasitas) {
    head = (head + 1) % kapasitas;
  } else {
    jumlah++;
  }
  const terakhir = Array.from({ length: jumlah }, (_, i) => slot[(head + i) % kapasitas]);
  console.log(terakhir);
}
// Terakhir: [28, 26, 30]
```

</div>

Python menunjukkan perilaku buffer terbatas, bukan susunan memori internal `deque`. Di JS/TS kita mengatur slot sendiri. Saat jumlah nol berarti kosong; saat jumlah sama dengan kapasitas berarti penuh. Posisi tulis yang sama dengan posisi baca saja belum membedakan keduanya.

Ketika 30 menimpa 27, isi fisiknya `[30, 28, 26]`. Karena `head` maju ke 1, urutan bacanya `28, 26, 30`, seperti B, C, D di simulasi. Menambah satu suhu perlu O(1) waktu. Menyalin dan mencetak k suhu perlu O(k).

<details>
<summary>Kenapa kebijakan ini berbahaya untuk antrean pembayaran?</summary>

Antrean penuh akan menghilangkan tugas terlama tanpa memberitahu pelanggan. Kembalikan status sibuk atau simpan tugas dengan aman. Kebijakan membuang data harus mengikuti kebutuhan produk, bukan kenyamanan struktur data.

</details>

## Sesi 3: Prioritas & beban

Seorang pengguna menunggu jawaban langsung, sementara server sedang membangun ulang indeks di latar belakang. Siapa yang dilayani setelah pekerja selesai dengan tugas saat ini?

### 6.4 Siapa yang perlu didahulukan?

Antrean darurat tidak murni FIFO. Misalnya, permintaan langsung dari pengguna didahulukan dibanding pembuatan ulang indeks malam hari. [Heap](10-heap.md) memungkinkan kita mengambil angka prioritas terkecil tanpa mengurutkan ulang semuanya.

Di Python `heapq` membandingkan tuple dari kiri ke kanan. Di JS/TS kita tulis aturan itu di `lebihDulu`. Tugas baru naik melewati induknya selama lebih mendesak. Saat tugas pertama diambil, pindahkan tugas terakhir ke akar dan turunkan sambil memilih anak yang lebih dulu berhak dilayani.

<div data-code-group>

```python
from heapq import heappush, heappop

antrean = []
for urut, (prioritas, tugas) in enumerate([(2, "indeks"), (1, "A"), (1, "B")]):
    heappush(antrean, (prioritas, urut, tugas))
while antrean:
    print(heappop(antrean)[2])  # A, B, indeks
```

```javascript
const antrean = [];

function lebihDulu(a, b) {
  return a.prioritas < b.prioritas ||
    (a.prioritas === b.prioritas && a.urut < b.urut);
}

function masuk(item) {
  let i = antrean.length;
  antrean.push(item);
  while (i > 0) {
    const induk = Math.floor((i - 1) / 2);
    if (!lebihDulu(item, antrean[induk])) break;
    antrean[i] = antrean[induk];
    i = induk;
  }
  antrean[i] = item;
}

function ambil() {
  const pertama = antrean[0];
  const akhir = antrean.pop();
  if (!akhir) throw new Error("Antrean kosong");
  if (antrean.length === 0) return pertama;

  let i = 0;
  while (2 * i + 1 < antrean.length) {
    let anak = 2 * i + 1;
    const kanan = anak + 1;
    if (kanan < antrean.length && lebihDulu(antrean[kanan], antrean[anak])) anak = kanan;
    if (!lebihDulu(antrean[anak], akhir)) break;
    antrean[i] = antrean[anak];
    i = anak;
  }
  antrean[i] = akhir;
  return pertama;
}

const masukAwal = [[2, "indeks"], [1, "A"], [1, "B"]];
for (const [urut, [prioritas, tugas]] of masukAwal.entries()) {
  masuk({ prioritas, urut, tugas });
}
while (antrean.length > 0) console.log(ambil().tugas); // A, B, indeks
```

```typescript
type Item = { prioritas: number; urut: number; tugas: string };
const antrean: Item[] = [];

function lebihDulu(a: Item, b: Item): boolean {
  return a.prioritas < b.prioritas ||
    (a.prioritas === b.prioritas && a.urut < b.urut);
}

function masuk(item: Item): void {
  let i = antrean.length;
  antrean.push(item);
  while (i > 0) {
    const induk = Math.floor((i - 1) / 2);
    if (!lebihDulu(item, antrean[induk])) break;
    antrean[i] = antrean[induk];
    i = induk;
  }
  antrean[i] = item;
}

function ambil(): Item {
  const pertama = antrean[0];
  const akhir = antrean.pop();
  if (!akhir) throw new Error("Antrean kosong");
  if (antrean.length === 0) return pertama;

  let i = 0;
  while (2 * i + 1 < antrean.length) {
    let anak = 2 * i + 1;
    const kanan = anak + 1;
    if (kanan < antrean.length && lebihDulu(antrean[kanan], antrean[anak])) anak = kanan;
    if (!lebihDulu(antrean[anak], akhir)) break;
    antrean[i] = antrean[anak];
    i = anak;
  }
  antrean[i] = akhir;
  return pertama;
}

const masukAwal: [number, string][] = [[2, "indeks"], [1, "A"], [1, "B"]];
for (const [urut, [prioritas, tugas]] of masukAwal.entries()) {
  masuk({ prioritas, urut, tugas });
}
while (antrean.length > 0) console.log(ambil().tugas); // A, B, indeks
```

</div>

Angka urut memecah seri menurut waktu datang: A dan B sama-sama berprioritas 1, tetapi A masuk lebih dulu. Masuk dan keluar O(log n) karena hanya satu jalur heap yang perlu diperbaiki. Kalau tugas prioritas tinggi terus datang, tugas biasa bisa tidak pernah dilayani. Salah satu kebijakan: sisihkan satu pekerja untuk antrean biasa.

### 6.5 Dari contoh ke aplikasi

1. Server menyimpan rekaman dan mencatat status `menunggu`. Browser mendapat ID, lalu bisa mengecek status.
2. Pekerja mengambil ID dan menandai `diproses`. Setelah hasil tersimpan, pekerja mengonfirmasi tugas selesai.
3. Bila pekerja mati sebelum konfirmasi, sistem antrean yang mendukung pengiriman ulang bisa mengirim tugas yang sama. Gunakan ID tugas sebagai kunci agar hasil atau tagihan tidak tercatat dua kali.

Antrean di memori saja tidak menyimpan tugas setelah proses mati. Sistem nyata perlu penyimpanan tahan gangguan, batas percobaan ulang, dan tempat memeriksa tugas yang terus gagal. [Mencatat ID saja belum cukup](#bab-07/3). FIFO juga mengatur urutan **pengambilan**, bukan jaminan urutan selesai jika pekerjanya banyak.

### 6.6 Hitung kapasitas

Pantau **panjang antrean** dan **umur tugas tertua**. Panjang antrean bisa pendek, tetapi satu tugas berprioritas rendah mungkin sudah tertahan satu jam. Menambah pekerja membantu hanya jika sumber daya lain, misalnya kuota API, masih cukup.

Setiap menit masuk 12 tugas, satu pekerja menyelesaikan 8. Berapa tambahan antrean setelah 10 menit jika laju tetap?

<details>
<summary>Lihat pembahasan</summary>

Selisihnya 4 tugas per menit, jadi 40 tugas. Antrean hanya meredam lonjakan sementara. Untuk beban terus-menerus, tambah kapasitas, percepat pekerjaan, atau batasi laju masuk.

</details>
