# Struktur data lanjutan

## Sesi 1: Trie

Ketik **ko** di kolom pencarian. Muncul “kopi”, “kota”, dan “kotak”. Kalau katalog punya jutaan kata, bisakah kita langsung menuju rak yang berawalan sama?

### 16.1 Satu jalur untuk satu awalan

Bayangkan lemari berisi laci huruf. Dari laci k, masuk ke laci o. Semua kata di bawah titik itu berawalan ko. Sebuah tanda khusus menunjukkan bahwa suatu jalur sudah menjadi kata lengkap.

```text
akar
 └─ k ─ o ┬─ p ─ i *
          └─ t ─ a * ─ k *
```

“ko” punya jalur tetapi bukan kata lengkap. “kota” adalah kata lengkap sekaligus awalan “kotak”. Tanpa tanda akhir, kita tidak bisa membedakan keduanya. Di sini tanda akhir menyimpan kata aslinya, jadi saat membaca saran kita tidak perlu merangkai huruf lagi.

<div data-code-group>

```python
class Simpul:
    def __init__(self):
        self.anak = {}
        self.kata = None

akar = Simpul()
for kata in ["kopi", "kota", "kotak"]:
    simpul = akar
    for huruf in kata:
        if huruf not in simpul.anak:
            simpul.anak[huruf] = Simpul()
        simpul = simpul.anak[huruf]
    simpul.kata = kata

def saran(awalan):
    simpul = akar
    for huruf in awalan:
        if huruf not in simpul.anak:
            return []
        simpul = simpul.anak[huruf]

    hasil = []
    def baca(cabang):
        if cabang.kata is not None:
            hasil.append(cabang.kata)
        for anak in cabang.anak.values():
            baca(anak)

    baca(simpul)
    return hasil

print(saran("kot"))  # ['kota', 'kotak']
print(saran("teh"))  # []
```

```javascript
class Simpul {
  anak = new Map();
  kata = null;
}

const akar = new Simpul();
for (const kata of ["kopi", "kota", "kotak"]) {
  let simpul = akar;
  for (const huruf of kata) {
    let anak = simpul.anak.get(huruf);
    if (anak === undefined) {
      anak = new Simpul();
      simpul.anak.set(huruf, anak);
    }
    simpul = anak;
  }
  simpul.kata = kata;
}

function saran(awalan) {
  let simpul = akar;
  for (const huruf of awalan) {
    const anak = simpul.anak.get(huruf);
    if (anak === undefined) return [];
    simpul = anak;
  }

  const hasil = [];
  function baca(cabang) {
    if (cabang.kata !== null) hasil.push(cabang.kata);
    for (const anak of cabang.anak.values()) baca(anak);
  }
  baca(simpul);
  return hasil;
}

console.log(saran("kot")); // ['kota', 'kotak']
console.log(saran("teh")); // []
```

```typescript
class Simpul {
  anak = new Map<string, Simpul>();
  kata: string | null = null;
}

const akar = new Simpul();
for (const kata of ["kopi", "kota", "kotak"]) {
  let simpul = akar;
  for (const huruf of kata) {
    let anak = simpul.anak.get(huruf);
    if (anak === undefined) {
      anak = new Simpul();
      simpul.anak.set(huruf, anak);
    }
    simpul = anak;
  }
  simpul.kata = kata;
}

function saran(awalan: string): string[] {
  let simpul = akar;
  for (const huruf of awalan) {
    const anak = simpul.anak.get(huruf);
    if (anak === undefined) return [];
    simpul = anak;
  }

  const hasil: string[] = [];
  function baca(cabang: Simpul): void {
    if (cabang.kata !== null) hasil.push(cabang.kata);
    for (const anak of cabang.anak.values()) baca(anak);
  }
  baca(simpul);
  return hasil;
}

console.log(saran("kot")); // ['kota', 'kotak']
console.log(saran("teh")); // []
```

</div>

`dict` dan `Map` menyimpan anak menurut urutan penyisipan, bukan otomatis menurut abjad. Awalan kosong mulai dari akar dan mengembalikan semua kata. Kata yang sama dimasukkan dua kali tetap muncul sekali. Untuk teks yang bisa ditulis dengan beberapa susunan karakter, [normalisasikan](03-string.md) kata dan kueri dengan aturan yang sama.

Dengan akses anak rata-rata O(1), membangun trie dari total L karakter butuh waktu rata-rata O(L) dan ruang hingga O(L). **Mengambil semua saran tidak gratis**: untuk awalan sepanjang m dan v simpul di cabang yang dibaca, waktunya rata-rata O(m + v) sebelum mencetak. Hasil menyimpan satu referensi per kata, dan rekursi memakai stack setinggi cabang. Untuk kata sangat panjang, pertimbangkan [stack eksplisit](05-stack.md).

Trie bisa boros memori karena banyak kamus kecil. Untuk katalog relatif tetap, coba dulu array kata terurut dan [binary search](09-binary-search.md) untuk posisi pertama yang tidak lebih kecil dari awalan (`bisect_left` di Python), lalu baca sampai awalan berubah.

### 16.2 Menentukan tiga saran terbaik

Menemukan cabang `ko` belum memberi tahu produk mana yang paling populer. Jika ada 50 ribu kata di bawahnya, membaca semua kata setiap kali pengguna mengetik bisa mahal. Salah satu pilihan adalah menyimpan tiga ID paling populer di setiap simpul yang sering dibuka. Baca lebih murah, tetapi pembaruan popularitas kini perlu memeriksa beberapa simpul.

<details>
<summary>Jika pengguna mengetik “susu”, apakah trie biasa menemukan “kopi susu”?</summary>

Tidak jika yang dimasukkan hanya judul lengkap. Trie ini mencari awalan, bukan kata di tengah. Untuk pencarian per kata gunakan [indeks kata](18-aplikasi.md); untuk awalan setiap kata, masukkan juga token dan simpan ID produknya.

</details>

## Sesi 2: Koreksi data

Laporan kemarin sudah terbit, tetapi kasir baru mengoreksi transaksi hari kedua. Apa yang bisa diperbarui tanpa menghitung ulang seluruh bulan?

### 16.3 Saat angka lama sering dikoreksi

Di [bab 02](02-array.md), prefix sum memudahkan laporan rentang. Jika transaksi hari pertama sering dikoreksi, kita memperbarui terlalu banyak angka. Dua struktur ini menyimpan ringkasan per blok.

### 16.4 Fenwick tree atau Binary Indexed Tree

Untuk penjualan `[4, 2, 7, 1]`, gunakan indeks mulai 1. Setiap posisi menyimpan jumlah blok yang **berakhir** di posisi itu. Panjang blok `i & -i` mengambil bit 1 paling kanan.

```text
Posisi     Blok yang disimpan    Jumlah
1          [1]                      4
2          [1,2]                    6
3          [3]                      7
4          [1,2,3,4]               14
```

Total tiga hari: ambil blok 3, mundur `3 - 1 = 2`, ambil blok 2. Hasil `7 + 6 = 13`. Untuk menambah 5 di hari kedua, perbarui blok 2 lalu `2 + 2 = 4`. Blok 1 dan 3 tidak berubah. Bergerak turun untuk membaca dan naik untuk memperbarui memerlukan O(log n) langkah. Jumlah rentang tetap selisih dua prefix.

<div data-code-group>

```python
penjualan = [4, 2, 7, 1]
bit = [0] * (len(penjualan) + 1)

def tambah(i, delta):
    if type(i) is not int or not 1 <= i < len(bit):
        raise ValueError("Hari di luar rentang")
    while i < len(bit):
        bit[i] += delta
        i += i & -i

def jumlah(i):
    if type(i) is not int or not 0 <= i < len(bit):
        raise ValueError("Batas di luar rentang")
    total = 0
    while i:
        total += bit[i]
        i -= i & -i
    return total

for i, nilai in enumerate(penjualan, 1):
    tambah(i, nilai)
print(jumlah(3))  # 13
tambah(2, 5)
print(jumlah(3) - jumlah(1))  # 14 untuk hari 2 dan 3
```

```javascript
const penjualan = [4, 2, 7, 1];
const bit = Array(penjualan.length + 1).fill(0);

function tambah(i, delta) {
  if (!Number.isInteger(i) || i < 1 || i >= bit.length) {
    throw new RangeError("Hari di luar rentang");
  }
  while (i < bit.length) {
    bit[i] += delta;
    i += i & -i;
  }
}

function jumlah(i) {
  if (!Number.isInteger(i) || i < 0 || i >= bit.length) {
    throw new RangeError("Batas di luar rentang");
  }
  let total = 0;
  while (i > 0) {
    total += bit[i];
    i -= i & -i;
  }
  return total;
}

penjualan.forEach((nilai, posisi) => tambah(posisi + 1, nilai));
console.log(jumlah(3)); // 13
tambah(2, 5);
console.log(jumlah(3) - jumlah(1)); // 14 untuk hari 2 dan 3
```

```typescript
const penjualan = [4, 2, 7, 1];
const bit = new Array<number>(penjualan.length + 1).fill(0);

function tambah(i: number, delta: number): void {
  if (!Number.isInteger(i) || i < 1 || i >= bit.length) {
    throw new RangeError("Hari di luar rentang");
  }
  while (i < bit.length) {
    bit[i] += delta;
    i += i & -i;
  }
}

function jumlah(i: number): number {
  if (!Number.isInteger(i) || i < 0 || i >= bit.length) {
    throw new RangeError("Batas di luar rentang");
  }
  let total = 0;
  while (i > 0) {
    total += bit[i];
    i -= i & -i;
  }
  return total;
}

penjualan.forEach((nilai, posisi) => tambah(posisi + 1, nilai));
console.log(jumlah(3)); // 13
tambah(2, 5);
console.log(jumlah(3) - jumlah(1)); // 14 untuk hari 2 dan 3
```

</div>

Pembaruan menerima **selisih**, bukan nilai pengganti. Mengubah 2 menjadi 7 berarti menambah 5. Di simulasi, isi blok berubah menjadi `[4, 11, 7, 19]`. `jumlah(0)` sah untuk prefix kosong, tetapi jangan memperbarui indeks 0 karena langkah `0 & -0` selalu nol. Membuat struktur dengan serangkaian `tambah` seperti ini memerlukan waktu O(n log n) dan ruang O(n).

Di JavaScript dan TypeScript, batasi jumlah hari di bawah `2 ** 31` agar [operasi bit](15-bit.md) pada indeks positif tidak menghasilkan langkah negatif. Isi blok dijumlahkan biasa, bukan dengan operator bit. Pastikan semua nilai dan total tetap dalam rentang bilangan bulat aman `number` (dari `−(2⁵³ − 1)` sampai `2⁵³ − 1`).

### 16.5 Segment tree

Pecah rentang menjadi dua terus-menerus. Setiap induk meringkas anaknya. Untuk **maksimum**, gambar yang sama menjadi:

```text
             [1..4] max 7
          /              \
     [1..2] 4          [3..4] 7
      /    \            /    \
     4      2          7      1
```

Cari maksimum hari 2–4 pada data awal dengan menggabungkan daun 2 dan seluruh blok 3–4: `max(2, 7) = 7`. Saat hari ketiga berubah, hitung ulang hanya jalur dari daun itu ke akar. Membangun dari daun ke akar butuh waktu dan ruang O(n). Pembaruan satu titik dan pertanyaan rentang masing-masing O(log n). Cocok untuk minimum atau maksimum karena dua maksimum prefix tidak bisa dikurangkan seperti jumlah.

<details>
<summary>Coba: maksimum prefix hari pertama 9, maksimum enam hari 9. Berapa maksimum hari 2–6?</summary>

Tidak cukup informasi. Lima hari berikutnya bisa saja semua 1 atau semua 8. Inilah alasan mengapa trik pengurangan untuk jumlah tidak bekerja pada maksimum.

</details>

## Sesi 3: Union-Find

Setiap kali teknisi memasang kabel, sistem perlu menjawab apakah dua lokasi kini bisa saling terhubung. Kita hanya membutuhkan jawaban ya atau tidak, bukan daftar kabel yang dilalui.

### 16.6 Sudah satu kelompok?

Bayangkan kabel A–B dan C–D. Kita punya dua kelompok. Tambah kabel B–C dan semuanya terhubung. **Disjoint Set Union** menyimpan wakil tiap komponen. `find` mengikuti induk hingga wakil. `union` menghubungkan dua wakil jika berbeda.

<div data-code-group>

```python
induk = {x: x for x in "ABCD"}
ukuran = {x: 1 for x in induk}

def find(x):
    if induk[x] != x:
        induk[x] = find(induk[x])
    return induk[x]

def union(a, b):
    a, b = find(a), find(b)
    if a == b:
        return
    if ukuran[a] < ukuran[b]:
        a, b = b, a
    induk[b] = a
    ukuran[a] += ukuran[b]

union("A", "B")
union("C", "D")
print(find("A") == find("D"))  # False
union("B", "C")
print(find("A") == find("D"))  # True
```

```javascript
const induk = { A: "A", B: "B", C: "C", D: "D" };
const ukuran = { A: 1, B: 1, C: 1, D: 1 };

function find(x) {
  if (induk[x] !== x) induk[x] = find(induk[x]);
  return induk[x];
}

function union(a, b) {
  a = find(a);
  b = find(b);
  if (a === b) return;
  if (ukuran[a] < ukuran[b]) [a, b] = [b, a];
  induk[b] = a;
  ukuran[a] += ukuran[b];
}

union("A", "B");
union("C", "D");
console.log(find("A") === find("D")); // false
union("B", "C");
console.log(find("A") === find("D")); // true
```

```typescript
type Lokasi = "A" | "B" | "C" | "D";
const induk: Record<Lokasi, Lokasi> = { A: "A", B: "B", C: "C", D: "D" };
const ukuran: Record<Lokasi, number> = { A: 1, B: 1, C: 1, D: 1 };

function find(x: Lokasi): Lokasi {
  if (induk[x] !== x) induk[x] = find(induk[x]);
  return induk[x];
}

function union(a: Lokasi, b: Lokasi): void {
  a = find(a);
  b = find(b);
  if (a === b) return;
  if (ukuran[a] < ukuran[b]) [a, b] = [b, a];
  induk[b] = a;
  ukuran[a] += ukuran[b];
}

union("A", "B");
union("C", "D");
console.log(find("A") === find("D")); // false
union("B", "C");
console.log(find("A") === find("D")); // true
```

</div>

Gunakan hanya lokasi yang sudah terdaftar. `Record<Lokasi, Lokasi>` berarti setiap lokasi punya satu induk. Menempelkan kelompok kecil ke besar membatasi tinggi. `find` memendekkan jalur yang sudah dilewati (*path compression*). Ukuran hanya dibaca pada wakil, sehingga menyambung dua lokasi dalam kelompok yang sama tidak menggandakan ukurannya.

Untuk n lokasi, inisialisasi butuh waktu dan ruang O(n). Dengan kedua optimasi dan akses tabel konstan, biaya per operasi **diamortisasi** O(α(n)), dengan α fungsi invers Ackermann yang tumbuh sangat lambat. Artinya nyaris konstan sepanjang banyak operasi, bukan jaminan satu langkah setiap kali. Struktur ini tidak memberi [jalur terpendek](11-graph.md) dan tidak langsung menangani kabel yang dicabut.

### 16.7 Kelompok bukan jalur

```text
Sebelum B–C   {A, B}    {C, D}
Sesudah B–C   {A, B, C, D}
```

Wakil kelompok bukan lokasi paling penting dan bukan alamat kabel sebenarnya. `find` boleh memindahkan penunjuk induk untuk mempercepat akses. Karena itu jangan gunakan rantai induk untuk menggambar rute fisik.

<details>
<summary>Jika sekarang kabel A–D ditambahkan, apakah jumlah kelompok berubah?</summary>

Tidak. Keduanya sudah punya wakil yang sama. Untuk graph sederhana tak berarah, menambah sisi baru di antara dua simpul yang sudah terhubung membentuk siklus.

</details>

## Sesi 4: KMP & Z

Temukan semua kemunculan `aba` di `ababa`. Jika setelah menemukan satu kata kamu selalu melompat tiga huruf, kemunculan kedua terlewat karena keduanya berbagi huruf a.

### 16.8 Dua cara mengingat kecocokan

[KMP](03-string.md) mengingat panjang awalan pola yang masih cocok **setelah** membaca sebuah karakter. Algoritma **Z** menghitung panjang kecocokan dengan awalan **mulai** dari setiap posisi. Untuk `aba#ababa`, di posisi 4 dan 6 terdapat kecocokan panjang 3, jadi `aba` muncul di indeks 0 dan 2 pada teks setelah `#`.

Pilih pemisah yang tidak ada pada pola maupun teks. Z menyimpan rentang cocok terjauh agar bagian yang sudah diketahui bisa dipakai ulang. Untuk pola tak kosong sepanjang m dan teks sepanjang n, KMP maupun Z bisa bekerja dalam waktu O(n + m). Untuk pencarian substring sehari-hari, gunakan pustaka dulu.

### 16.9 Baca tabel Z

```text
Indeks    0 1 2 3 4 5 6 7 8
Gabungan  a b a # a b a b a
Z         0 0 1 0 3 0 3 0 1
```

Untuk contoh ini `Z[0]` disepakati nol. Mulai posisi 4, tiga huruf sama dengan awalan gabungan. Huruf berikutnya b berbeda dari pemisah. Kecocokan kedua mulai posisi 6. Kurangi keduanya dengan panjang `aba#`, yaitu 4, agar kembali ke indeks teks.

<div data-code-group>

```python
def z_teks(teks):
    z = [0] * len(teks)
    kiri = kanan = 0
    for i in range(1, len(teks)):
        if i < kanan:
            z[i] = min(kanan - i, z[i - kiri])
        while i + z[i] < len(teks) and teks[z[i]] == teks[i + z[i]]:
            z[i] += 1
        if i + z[i] > kanan:
            kiri, kanan = i, i + z[i]
    return z

print(z_teks("aba#ababa"))  # [0, 0, 1, 0, 3, 0, 3, 0, 1]
```

```javascript
function zTeks(teks) {
  const huruf = Array.from(teks);
  const z = Array(huruf.length).fill(0);
  let kiri = 0, kanan = 0;
  for (let i = 1; i < huruf.length; i++) {
    if (i < kanan) z[i] = Math.min(kanan - i, z[i - kiri]);
    while (i + z[i] < huruf.length && huruf[z[i]] === huruf[i + z[i]]) {
      z[i]++;
    }
    if (i + z[i] > kanan) {
      kiri = i;
      kanan = i + z[i];
    }
  }
  return z;
}

console.log(zTeks("aba#ababa")); // [0, 0, 1, 0, 3, 0, 3, 0, 1]
```

```typescript
function zTeks(teks: string): number[] {
  const huruf = Array.from(teks);
  const z = new Array<number>(huruf.length).fill(0);
  let kiri = 0, kanan = 0;
  for (let i = 1; i < huruf.length; i++) {
    if (i < kanan) z[i] = Math.min(kanan - i, z[i - kiri]);
    while (i + z[i] < huruf.length && huruf[z[i]] === huruf[i + z[i]]) {
      z[i]++;
    }
    if (i + z[i] > kanan) {
      kiri = i;
      kanan = i + z[i];
    }
  }
  return z;
}

console.log(zTeks("aba#ababa")); // [0, 0, 1, 0, 3, 0, 3, 0, 1]
```

</div>

`[kiri, kanan)` adalah rentang yang sudah diketahui sama dengan awalan. Di dalamnya kita boleh menyalin hasil lama sampai batas kanan. Setelah itu harus mencocokkan huruf baru. Batas kanan hanya bergerak maju. Simulasi memeriksa tiap posisi untuk menunjukkan **hasil** yang dicari, bukan langkah penyalinan Z.

Tabel Z memakai ruang O(n + m) untuk gabungan tadi. `Array.from(teks)` juga memakai ruang linear agar indeks menghitung titik kode Unicode seperti Python, bukan unit UTF-16. Satu karakter yang terlihat bisa terdiri dari beberapa titik kode. Untuk string kosong, fungsi menghasilkan `[]`.

<details>
<summary>Berapa kali “aa” muncul di “aaaa” jika tumpang tindih diperbolehkan?</summary>

Tiga kali: indeks 0, 1, dan 2. Jika hanya menghitung potongan yang tidak bertumpuk, hasilnya dua. Pastikan kebutuhan produk jelas sebelum memilih fungsi pencarian.

</details>
