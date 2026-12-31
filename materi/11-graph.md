# Graph & pencarian rute

## Sesi 1: BFS & DFS

Dari halte A ke D ada bus langsung 9 menit. Lewat B dan C perlu tiga perjalanan pendek, total 5 menit. Rute “terpendek” ternyata tergantung apa yang ingin kamu hemat.

### 11.1 Titik, hubungan, dan harga perjalanan

**Graph** adalah kumpulan simpul (*vertex*) dan hubungan (*edge*). Hubungan bisa berarah seperti mengikuti akun atau dua arah seperti pertemanan. Angka pada hubungan disebut bobot. Di sini semua jalan searah, bobotnya menit.

```text
A ───────── 9 ────────→ D
│                       ↑
2                       1
↓                       │
B ───────── 2 ────────→ C
```

**Adjacency list** mencatat tetangga per simpul: `A: [(B,2), (D,9)]`. Ruang O(V + E) untuk V simpul dan E hubungan. Cocok jika tiap titik hanya terhubung ke sedikit titik lain.

**Adjacency matrix** menyediakan tabel V × V. Baris A dengan kolom A,B,C,D berisi `[-, 2, -, 9]`. Membaca hubungan langsung O(1), tetapi memori O(V²). Gunakan penanda khusus untuk tidak terhubung karena bobot nol bisa sah.

### 11.2 BFS dan DFS: menyebar atau menyelam?

**Breadth First Search** seperti riak air: lihat semua tetangga satu langkah, lalu dua langkah. Gunakan [queue](06-queue.md). Dari A, B dan D sama-sama satu langkah. BFS memilih bus langsung bila tujuan kita meminimalkan jumlah perjalanan.

Setiap halte punya daftar jalan keluar, termasuk D yang daftarnya kosong. Bobot tetap dicatat, tetapi BFS hanya menghitung ruas.

<div data-code-group>

```python
from collections import deque

jalan = {"A": [("B", 2), ("D", 9)], "B": [("C", 2)],
         "C": [("D", 1)], "D": []}
jarak = {"A": 0}
antrean = deque(["A"])
while antrean:
    asal = antrean.popleft()
    for tujuan, menit in jalan[asal]:
        if tujuan not in jarak:
            jarak[tujuan] = jarak[asal] + 1
            antrean.append(tujuan)
print(jarak.get("D", "Rute tidak tersedia"))  # 1 perjalanan
```

```javascript
const jalan = {
  A: [["B", 2], ["D", 9]], B: [["C", 2]], C: [["D", 1]], D: [],
};
const jarak = new Map([["A", 0]]);
const antrean = ["A"];
for (let depan = 0; depan < antrean.length; depan++) {
  const asal = antrean[depan];
  for (const [tujuan] of jalan[asal]) {
    if (!jarak.has(tujuan)) {
      jarak.set(tujuan, jarak.get(asal) + 1);
      antrean.push(tujuan);
    }
  }
}
console.log(jarak.get("D") ?? "Rute tidak tersedia"); // 1 perjalanan
```

```typescript
const jalan: Record<string, [string, number][]> = {
  A: [["B", 2], ["D", 9]], B: [["C", 2]], C: [["D", 1]], D: [],
};
const jarak = new Map<string, number>([["A", 0]]);
const antrean = ["A"];
for (let depan = 0; depan < antrean.length; depan++) {
  const asal = antrean[depan];
  for (const [tujuan] of jalan[asal]) {
    if (!jarak.has(tujuan)) {
      jarak.set(tujuan, jarak.get(asal)! + 1);
      antrean.push(tujuan);
    }
  }
}
console.log(jarak.get("D") ?? "Rute tidak tersedia"); // 1 perjalanan
```

</div>

Tandai saat masuk antrean supaya dua teman tidak mendaftarkan orang yang sama. Itu juga alasan `jarak.get(asal)!` di TypeScript aman: semua halte dalam antrean sudah punya jarak. Python mengambil dari depan `deque`; JavaScript dan TypeScript memajukan indeks `depan` agar tidak perlu menggeser seluruh array. `??` mempertahankan jarak nol ke titik awal.

**Depth First Search** mengikuti satu jalur sampai buntu lalu mundur, seperti menjelajah labirin. Gunakan rekursi atau stack. Jika memilih B dulu, DFS mengunjungi A, B, C, D. Ia tidak menjamin jalur terpendek. Dengan adjacency list dan operasi tabel hash rata-rata O(1), BFS dan DFS perlu waktu O(V + E) untuk seluruh graph dan ruang tambahan O(V). Untuk jalur yang sangat dalam, gunakan stack eksplisit agar tidak melewati batas rekursi.

<div data-code-group>

```python
tetangga = {"A": ["B", "D"], "B": ["C"], "C": ["D"], "D": []}
dikunjungi = set()

def telusuri(titik):
    if titik in dikunjungi:
        return
    dikunjungi.add(titik)
    print(titik)
    for tujuan in tetangga[titik]:
        telusuri(tujuan)

telusuri("A")  # A, B, C, D
```

```javascript
const tetangga = { A: ["B", "D"], B: ["C"], C: ["D"], D: [] };
const dikunjungi = new Set();

function telusuri(titik) {
  if (dikunjungi.has(titik)) return;
  dikunjungi.add(titik);
  console.log(titik);
  for (const tujuan of tetangga[titik]) telusuri(tujuan);
}

telusuri("A"); // A, B, C, D
```

```typescript
const tetangga: Record<string, string[]> = {
  A: ["B", "D"], B: ["C"], C: ["D"], D: [],
};
const dikunjungi = new Set<string>();

function telusuri(titik: string): void {
  if (dikunjungi.has(titik)) return;
  dikunjungi.add(titik);
  console.log(titik);
  for (const tujuan of tetangga[titik]) telusuri(tujuan);
}

telusuri("A"); // A, B, C, D
```

</div>

<details>
<summary>Jika ditambahkan jalan D → A, apakah DFS berjalan selamanya?</summary>

Tidak. A sudah ditandai sebelum DFS mengejar cabang B. Ketika kembali ke A, fungsi langsung berhenti. Namun daftar kunjungan saja tidak bisa membedakan jalur yang berputar dan dua jalur yang sekadar bertemu di D.

</details>

## Sesi 2: Rute tercepat

Bus langsung butuh 9 menit. Jalur lewat dua halte lain hanya butuh 5 menit. Kita perlu memprioritaskan **total biaya sejak titik awal**, bukan hanya memilih jalan berikutnya yang paling pendek.

### 11.3 Dijkstra: hitung menit, bukan ruas

```text
A ── 9 ────────────→ D
A ── 2 → B ── 2 → C ── 1 → D
```

Catat waktu terbaik sementara. Dari A, B butuh 2 dan D butuh 9. Ambil kandidat termurah, B. Melalui B, C bisa dicapai dalam 4. Melalui C, waktu ke D membaik dari 9 menjadi 5. Proses memperbaiki perkiraan ini disebut **relaksasi**.

Python memakai `heapq`. Di JavaScript dan TypeScript kita buat [min heap](10-heap.md) kecil: `masuk` menaikkan kandidat baru, `ambil` mengeluarkan akar lalu menurunkan penggantinya. Saat menit sama, bandingkan nama halte A–D seperti pada pasangan di Python.

<div data-code-group>

```python
from heapq import heappush, heappop

def tercepat(jalan, awal):
    waktu = {awal: 0}
    lewat = {}
    antrean = [(0, awal)]
    while antrean:
        total, titik = heappop(antrean)
        if total != waktu[titik]:
            continue
        for tujuan, biaya in jalan[titik]:
            baru = total + biaya
            if baru < waktu.get(tujuan, float("inf")):
                waktu[tujuan] = baru
                lewat[tujuan] = titik
                heappush(antrean, (baru, tujuan))
    return waktu, lewat

jalan = {"A": [("B", 2), ("D", 9)], "B": [("C", 2)],
         "C": [("D", 1)], "D": []}
waktu, lewat = tercepat(jalan, "A")
tujuan = "D"
if tujuan in waktu:
    print(waktu[tujuan])  # 5
    rute = [tujuan]
    while rute[-1] != "A":
        rute.append(lewat[rute[-1]])
    print(" → ".join(reversed(rute)))  # A → B → C → D
else:
    print("Rute tidak tersedia")
```

```javascript
function duluan(a, b) {
  return a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
}

function masuk(heap, item) {
  let i = heap.length;
  heap.push(item);
  while (i > 0) {
    const induk = Math.floor((i - 1) / 2);
    if (!duluan(item, heap[induk])) break;
    heap[i] = heap[induk];
    i = induk;
  }
  heap[i] = item;
}

function ambil(heap) {
  const akar = heap[0];
  const akhir = heap.pop();
  if (heap.length === 0) return akar;
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let anak = 2 * i + 1;
    if (anak + 1 < heap.length && duluan(heap[anak + 1], heap[anak])) anak++;
    if (!duluan(heap[anak], akhir)) break;
    heap[i] = heap[anak];
    i = anak;
  }
  heap[i] = akhir;
  return akar;
}

function tercepat(jalan, awal) {
  const waktu = new Map([[awal, 0]]);
  const lewat = new Map();
  const antrean = [[0, awal]];
  while (antrean.length) {
    const [total, titik] = ambil(antrean);
    if (total !== waktu.get(titik)) continue;
    for (const [tujuan, biaya] of jalan[titik]) {
      const baru = total + biaya;
      if (baru < (waktu.get(tujuan) ?? Infinity)) {
        waktu.set(tujuan, baru);
        lewat.set(tujuan, titik);
        masuk(antrean, [baru, tujuan]);
      }
    }
  }
  return { waktu, lewat };
}

const jalan = {
  A: [["B", 2], ["D", 9]], B: [["C", 2]], C: [["D", 1]], D: [],
};
const { waktu, lewat } = tercepat(jalan, "A");
const tujuan = "D";
if (waktu.has(tujuan)) {
  console.log(waktu.get(tujuan)); // 5
  const rute = [tujuan];
  while (rute[rute.length - 1] !== "A") {
    rute.push(lewat.get(rute[rute.length - 1]));
  }
  console.log(rute.reverse().join(" → ")); // A → B → C → D
} else {
  console.log("Rute tidak tersedia");
}
```

```typescript
type Kandidat = [menit: number, halte: string];
type Jalan = Record<string, [tujuan: string, biaya: number][]>;

function duluan(a: Kandidat, b: Kandidat): boolean {
  return a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
}

function masuk(heap: Kandidat[], item: Kandidat): void {
  let i = heap.length;
  heap.push(item);
  while (i > 0) {
    const induk = Math.floor((i - 1) / 2);
    if (!duluan(item, heap[induk])) break;
    heap[i] = heap[induk];
    i = induk;
  }
  heap[i] = item;
}

function ambil(heap: Kandidat[]): Kandidat {
  const akar = heap[0];
  const akhir = heap.pop()!;
  if (heap.length === 0) return akar;
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let anak = 2 * i + 1;
    if (anak + 1 < heap.length && duluan(heap[anak + 1], heap[anak])) anak++;
    if (!duluan(heap[anak], akhir)) break;
    heap[i] = heap[anak];
    i = anak;
  }
  heap[i] = akhir;
  return akar;
}

function tercepat(jalan: Jalan, awal: string) {
  const waktu = new Map<string, number>([[awal, 0]]);
  const lewat = new Map<string, string>();
  const antrean: Kandidat[] = [[0, awal]];
  while (antrean.length) {
    const [total, titik] = ambil(antrean);
    if (total !== waktu.get(titik)) continue;
    for (const [tujuan, biaya] of jalan[titik]) {
      const baru = total + biaya;
      if (baru < (waktu.get(tujuan) ?? Infinity)) {
        waktu.set(tujuan, baru);
        lewat.set(tujuan, titik);
        masuk(antrean, [baru, tujuan]);
      }
    }
  }
  return { waktu, lewat };
}

const jalan: Jalan = {
  A: [["B", 2], ["D", 9]], B: [["C", 2]], C: [["D", 1]], D: [],
};
const { waktu, lewat } = tercepat(jalan, "A");
const tujuan = "D";
if (waktu.has(tujuan)) {
  console.log(waktu.get(tujuan)); // 5
  const rute = [tujuan];
  while (rute[rute.length - 1] !== "A") {
    rute.push(lewat.get(rute[rute.length - 1])!);
  }
  console.log(rute.reverse().join(" → ")); // A → B → C → D
} else {
  console.log("Rute tidak tersedia");
}
```

</div>

Ikuti `lewat` dari D ke C ke B ke A, lalu balik untuk menampilkan rute. Entri 9 menit masih di heap tapi dilewati karena sudah usang. Pada graph sederhana dengan heap, waktunya O((V + E) log V). Ruang tambahan O(V + E) karena beberapa kandidat untuk halte yang sama bisa menunggu di heap. Dijkstra mensyaratkan bobot **tidak negatif**: rute yang sudah termurah tidak akan dikalahkan lewat jalan yang tiba-tiba mengurangi biaya.

### 11.4 Saat ada biaya negatif

**Bellman-Ford** mencoba memperbaiki jarak lewat semua sisi berulang kali, paling banyak V − 1 putaran untuk jalur sederhana. Jika pada putaran tambahan masih bisa membaik dari titik yang terjangkau, ada siklus berbobot total negatif yang bisa dicapai. Untuk tujuan yang dapat dijangkau dari siklus itu, tidak ada biaya minimum terbatas. Biaya algoritma O(VE); waktu perjalanan biasa tidak membutuhkannya.

<details>
<summary>Berapa waktu terbaik jika jalan B ke C ditutup? Bagaimana jika jalan langsung juga ditutup?</summary>

Tinggal 9 menit lewat jalan langsung. Jika keduanya tutup, D tidak terjangkau. Periksa `tujuan in waktu` di Python atau `waktu.has(tujuan)` di JavaScript dan TypeScript. Nol berarti tujuan sudah tercapai tanpa biaya.

</details>

## Sesi 3: Dependensi AI

Pekerja pertama sudah memecah dokumen. Pekerja kedua belum selesai membuat metadata. Kapan aman menyimpan hasil pencarian? Kita perlu melihat **semua prasyarat**, bukan sekadar pekerjaan pertama yang selesai.

### 11.5 Urutkan pekerjaan

`Unduh → Pecah teks → Buat embedding → Simpan indeks`. Jika “Simpan indeks” juga perlu metadata dari langkah terpisah, tunggu kedua prasyaratnya. **Topological sort** menghasilkan urutan yang menghormati semua panah.

1. Hitung jumlah prasyarat tiap tugas. Masukkan yang nol ke antrean.
2. Ambil satu, catat ke urutan, kurangi hitungan semua penerusnya. Masukkan penerus yang kini nol.
3. Jika antrean kosong sebelum semua tercatat, ada siklus. Contoh: Unduh menunggu Simpan, padahal Simpan menunggu Unduh.

Ini cara mendeteksi siklus **berarah**. Pada DFS berarah, tanda siklus adalah panah kembali ke simpul yang masih aktif di jalur saat ini, bukan sembarang simpul yang pernah dikunjungi.

### 11.6 Jalankan pemeriksaan sebelum memulai

Tuliskan semua tugas sebagai kunci, termasuk yang tidak punya prasyarat. Python menyediakan `TopologicalSorter`. Di JavaScript dan TypeScript, kita ikuti tiga langkah tadi. Kalau masih ada tugas tertahan, ikuti prasyarat yang belum selesai sampai bertemu nama yang sama lagi. Balik bagian yang berulang untuk menunjukkan siklus searah panah.

<div data-code-group>

```python
from graphlib import TopologicalSorter, CycleError

butuh = {
    "Unduh": [],
    "Pecah": ["Unduh"],
    "Metadata": ["Unduh"],
    "Embedding": ["Pecah"],
    "Simpan": ["Metadata", "Embedding"],
}
try:
    print(list(TopologicalSorter(butuh).static_order()))
except CycleError as error:
    print("Prasyarat melingkar:", error.args[1])
```

```javascript
const butuh = {
  Unduh: [],
  Pecah: ["Unduh"],
  Metadata: ["Unduh"],
  Embedding: ["Pecah"],
  Simpan: ["Metadata", "Embedding"],
};
const tugas = Object.keys(butuh);
const penerus = Object.fromEntries(tugas.map(nama => [nama, []]));
const sisa = Object.fromEntries(tugas.map(nama => [nama, butuh[nama].length]));
for (const nama of tugas) {
  for (const syarat of butuh[nama]) penerus[syarat].push(nama);
}

const urutan = tugas.filter(nama => sisa[nama] === 0);
for (let depan = 0; depan < urutan.length; depan++) {
  for (const nama of penerus[urutan[depan]]) {
    sisa[nama]--;
    if (sisa[nama] === 0) urutan.push(nama);
  }
}
if (urutan.length === tugas.length) {
  console.log(urutan);
} else {
  let titik = tugas.find(nama => sisa[nama] > 0);
  const jalur = new Set();
  while (!jalur.has(titik)) {
    jalur.add(titik);
    titik = [...butuh[titik]].reverse().find(nama => sisa[nama] > 0);
  }
  const langkah = [...jalur, titik];
  console.log("Prasyarat melingkar:", langkah.slice(langkah.indexOf(titik)).reverse());
}
```

```typescript
const butuh: Record<string, string[]> = {
  Unduh: [],
  Pecah: ["Unduh"],
  Metadata: ["Unduh"],
  Embedding: ["Pecah"],
  Simpan: ["Metadata", "Embedding"],
};
const tugas = Object.keys(butuh);
const penerus: Record<string, string[]> =
  Object.fromEntries(tugas.map(nama => [nama, []]));
const sisa: Record<string, number> =
  Object.fromEntries(tugas.map(nama => [nama, butuh[nama].length]));
for (const nama of tugas) {
  for (const syarat of butuh[nama]) penerus[syarat].push(nama);
}

const urutan = tugas.filter(nama => sisa[nama] === 0);
for (let depan = 0; depan < urutan.length; depan++) {
  for (const nama of penerus[urutan[depan]]) {
    sisa[nama]--;
    if (sisa[nama] === 0) urutan.push(nama);
  }
}
if (urutan.length === tugas.length) {
  console.log(urutan);
} else {
  let titik = tugas.find(nama => sisa[nama] > 0)!;
  const jalur = new Set<string>();
  while (!jalur.has(titik)) {
    jalur.add(titik);
    titik = [...butuh[titik]].reverse().find(nama => sisa[nama] > 0)!;
  }
  const langkah = [...jalur, titik];
  console.log("Prasyarat melingkar:", langkah.slice(langkah.indexOf(titik)).reverse());
}
```

</div>

Berbeda dari daftar jalan, di sini setiap kunci mencantumkan **pendahulu**, bukan penerus. Salah satu hasilnya `Unduh → Pecah → Metadata → Embedding → Simpan`. Setelah Unduh selesai, Metadata dan Pecah boleh berjalan bersama. Urutan yang sah tidak selalu tunggal, begitu pula siklus yang bisa dilaporkan. Pemeriksaan ini memakai waktu dan ruang O(V + E) untuk V tugas dan E prasyarat. Membuat urutan saja belum menjalankan tugas; penjadwal tetap perlu memeriksa keberhasilan aktual.

Ubah prasyarat Unduh menjadi `["Simpan"]`. Sebelum menjalankan ulang, prediksi ada berapa tugas yang bisa dimulai.

<details>
<summary>Lihat pembahasan</summary>

Nol. Semua tugas menunggu sesuatu. Menambah pekerja tidak bisa memperbaiki siklus seperti ini. Putuskan ketergantungan yang salah, misalnya bedakan indeks lama yang sudah tersedia dan indeks baru yang akan dibuat.

</details>
