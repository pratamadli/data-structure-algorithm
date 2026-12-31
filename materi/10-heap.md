# Heap & Top K

## Sesi 1: Aturan heap

Bayangkan meja petugas yang harus selalu tahu tugas dengan waktu tunggu paling singkat. Petugas tidak butuh seluruh daftar terurut. Ia hanya perlu kandidat terbaik selalu di depan.

### 10.1 Min heap: dua aturan yang berbeda

Pada [antrean prioritas](#bab-06/3), angka 1 bisa berarti pekerjaan yang harus didahulukan daripada angka 5. **Binary heap** adalah salah satu cara menerapkan antrean ini. Setiap simpul punya paling banyak dua anak. Kita menjaga dua aturan:

1. **Bentuk (*shape property*).** Semua tingkat penuh kecuali mungkin tingkat terakhir. Isi tingkat terakhir dari kiri ke kanan, tanpa celah. Ini disebut *complete binary tree*.
2. **Urutan (*heap property*).** Dalam **min heap**, setiap induk bernilai lebih kecil atau sama dengan setiap anaknya. Ikuti jalur dari akar ke mana saja: nilainya tidak pernah turun. Jadi akar memuat nilai minimum.

```text
         5           Nilai   [5, 10, 8, 20, 15]
       /   \         Indeks   0   1  2   3   4
     10     8
    /  \
   20  15
```

Baca per tingkat, dari kiri ke kanan. Karena tidak ada celah, kita bisa menyimpan pohon sebagai array **tanpa panah**. Angka kecil di bawah kotak simulasi adalah indeks, bukan prioritas.

| Dari indeks `i` | Indeks tujuan | Kapan ada? |
| --- | --- | --- |
| Induk | `floor((i - 1) / 2)` | `i > 0`; akar tidak punya induk |
| Anak kiri | `2 * i + 1` | Hasil lebih kecil dari panjang array |
| Anak kanan | `2 * i + 2` | Hasil lebih kecil dari panjang array |

Untuk indeks 1, induknya 0, anaknya 3 dan 4. Indeks 2 tidak punya anak karena indeks 5 sudah di luar array. Gunakan `(i - 1) // 2` di Python dan `Math.floor((i - 1) / 2)` di JS/TS.

### 10.2 Max heap: membalik prioritas

Ganti pilihan simulasi menjadi **Max heap**. Bentuk pohonnya sama, tetapi induk kini **lebih besar atau sama dengan** anaknya. Skor tertinggi ada di akar. Skor 70 tidak harus lebih tinggi daripada 80 karena mereka saudara.

```text
        90          Nilai   [90, 70, 80, 40, 60]
       /  \         Indeks    0   1   2   3   4
     70    80
    /  \
   40  60
```

**Peek** hanya melihat akar, tidak menghapusnya. Fungsi berikut mengasumsikan input sudah memenuhi aturan heap yang dipilih.

<div data-code-group>

```python
def peek(heap):
    return heap[0] if heap else None

print(peek([5, 10, 8, 20, 15]))    # 5
print(peek([90, 70, 80, 40, 60]))  # 90
print(peek([]))                     # None
```

```javascript
function peek(heap) {
  return heap[0] ?? null;
}

console.log(peek([5, 10, 8, 20, 15]));   // 5
console.log(peek([90, 70, 80, 40, 60])); // 90
console.log(peek([]));                   // null
```

```typescript
function peek(heap: number[]): number | null {
  return heap[0] ?? null;
}

console.log(peek([5, 10, 8, 20, 15]));   // 5
console.log(peek([90, 70, 80, 40, 60])); // 90
console.log(peek([]));                   // null
```

</div>

Peek min dan peek max membutuhkan waktu serta ruang tambahan O(1). Nilai `0` sah; jangan menganggapnya kosong. Max heap memudahkan melihat pemimpin permainan, tetapi **belum memberikan seluruh peringkat**.

Misalnya, A, B, C, D mencetak 1200, 2500, 1800, 3000 poin. Urutan `D, C, B, A` adalah max heap yang valid meski B mengalahkan C. Untuk menyimpan hanya dua pemenang, pakai [min heap kecil](#bab-10/2). Isinya berubah dari `[1200, 2500]` menjadi `[1800, 2500]` lalu `[2500, 3000]`. Akar menunjukkan ambang masuk, bukan juara.

<details>
<summary>Apakah angka terbesar di min heap pasti berada di slot terakhir?</summary>

Tidak. Pada min heap tadi, nilai 20 berada sebelum 15. Aturan hanya membandingkan induk dan anak. Mencari sembarang nilai masih bisa O(n). Berbeda dari BST, cabang kiri bukan berarti semua nilainya lebih kecil daripada cabang kanan.

</details>

## Sesi 2: Insert & Bubble Up

Ada tugas mendesak dengan prioritas 5. Masukkan ke min heap yang berisi `[10, 20, 30, 40, 50]`. Bagaimana menaruhnya di depan tanpa mengurutkan ulang lima tugas lama?

### 10.3 Jaga bentuk dahulu, lalu perbaiki urutan

**Insert** atau *push* menaruh nilai di slot kosong berikutnya, yaitu akhir array. Sekarang hanya hubungan dengan induknya yang mungkin salah. Selama anak lebih kecil daripada induknya, tukar lalu pindah ke indeks induk. Ini **bubble up** atau *sift up*. Berhenti ketika sampai di akar atau hubungan sudah benar, termasuk jika nilainya sama.

```text
Awal            [10, 20, 30, 40, 50]
Tambah 5        [10, 20, 30, 40, 50,  5]   indeks 5
Tukar 5 dan 30  [10, 20,  5, 40, 50, 30]   indeks 2
Tukar 5 dan 10  [ 5, 20, 10, 40, 50, 30]   indeks 0
```

<div data-code-group>

```python
class MinHeap:
    def __init__(self):
        self.heap = []

    def peek(self):
        return self.heap[0] if self.heap else None

    def insert(self, value):
        self.heap.append(value)
        i = len(self.heap) - 1
        while i > 0:
            parent = (i - 1) // 2
            if self.heap[parent] <= self.heap[i]:
                break
            self.heap[parent], self.heap[i] = self.heap[i], self.heap[parent]
            i = parent

antrean = MinHeap()
for nilai in [10, 20, 30, 40, 50, 5]:
    antrean.insert(nilai)
print(antrean.heap)    # [5, 20, 10, 40, 50, 30]
print(antrean.peek())  # 5
```

```javascript
class MinHeap {
  heap = [];

  peek() {
    return this.heap[0] ?? null;
  }

  insert(value) {
    const h = this.heap;
    h.push(value);
    let i = h.length - 1;
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (h[parent] <= h[i]) break;
      [h[parent], h[i]] = [h[i], h[parent]];
      i = parent;
    }
  }
}

const antrean = new MinHeap();
for (const nilai of [10, 20, 30, 40, 50, 5]) antrean.insert(nilai);
console.log(antrean.heap);   // [5, 20, 10, 40, 50, 30]
console.log(antrean.peek()); // 5
```

```typescript
class MinHeap {
  heap: number[] = [];

  peek(): number | null {
    return this.heap[0] ?? null;
  }

  insert(value: number): void {
    const h = this.heap;
    h.push(value);
    let i = h.length - 1;
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (h[parent] <= h[i]) break;
      [h[parent], h[i]] = [h[i], h[parent]];
      i = parent;
    }
  }
}

const antrean = new MinHeap();
for (const nilai of [10, 20, 30, 40, 50, 5]) antrean.insert(nilai);
console.log(antrean.heap);   // [5, 20, 10, 40, 50, 30]
console.log(antrean.peek()); // 5
```

</div>

**Untuk max heap**, balik kondisi berhenti menjadi `induk >= anak`. Coba tambah 95 pada simulasi: 95 melewati 80 lalu 90. Pada min heap `[3, 8, 6, 12, 9]`, coba tambahkan 2, 4, lalu 10 dalam **tiga percobaan terpisah**. Berapa pertukaran masing-masing?

<details>
<summary>Cek jumlah pertukaran</summary>

Dua, satu, dan nol. Nilai 2 melewati 6 dan 3; nilai 4 hanya melewati 6; nilai 10 sudah lebih besar daripada 6.

</details>

**Kuis 013 · tambah 10** melanjutkan hasil setelah 5 masuk. Pada `[5, 20, 10, 40, 50, 30]`, nilai baru menempati indeks 6. Induknya di indeks 2 juga bernilai 10. Tidak perlu menukar nilai yang sama.

**Mengapa O(log n)?** Tingkat penuh berisi 1, 2, 4, 8, ... simpul. Untuk `n ≥ 1`, tinggi pohon lengkap adalah `floor(log₂ n)` sisi. Setiap pertukaran naik satu tingkat. Bubble up butuh O(1) waktu jika langsung berhenti dan paling banyak O(log n), dengan ruang kerja O(1). Dengan [append amortisasi O(1)](#bab-02/2), insert berbiaya O(log n) secara amortisasi; satu resize bisa menyalin O(n) elemen.

## Sesi 3: Extract & Bubble Down

Pekerja mengambil satu tugas dari antrean. Kita perlu mengembalikan tugas terpenting **dan** menyiapkan tugas berikutnya. Berbeda dari peek, operasi ini mengurangi jumlah elemen.

### 10.4 Pindahkan elemen terakhir, lalu turunkan

Pada min heap, *extract min* mengeluarkan nilai terkecil. Simpan akar, ambil elemen terakhir, lalu letakkan di akar jika masih ada elemen lain. Dengan begitu tidak ada lubang di tengah pohon. Perbaiki jalur ke bawah dengan **bubble down** atau *sift down*.

```text
Awal              [1, 3, 2, 7, 5, 4, 6]
Simpan 1, naikkan 6 [6, 3, 2, 7, 5, 4]
Pilih 2, bukan 3    [2, 3, 6, 7, 5, 4]
Anak 6 hanya 4      [2, 3, 4, 7, 5, 6]
```

Mengapa tidak langsung tukar dengan anak kiri? Jika 3 naik, 2 masih lebih kecil dari akar baru. Pilih anak **terkecil** di min heap atau **terbesar** di max heap. Setelah menukar, lanjutkan dari posisi baru. Hentikan jika tidak ada anak yang lebih diprioritaskan.

Contoh ini menerima array yang **sudah berupa heap** dan mengubahnya langsung. Agar kedua arah mudah dibandingkan, fungsi menerima array yang di episode 014 disimpan sebagai `self.heap`. `extract_root` tanpa opsi adalah `extract_min`; aktifkan opsi maksimum untuk `extract_max`.

<div data-code-group>

```python
def bubble_down(heap, i, maksimum=False):
    def lebih_dulu(a, b):
        return a > b if maksimum else a < b

    while 2 * i + 1 < len(heap):
        anak = 2 * i + 1
        kanan = anak + 1
        if kanan < len(heap) and lebih_dulu(heap[kanan], heap[anak]):
            anak = kanan
        if not lebih_dulu(heap[anak], heap[i]):
            break
        heap[i], heap[anak] = heap[anak], heap[i]
        i = anak

def extract_root(heap, maksimum=False):
    if not heap:
        return None
    akar = heap[0]
    terakhir = heap.pop()
    if heap:
        heap[0] = terakhir
        bubble_down(heap, 0, maksimum)
    return akar

kecil = [1, 3, 2, 7, 5, 4, 6]
besar = [90, 70, 80, 40, 60]
print(extract_root(kecil), kecil)                 # 1 [2, 3, 4, 7, 5, 6]
print(extract_root(besar, maksimum=True), besar)  # 90 [80, 70, 60, 40]
```

```javascript
function bubbleDown(heap, i, maksimum = false) {
  const lebihDulu = (a, b) => maksimum ? a > b : a < b;
  while (2 * i + 1 < heap.length) {
    let anak = 2 * i + 1;
    const kanan = anak + 1;
    if (kanan < heap.length && lebihDulu(heap[kanan], heap[anak])) anak = kanan;
    if (!lebihDulu(heap[anak], heap[i])) break;
    [heap[i], heap[anak]] = [heap[anak], heap[i]];
    i = anak;
  }
}

function extractRoot(heap, maksimum = false) {
  if (!heap.length) return null;
  const akar = heap[0];
  const terakhir = heap.pop();
  if (heap.length) {
    heap[0] = terakhir;
    bubbleDown(heap, 0, maksimum);
  }
  return akar;
}

const kecil = [1, 3, 2, 7, 5, 4, 6];
const besar = [90, 70, 80, 40, 60];
console.log(extractRoot(kecil), kecil);       // 1 [2, 3, 4, 7, 5, 6]
console.log(extractRoot(besar, true), besar); // 90 [80, 70, 60, 40]
```

```typescript
function bubbleDown(heap: number[], i: number, maksimum = false): void {
  const lebihDulu = (a: number, b: number) => maksimum ? a > b : a < b;
  while (2 * i + 1 < heap.length) {
    let anak = 2 * i + 1;
    const kanan = anak + 1;
    if (kanan < heap.length && lebihDulu(heap[kanan], heap[anak])) anak = kanan;
    if (!lebihDulu(heap[anak], heap[i])) break;
    [heap[i], heap[anak]] = [heap[anak], heap[i]];
    i = anak;
  }
}

function extractRoot(heap: number[], maksimum = false): number | null {
  const akar = heap[0];
  const terakhir = heap.pop();
  if (terakhir === undefined) return null;
  if (heap.length) {
    heap[0] = terakhir;
    bubbleDown(heap, 0, maksimum);
  }
  return akar;
}

const kecil = [1, 3, 2, 7, 5, 4, 6];
const besar = [90, 70, 80, 40, 60];
console.log(extractRoot(kecil), kecil);       // 1 [2, 3, 4, 7, 5, 6]
console.log(extractRoot(besar, true), besar); // 90 [80, 70, 60, 40]
```

</div>

| Coba di simulasi | Hasil | Sisa heap |
| --- | --- | --- |
| Kosong | `None` / `null` | `[]` |
| Satu elemen `[8]` | `8` | `[]`, jangan menaruh 8 kembali |
| Satu anak setelah pemindahan `[1, 2, 3]` | `1` | `[2, 3]` |
| Nilai sama `[2, 2, 2, 2]` | `2` | `[2, 2, 2]`, tidak perlu tukar |
| Kuis 014 `[2, 5, 3, 8, 7, 4]` | `2` | `[3, 5, 4, 8, 7]`, 4 turun ke kanan |

Ekstraksi melewati paling jauh satu jalur setinggi O(log n). Bubble down iteratif memakai O(1) ruang kerja. Menghapus elemen pertama dengan menggeser semua elemen justru butuh O(n) waktu dan tidak menjamin heap tetap valid.

**Heapify bukan satu kali bubble down.** Untuk membangun heap dari array acak, mulai dari induk terakhir (`n // 2 - 1`), lalu jalankan bubble down pada setiap induk sampai akar. Daun sudah rapi; sekitar separuh simpul bahkan tidak perlu turun. Makin tinggi jarak yang mungkin ditempuh, makin sedikit simpulnya. Total pembangunan O(n), bukan O(n log n).

<details>
<summary>Bangun heap dari data acak dan ambil tugas berikutnya</summary>

Masukkan tugas 2 setelah membangun min heap. Coba prediksi nilai akar sebelum dan sesudah ekstraksi. Python punya pustaka `heapq`; di JS/TS langkah yang sama ditulis langsung.

<div data-code-group>

```python
from heapq import heapify, heappush, heappop

tugas = [8, 3, 6, 12, 9]
heapify(tugas)
heappush(tugas, 2)
print(tugas[0])         # 2, belum diambil
print(heappop(tugas))   # 2, dikeluarkan
print(tugas[0])         # 3
```

```javascript
const tugas = [8, 3, 6, 12, 9];
function turun(i) {
  while (2 * i + 1 < tugas.length) {
    let j = 2 * i + 1;
    if (j + 1 < tugas.length && tugas[j + 1] < tugas[j]) j++;
    if (tugas[i] <= tugas[j]) break;
    [tugas[i], tugas[j]] = [tugas[j], tugas[i]];
    i = j;
  }
}

for (let i = Math.floor(tugas.length / 2) - 1; i >= 0; i--) turun(i);
tugas.push(2);
let i = tugas.length - 1;
while (i > 0) {
  const p = Math.floor((i - 1) / 2);
  if (tugas[p] <= tugas[i]) break;
  [tugas[p], tugas[i]] = [tugas[i], tugas[p]];
  i = p;
}
console.log(tugas[0]); // 2
const akar = tugas[0];
const terakhir = tugas.pop();
if (tugas.length) {
  tugas[0] = terakhir;
  turun(0);
}
console.log(akar);     // 2
console.log(tugas[0]); // 3
```

```typescript
const tugas = [8, 3, 6, 12, 9];
function turun(i: number): void {
  while (2 * i + 1 < tugas.length) {
    let j = 2 * i + 1;
    if (j + 1 < tugas.length && tugas[j + 1] < tugas[j]) j++;
    if (tugas[i] <= tugas[j]) break;
    [tugas[i], tugas[j]] = [tugas[j], tugas[i]];
    i = j;
  }
}

for (let i = Math.floor(tugas.length / 2) - 1; i >= 0; i--) turun(i);
tugas.push(2);
let i = tugas.length - 1;
while (i > 0) {
  const p = Math.floor((i - 1) / 2);
  if (tugas[p] <= tugas[i]) break;
  [tugas[p], tugas[i]] = [tugas[i], tugas[p]];
  i = p;
}
console.log(tugas[0]); // 2
const akar = tugas[0];
const terakhir = tugas.pop();
if (terakhir !== undefined && tugas.length > 0) {
  tugas[0] = terakhir;
  turun(0);
}
console.log(akar);     // 2
console.log(tugas[0]); // 3
```

</div>

</details>

Dalam Python gunakan `heapq.heapify`, `heappush`, dan `heappop` untuk min heap. Berbeda dari fungsi latihan, `heappop` pada heap kosong memicu `IndexError`. JS/TS tidak menyediakan binary heap bawaan.

**Antrean pekerjaan.** Jika email berprioritas 3, tagihan 1, dan laporan 2, urutan pengambilan adalah tagihan, laporan, email. Di Python, pasangan `(prioritas, id)` memecah seri berdasarkan ID. Jika tugas yang masuk lebih dulu harus menang saat seri, pakai `(prioritas, urutan_masuk, id)` seperti pada [contoh pekerja antrean](#bab-06/3). Heap tidak mengurus percobaan ulang, penyimpanan permanen, atau jaminan semua tugas mendapat giliran.

## Sesi 4: Top K

Ada satu juta potongan dokumen, tetapi asisten AI hanya boleh membaca tiga yang paling relevan. Untuk apa mengurutkan peringkat ke-700.000 kalau tidak akan dipakai?

### 10.5 Podium dengan penjaga pintu

Bayangkan podium berkapasitas tiga orang. Penjaga hanya perlu tahu **siapa yang skornya terendah di podium**. Kalau pendatang baru lebih baik, keluarkan yang terendah. Kalau tidak, abaikan.

```text
Skor datang      8    3    6    9    4    7
Isi podium      [8] [3,8] [3,8,6] [6,8,9] [6,8,9] [7,8,9]
Ambang penuh                3       6       6       7
```

### 10.6 Memilih tiga skor tertinggi

<div data-code-group>

```python
from heapq import heappush, heapreplace

def top_k(skor, k):
    if type(k) is not int or k <= 0:
        raise ValueError("k harus bilangan bulat positif")
    podium = []
    for nilai in skor:
        if len(podium) < k:
            heappush(podium, nilai)
        elif nilai > podium[0]:
            heapreplace(podium, nilai)
    return sorted(podium, reverse=True)

print(top_k([8, 3, 6, 9, 4, 7], 3))  # [9, 8, 7]
```

```javascript
function topK(skor, k) {
  if (!Number.isInteger(k) || k <= 0) throw new RangeError("k harus bilangan bulat positif");
  const h = [];
  for (const nilai of skor) {
    if (h.length < k) {
      let i = h.length;
      h.push(nilai);
      while (i > 0) {
        const p = Math.floor((i - 1) / 2);
        if (h[p] <= h[i]) break;
        [h[i], h[p]] = [h[p], h[i]];
        i = p;
      }
    } else if (nilai > h[0]) {
      h[0] = nilai;
      let i = 0;
      while (2 * i + 1 < h.length) {
        let j = 2 * i + 1;
        if (j + 1 < h.length && h[j + 1] < h[j]) j++;
        if (h[i] <= h[j]) break;
        [h[i], h[j]] = [h[j], h[i]];
        i = j;
      }
    }
  }
  return h.sort((a, b) => b - a);
}

console.log(topK([8, 3, 6, 9, 4, 7], 3)); // [9, 8, 7]
```

```typescript
function topK(skor: number[], k: number): number[] {
  if (!Number.isInteger(k) || k <= 0) throw new RangeError("k harus bilangan bulat positif");
  const h: number[] = [];
  for (const nilai of skor) {
    if (h.length < k) {
      let i = h.length;
      h.push(nilai);
      while (i > 0) {
        const p = Math.floor((i - 1) / 2);
        if (h[p] <= h[i]) break;
        [h[i], h[p]] = [h[p], h[i]];
        i = p;
      }
    } else if (nilai > h[0]) {
      h[0] = nilai;
      let i = 0;
      while (2 * i + 1 < h.length) {
        let j = 2 * i + 1;
        if (j + 1 < h.length && h[j + 1] < h[j]) j++;
        if (h[i] <= h[j]) break;
        [h[i], h[j]] = [h[j], h[i]];
        i = j;
      }
    }
  }
  return h.sort((a, b) => b - a);
}

console.log(topK([8, 3, 6, 9, 4, 7], 3)); // [9, 8, 7]
```

</div>

Kenapa **min** heap untuk skor **tertinggi**? Kita perlu akses cepat ke anggota yang akan **dikeluarkan**, bukan pemenangnya. Setelah setiap langkah, podium menyimpan sampai k skor terbaik yang sudah terlihat. Elemen keempat 9 menggantikan 3. Nilai 4 gagal melewati ambang baru 6. Nilai 7 berhasil.

Untuk k kecil, ruang O(k) dan pemindaian O(n log k) untuk k ≥ 2. Hanya k hasil akhir yang diurutkan. Untuk k = 1 cukup `max`. Dalam pekerjaan sehari-hari `heapq.nlargest(k, data, key=...)` sering sudah cukup. Kalau hampir semua data ingin diurutkan, `sorted` lebih jelas.

<details>
<summary>Jika k = 3 tetapi hanya ada dua dokumen, apakah perlu mengisi podium dengan skor nol?</summary>

Tidak. Kembalikan dua dokumen yang benar-benar tersedia. Angka nol buatan bisa mengalahkan skor negatif yang sah. Jika produk mensyaratkan tepat tiga hasil, tampilkan bahwa kandidat belum cukup.

</details>

## Sesi 5: Pencarian AI

Dua layanan pencarian mengembalikan angka yang sama. Yang satu mengukur kemiripan, yang lain mengukur jarak. Jika keduanya diurutkan dari angka terbesar, salah satu daftar justru menampilkan hasil terburuk.

### 10.7 Tentukan arah dan pemecah seri

Simpan pasangan skor dan ID dokumen, bukan skor saja. Tentukan pemecah seri jika dua skor sama. Jika layanan mengembalikan **jarak** yang lebih kecil berarti lebih mirip, arah pembanding harus dibalik. Heap tidak menghitung kemiripan dan tidak menghindarkan kita dari menghitung sejuta skor. Mempersempit kandidat adalah persoalan lain.

<div data-code-group>

```python
from heapq import nsmallest

jarak = {"A": 8, "B": 3, "C": 6, "D": 3}
hasil = nsmallest(2, jarak, key=lambda kode: (jarak[kode], kode))
print(hasil)  # ['B', 'D']
```

```javascript
const jarak = new Map([["A", 8], ["B", 3], ["C", 6], ["D", 3]]);
const terbaik = [];
for (const kandidat of jarak) {
  terbaik.push(kandidat);
  terbaik.sort(([a, x], [b, y]) => x - y || a.localeCompare(b));
  if (terbaik.length > 2) terbaik.pop();
}
console.log(terbaik.map(([id]) => id)); // ["B", "D"]
```

```typescript
const jarak = new Map([["A", 8], ["B", 3], ["C", 6], ["D", 3]]);
const terbaik: [string, number][] = [];
for (const kandidat of jarak) {
  terbaik.push(kandidat);
  terbaik.sort(([a, x], [b, y]) => x - y || a.localeCompare(b));
  if (terbaik.length > 2) terbaik.pop();
}
console.log(terbaik.map(([id]) => id)); // ["B", "D"]
```

</div>

Python menyediakan `nsmallest`. Untuk tepat dua hasil, JS/TS cukup mengurutkan paling banyak tiga kandidat tiap langkah, lalu membuang yang terburuk. Dengan ID satu huruf kapital seperti di sini, waktunya O(n) dan ruang kerja O(1). Jika jumlah pemenang ikut bertambah, pakai strategi heap pada sesi sebelumnya.

Angka 3 lebih dekat daripada 6 dan 8. Saat seri kita memilih berdasarkan ID agar urutannya konsisten. Untuk skor kemiripan, gunakan `nlargest` atau ambil `nsmallest` dengan kunci `(-skor, kode)` agar ID terkecil tetap menang saat seri.

### 10.8 Validasi sebelum memilih

Bayangkan dua kandidat teratas merujuk dokumen yang sama. Jika targetnya dua **dokumen berbeda**, singkirkan duplikat berdasarkan ID dokumen dan simpan skor terbaik masing-masing sebelum memilih. Jika tidak, pengguna mungkin hanya melihat satu hasil. Perhitungkan juga ruang untuk menyimpan skor per ID.

Dengan podium `[7, 8, 9]`, datang skor 7 lagi. Haruskah kita menggantinya?

<details>
<summary>Lihat pembahasan</summary>

Jika hanya nilai yang penting, tidak. Kalau dokumen terbaru harus menang saat seri, bandingkan pasangan skor dan waktu. Jika semua yang seri harus masuk, ukuran hasil bisa melebihi k; itu aturan produk yang berbeda.

</details>
