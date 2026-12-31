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

<div data-code-group>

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

```javascript
function adaPasangan(harga, target) {
  let kiri = 0, kanan = harga.length - 1;
  while (kiri < kanan) {
    const total = harga[kiri] + harga[kanan];
    if (total === target) return true;
    if (total < target) kiri++;
    else kanan--;
  }
  return false;
}

console.log(adaPasangan([1, 3, 4, 6, 8], 10)); // true
```

```typescript
function adaPasangan(harga: number[], target: number): boolean {
  let kiri = 0, kanan = harga.length - 1;
  while (kiri < kanan) {
    const total = harga[kiri] + harga[kanan];
    if (total === target) return true;
    if (total < target) kiri++;
    else kanan--;
  }
  return false;
}

console.log(adaPasangan([1, 3, 4, 6, 8], 10)); // true
```

</div>

Setiap langkah yang belum menemukan pasangan memperpendek jarak satu posisi. Untuk data terurut menaik, waktu O(n), ruang tambahan O(1). Daftar kosong atau satu barang langsung menghasilkan salah. Pakai harga dalam satuan bulat; di JavaScript dan TypeScript pastikan harga, target, dan jumlahnya masih bilangan bulat aman agar perbandingan tepat.

Pada daftar acak kamu bisa mengurutkan dahulu, atau simpan harga yang sudah terlihat dalam [set](07-hashing.md) lalu cari `target - harga` sebelum memasukkan harga sekarang. Dengan set, waktu rata-rata O(n) tetapi ruang O(n).

<details>
<summary>Kenapa teknik ini bisa gagal pada [4, 8, 6, 1] dengan target 10?</summary>

Empat ditambah satu terlalu kecil, jadi teknik dua ujung mencoret empat. Padahal empat berpasangan dengan enam. Bukti bahwa angka terakhir adalah yang terbesar tidak lagi berlaku. Urutkan dahulu atau gunakan set.

</details>

## Sesi 2: Sorting

Tiga pesanan datang berurutan, dua di antaranya punya prioritas sama. Angka prioritas lebih kecil dilayani lebih dulu. Bagaimana mengurutkan tanpa menukar dua pesanan yang prioritasnya sama?

### 17.3 Mempersiapkan data

Mengurutkan seperti menyusun map menurut tanggal sebelum mengarsipkannya. Di Python, `sorted(data)` membuat daftar baru; `data.sort()` mengubah daftar asli. Di JavaScript dan TypeScript, `sort()` juga mengubah array asal, jadi salin dulu dengan `[...pesanan]`.

<div data-code-group>

```python
pesanan = [("Rani", 2), ("Dio", 1), ("Eka", 2)]
print(sorted(pesanan, key=lambda p: p[1]))
# [('Dio', 1), ('Rani', 2), ('Eka', 2)]
```

```javascript
const pesanan = [["Rani", 2], ["Dio", 1], ["Eka", 2]];
const urut = [...pesanan].sort((a, b) => a[1] - b[1]);
console.log(urut); // [['Dio', 1], ['Rani', 2], ['Eka', 2]]
```

```typescript
type Pesanan = [nama: string, prioritas: number];
const pesanan: Pesanan[] = [["Rani", 2], ["Dio", 1], ["Eka", 2]];
const urut = [...pesanan].sort((a, b) => a[1] - b[1]);
console.log(urut); // [['Dio', 1], ['Rani', 2], ['Eka', 2]]
```

</div>

Python menerima fungsi `key` untuk mengambil prioritas. Pembanding di JavaScript dan TypeScript mengembalikan angka negatif jika `a` harus lebih dulu, nol jika seri, positif jika `b` lebih dulu. Tanpa pembanding, `sort()` JavaScript membandingkan representasi teks, sehingga 100 mendahului 20.

Pengurutan di sini **stabil**: dua kunci sama mempertahankan urutan relatifnya. Rani tetap sebelum Eka. Jika urutan asal dari API tak menentu, pakai kunci tambahan seperti `(prioritas, id)` agar halaman konsisten. Untuk perencanaan, anggarkan O(n log n) waktu untuk pengurutan berbasis perbandingan yang efisien dan O(n) ruang untuk salinan. JavaScript tidak menjamin algoritma atau kompleksitas tertentu untuk `sort()`.

### 17.4 Divide and conquer

**Merge sort** membagi daftar menjadi dua hingga masing-masing tinggal satu elemen. Untuk menggabungkan `[1, 6]` dan `[3, 8]`, ambil kepala lebih kecil: 1, lalu 3, lalu 6, lalu sisa 8. Saat seri, ambil dari kiri agar stabil.

Ada sekitar log₂ n tingkat pembagian. Di setiap tingkat, total elemen yang digabung paling banyak n, sehingga waktunya O(n log n) dengan ruang bantu array O(n). Berbeda dari [DP](13-dp.md), dua bagian ini bisa diselesaikan sendiri tanpa saling meminta hasil yang sama. Contoh ini hanya menjalankan tahap **menggabungkan** dua aliran log terurut.

<div data-code-group>

```python
from heapq import merge

server_a = [(1, "A"), (6, "A")]
server_b = [(3, "B"), (8, "B")]
for waktu, asal in merge(server_a, server_b, key=lambda catatan: catatan[0]):
    print(waktu, asal)  # 1 A, 3 B, 6 A, 8 B
```

```javascript
function* gabung(a, b) {
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i][0] <= b[j][0]) yield a[i++];
    else yield b[j++];
  }
  while (i < a.length) yield a[i++];
  while (j < b.length) yield b[j++];
}

const serverA = [[1, "A"], [6, "A"]];
const serverB = [[3, "B"], [8, "B"]];
for (const [waktu, asal] of gabung(serverA, serverB)) {
  console.log(waktu, asal); // 1 A, 3 B, 6 A, 8 B
}
```

```typescript
type Catatan = [waktu: number, asal: string];

function* gabung(a: Catatan[], b: Catatan[]): Generator<Catatan> {
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i][0] <= b[j][0]) yield a[i++];
    else yield b[j++];
  }
  while (i < a.length) yield a[i++];
  while (j < b.length) yield b[j++];
}

const serverA: Catatan[] = [[1, "A"], [6, "A"]];
const serverB: Catatan[] = [[3, "B"], [8, "B"]];
for (const [waktu, asal] of gabung(serverA, serverB)) {
  console.log(waktu, asal); // 1 A, 3 B, 6 A, 8 B
}
```

</div>

`heapq.merge` di Python dan generator `function*` dengan `yield` mengeluarkan hasil satu per satu tanpa membuat daftar gabungan. Setelah satu sumber habis, keluarkan sisa sumber lain. Untuk dua aliran dengan panjang n dan m, waktunya O(n + m) dan ruang tambahan O(1). Kalau salah satu sumber masih acak, hasil akhir belum tentu terurut.

Coba waktu B `[1, 8]` seperti di simulasi. Saat kedua catatan pertama sama-sama bernilai 1, A keluar dulu. Mengganti `<=` dengan `<` akan membuat B menang saat seri.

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

**Meet in the middle:** untuk mencari [subset](14-backtracking.md) berjumlah 10 dari `[2, 4, 5, 6]`, daftar jumlah kiri `{0,2,4,6}` dan kanan `{0,5,6,11}`. Untuk 4 di kiri, cari 6 di kanan. Dengan 40 barang, buat dua kelompok sekitar sejuta kemungkinan per sisi alih-alih sekitar satu triliun kombinasi penuh. Jika jumlah dibangun bertahap dan satu sisi disimpan dalam set untuk mencari pelengkap, waktu rata-rata dan ruang terburuk O(2^(n/2)). Mencoba setiap pasangan jumlah kiri dan kanan justru menghilangkan penghematan waktu itu.

### 17.6 Uji aturan geser dengan angka negatif

Simulasi sengaja membiarkan `[-3, 8]` melewati algoritma untuk menunjukkan kegagalannya. Kode berikut menolak data seperti itu sebelum menggeser jendela.

<div data-code-group>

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

```javascript
function panjangMinimum(data, target) {
  if (target <= 0 || data.some(x => x < 0)) {
    throw new RangeError("Butuh target positif dan data nonnegatif");
  }
  let kiri = 0, total = 0, terbaik = data.length + 1;
  for (const [kanan, nilai] of data.entries()) {
    total += nilai;
    while (total >= target) {
      terbaik = Math.min(terbaik, kanan - kiri + 1);
      total -= data[kiri];
      kiri++;
    }
  }
  return terbaik > data.length ? null : terbaik;
}

console.log(panjangMinimum([2, 3, 5], 8)); // 2
console.log(panjangMinimum([2, 3], 8));    // null
```

```typescript
function panjangMinimum(data: number[], target: number): number | null {
  if (target <= 0 || data.some(x => x < 0)) {
    throw new RangeError("Butuh target positif dan data nonnegatif");
  }
  let kiri = 0, total = 0, terbaik = data.length + 1;
  for (const [kanan, nilai] of data.entries()) {
    total += nilai;
    while (total >= target) {
      terbaik = Math.min(terbaik, kanan - kiri + 1);
      total -= data[kiri];
      kiri++;
    }
  }
  return terbaik > data.length ? null : terbaik;
}

console.log(panjangMinimum([2, 3, 5], 8)); // 2
console.log(panjangMinimum([2, 3], 8));    // null
```

</div>

Mengapa ada `while` di dalam `for` tetapi tetap linear? Kedua penunjuk hanya bergerak maju. Setiap angka masuk satu kali dan keluar paling banyak sekali. Termasuk pemeriksaan awal, waktu O(n) dan ruang tambahan O(1). Berbeda dari jendela berukuran tetap di [bab 02](02-array.md), di sini lebarnya berubah mengikuti syarat jumlah.

Untuk data kosong atau ketika tidak ada rentang yang memenuhi syarat, hasilnya `None` di Python atau `null` di JavaScript dan TypeScript. Ini berbeda dari masukan yang melanggar kontrak, seperti target nol.

<details>
<summary>Dari [2, 4, 5, 6], bolehkah 4 dan 6 dipakai bersama untuk target 10?</summary>

Boleh jika pertanyaannya subset atau dua barang berbeda. Tidak untuk segmen berurutan karena ada 5 di tengah. Pastikan arti “kombinasi” disepakati sebelum menulis solusi.

</details>

## Sesi 4: Uji asumsi

Optimasi baru lolos satu contoh yang kamu buat sendiri. Sebelum mengganti kode produksi, adu dengan versi sederhana yang memeriksa semua pasangan posisi berbeda.

### 17.7 Uji dengan pembanding

Versi dua telunjuk hanya menerima daftar terurut. Pembanding di bawah mencoba pasangan posisi `i < j` tanpa memakai aturan mencoret kandidat. Di Python, `itertools.combinations(data, 2)` juga bisa menghasilkan pasangan itu, tetapi dua loop memperlihatkan batas indeksnya.

<div data-code-group>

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

def pembanding(data, target):
    for i in range(len(data)):
        for j in range(i + 1, len(data)):
            if data[i] + data[j] == target:
                return True
    return False

jumlah = 0
for data in [[], [5], [5, 5], [-3, 0, 8], [1, 3, 4, 6, 8]]:
    for target in range(-5, 18):
        if ada_pasangan(data, target) != pembanding(data, target):
            raise AssertionError((data, target))
        jumlah += 1
print(jumlah, "kasus cocok")  # 115 kasus cocok
```

```javascript
function adaPasangan(harga, target) {
  let kiri = 0, kanan = harga.length - 1;
  while (kiri < kanan) {
    const total = harga[kiri] + harga[kanan];
    if (total === target) return true;
    if (total < target) kiri++;
    else kanan--;
  }
  return false;
}

function pembanding(data, target) {
  for (let i = 0; i < data.length; i++) {
    for (let j = i + 1; j < data.length; j++) {
      if (data[i] + data[j] === target) return true;
    }
  }
  return false;
}

let jumlah = 0;
for (const data of [[], [5], [5, 5], [-3, 0, 8], [1, 3, 4, 6, 8]]) {
  for (let target = -5; target < 18; target++) {
    if (adaPasangan(data, target) !== pembanding(data, target)) {
      throw new Error(`Data [${data}], target ${target}`);
    }
    jumlah++;
  }
}
console.log(jumlah, "kasus cocok"); // 115 kasus cocok
```

```typescript
function adaPasangan(harga: number[], target: number): boolean {
  let kiri = 0, kanan = harga.length - 1;
  while (kiri < kanan) {
    const total = harga[kiri] + harga[kanan];
    if (total === target) return true;
    if (total < target) kiri++;
    else kanan--;
  }
  return false;
}

function pembanding(data: number[], target: number): boolean {
  for (let i = 0; i < data.length; i++) {
    for (let j = i + 1; j < data.length; j++) {
      if (data[i] + data[j] === target) return true;
    }
  }
  return false;
}

let jumlah = 0;
for (const data of [[], [5], [5, 5], [-3, 0, 8], [1, 3, 4, 6, 8]]) {
  for (let target = -5; target < 18; target++) {
    if (adaPasangan(data, target) !== pembanding(data, target)) {
      throw new Error(`Data [${data}], target ${target}`);
    }
    jumlah++;
  }
}
console.log(jumlah, "kasus cocok"); // 115 kasus cocok
```

</div>

Lima daftar dikali 23 target (−5 sampai 17) memberi 115 kasus. Jika hasil berbeda, tes berhenti dan menyebutkan masukan yang gagal. Pembanding butuh waktu O(n²) pada kasus terburuk per target dan ruang tambahan O(1), jadi pakailah pada data kecil.

Daftar kosong, satu nilai, nilai kembar, angka negatif, dan target tak ditemukan menguji keputusan batas. Baru setelah hasil cocok, ukur waktunya seperti di [bab 01](01-dasar.md). Sertakan biaya sorting bila memang perlu dilakukan di setiap permintaan.

### 17.8 Buat tes yang bisa gagal

Coba sengaja rusak satu syarat, jalankan tes dan lihat masukan pertama yang gagal. Kembalikan syarat yang benar lalu jalankan lagi. Dengan begitu kamu tahu tes memang melindungi perilaku penting. Lolos 115 contoh menambah keyakinan, tetapi bukan bukti untuk semua kemungkinan input.

Apa yang rusak jika kondisi `kiri < kanan` diganti menjadi `kiri <= kanan`?

<details>
<summary>Lihat pembahasan</summary>

Masukan `[5]` dengan target 10 akan dianggap berhasil. Kedua telunjuk menunjuk barang yang sama. Sementara `[5, 5]` memang sah karena ada dua posisi berbeda.

</details>
