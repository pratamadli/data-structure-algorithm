# Tree & hierarki

## Sesi 1: Traversal

Saat menggambar menu, tampilkan nama folder sebelum isinya. Saat menghitung ukuran folder, hitung isi dahulu. Pohonnya sama, tetapi urutan kunjungannya berbeda.

### 8.1 Silsilah untuk antarmuka

Pohon berakar memiliki satu titik awal (**root**). Setiap simpul lain punya tepat satu induk (**parent**). Anak disebut *child*, dan simpul tanpa anak disebut *leaf*. Garis penghubung disebut sisi.

```text
                 Toko
              /        \
        Pesanan        Produk
        /     \            \
     Baru    Retur         Stok
```

**Depth** menghitung banyak sisi dari akar ke simpul. Retur punya kedalaman 2. **Height** menghitung jalur terpanjang dari simpul ke daun di bawahnya. Pesanan punya tinggi 1, daun 0, Toko 2. Beberapa buku menghitung simpul, bukan sisi; sepakati dulu konvensinya.

Menu bebas punya banyak anak. **Binary tree** membatasi tiap simpul menjadi paling banyak dua anak, kiri dan kanan. Tidak semua binary tree mengurutkan isinya.

### 8.2 Urutan berkunjung mengubah hasil

Bayangkan petugas mendata folder. Saat menyebut nama folder dulu, kamu mendapat daftar isi. Saat menjumlah ukuran file dulu, kamu baru bisa menghitung ukuran folder induknya.

| Cara | Kapan memproses induk? | Hasil pada gambar |
| --- | --- | --- |
| Preorder | Sebelum anak | Toko, Pesanan, Baru, Retur, Produk, Stok |
| Inorder | Di antara kiri dan kanan | Baru, Pesanan, Retur, Toko, Produk, Stok |
| Postorder | Setelah anak | Baru, Retur, Pesanan, Stok, Produk, Toko |

Inorder di sini menganggap Stok anak **kanan** Produk. Untuk pohon dengan jumlah anak bebas, preorder dan postorder tetap jelas; inorder perlu aturan tambahan.

<div data-code-group>

```python
anak = {"Toko": ["Pesanan", "Produk"],
        "Pesanan": ["Baru", "Retur"], "Produk": ["Stok"]}

def tampil(item, dalam=0):
    print("  " * dalam + item)
    for nama in anak.get(item, []):
        tampil(nama, dalam + 1)

tampil("Toko")
```

```javascript
const anak = new Map([
  ["Toko", ["Pesanan", "Produk"]],
  ["Pesanan", ["Baru", "Retur"]],
  ["Produk", ["Stok"]],
]);

function tampil(item, dalam = 0) {
  console.log("  ".repeat(dalam) + item);
  for (const nama of anak.get(item) ?? []) {
    tampil(nama, dalam + 1);
  }
}

tampil("Toko");
```

```typescript
const anak = new Map<string, string[]>([
  ["Toko", ["Pesanan", "Produk"]],
  ["Pesanan", ["Baru", "Retur"]],
  ["Produk", ["Stok"]],
]);

function tampil(item: string, dalam = 0): void {
  console.log("  ".repeat(dalam) + item);
  for (const nama of anak.get(item) ?? []) {
    tampil(nama, dalam + 1);
  }
}

tampil("Toko");
```

</div>

Cetak terjadi sebelum pemanggilan anak sehingga ini preorder. Nama daun tidak ada di tabel `anak`. `get(item, [])` di Python dan `get(item) ?? []` di JS/TS membuat loop berhenti di daun. Daftar anak menyimpan urutan, bukan penanda kiri dan kanan, jadi kode ini tidak membedakan apakah Stok anak kiri atau kanan.

Fungsi dipanggil sekali per simpul. Di luar biaya membentuk teks dan indentasi, waktunya O(n) dengan pencarian rata-rata konstan, ruang panggilan O(h + 1) untuk tinggi h. Pada pohon yang sangat dalam, gunakan [stack](05-stack.md) sendiri bila melewati batas rekursi.

<details>
<summary>Jika baris pencetakan dipindah ke bawah loop, siapa yang tercetak pertama dan terakhir?</summary>

Baru tercetak pertama, Toko terakhir. Ini postorder. Urutan seperti ini cocok untuk menghitung total ukuran folder setelah nilai semua anaknya tersedia.

</details>

## Sesi 2: Menu & LCA

Kamu membuka menu **Toko → Pesanan → Retur**. Saat memilih Retur, bagaimana aplikasi tahu bagian menu mana yang harus ikut terbuka?

### 8.3 Menyalakan menu yang benar

Jika tahu induk setiap halaman, tidak perlu menjelajahi seluruh pohon. Ikuti induk dari halaman aktif hingga akar, lalu balik hasilnya. Gunakan ID unik untuk aplikasi yang nama menunya bisa sama.

<div data-code-group>

```python
induk = {"Toko": None, "Pesanan": "Toko", "Produk": "Toko",
         "Baru": "Pesanan", "Retur": "Pesanan", "Stok": "Produk"}

def jalur(item):
    hasil = []
    while item is not None:
        hasil.append(item)
        item = induk[item]
    return hasil[::-1]

print(jalur("Retur"))  # ['Toko', 'Pesanan', 'Retur']
```

```javascript
const induk = new Map([
  ["Toko", null], ["Pesanan", "Toko"], ["Produk", "Toko"],
  ["Baru", "Pesanan"], ["Retur", "Pesanan"], ["Stok", "Produk"],
]);

function jalur(item) {
  const hasil = [];
  while (item !== null) {
    hasil.push(item);
    const atas = induk.get(item);
    if (atas === undefined) throw new Error("Menu tidak dikenal");
    item = atas;
  }
  return hasil.reverse();
}

console.log(jalur("Retur")); // ["Toko", "Pesanan", "Retur"]
```

```typescript
const induk = new Map<string, string | null>([
  ["Toko", null], ["Pesanan", "Toko"], ["Produk", "Toko"],
  ["Baru", "Pesanan"], ["Retur", "Pesanan"], ["Stok", "Produk"],
]);

function jalur(item: string | null): string[] {
  const hasil: string[] = [];
  while (item !== null) {
    hasil.push(item);
    const atas: string | null | undefined = induk.get(item);
    if (atas === undefined) throw new Error("Menu tidak dikenal");
    item = atas;
  }
  return hasil.reverse();
}

console.log(jalur("Retur")); // ["Toko", "Pesanan", "Retur"]
```

</div>

Semua kecuali elemen terakhir perlu dibuka; elemen terakhir diberi tanda aktif. `None` atau `null` menandai induk akar. Kunci yang tidak dikenal berbeda: `induk[item]` memicu `KeyError` di Python, sedangkan `Map.get` memberi `undefined` yang kita periksa sendiri.

Waktu dan ruang O(h + 1) untuk kedalaman h, dengan pencarian induk rata-rata konstan. `[::-1]` membuat salinan, sedangkan `reverse()` membalik array hasil di tempat. Kode mengandalkan data pohon yang valid. Untuk data impor, tolak referensi melingkar supaya perulangan tidak macet.

### 8.4 Lowest Common Ancestor (LCA)

Ini induk bersama yang paling dekat, dengan simpul itu sendiri juga boleh menjadi leluhur. Bandingkan jalur dari akar hingga ada perbedaan. Baru dan Retur sama-sama melewati Toko dan Pesanan. Titik bersama terakhirnya **Pesanan**. Saat pindah tab dari Baru ke Retur, cabang Pesanan bisa tetap terbuka.

```text
Toko → Pesanan → Baru
Toko → Pesanan → Retur
          ↑
   terakhir yang sama
```

Untuk membandingkan dua jalur, pasangkan elemen pada kedalaman yang sama. Begitu berbeda, berhenti. Jangan hanya mencocokkan nama folder: dua cabang bisa punya subfolder bernama “Arsip”. Pakai ID unik.

<details>
<summary>Kalau satu produk muncul di dua kategori, apakah satu nilai induk masih cukup?</summary>

Tidak jika kedua jalur perlu disimpan. Buat entri menu berbeda yang merujuk produk yang sama atau pakai [graph](11-graph.md). Jalur yang ditampilkan bisa mengikuti kategori asal pengguna.

</details>

## Sesi 3: BST

Kamu diminta mencari harga 6 dalam katalog terurut berbentuk pohon. Petunjuk apa yang membolehkanmu mengabaikan satu cabang penuh?

### 8.5 Binary search tree: pohon dengan janji khusus

```text
        8
      /   \
     3    12
      \
       6
```

Dalam BST dengan kunci unik, **semua** nilai di kiri lebih kecil dari induk, semua di kanan lebih besar. Mencari 6: bandingkan dengan 8, ke kiri; bandingkan dengan 3, ke kanan. Membaca secara inorder menghasilkan `3, 6, 8, 12`.

Pencarian mengikuti tinggi pohon. Jika seimbang, O(log n). Jika memasukkan `1, 2, 3, 4` ke BST biasa tanpa penyeimbangan, ia bisa menjadi rantai dan pencarian O(n). Untuk pencarian ID persis, map sering lebih mudah. Pohon terurut menarik ketika perlu urutan atau rentang.

### 8.6 Telusuri tanpa rekursi

<div data-code-group>

```python
# Setiap pasangan menyimpan anak kiri dan kanan.
pohon = {8: (3, 12), 3: (None, 6), 6: (None, None), 12: (None, None)}

def ada(target):
    kini = 8
    while kini is not None:
        if kini == target:
            return True
        kiri, kanan = pohon[kini]
        kini = kiri if target < kini else kanan
    return False

print(ada(6), ada(7))  # True False
```

```javascript
// Setiap pasangan menyimpan anak kiri dan kanan.
const pohon = new Map([
  [8, [3, 12]], [3, [null, 6]],
  [6, [null, null]], [12, [null, null]],
]);

function ada(target) {
  let kini = 8;
  while (kini !== null) {
    if (kini === target) return true;
    const anak = pohon.get(kini);
    if (!anak) throw new Error("Simpul tidak dikenal");
    const [kiri, kanan] = anak;
    kini = target < kini ? kiri : kanan;
  }
  return false;
}

console.log(ada(6), ada(7)); // true false
```

```typescript
type Anak = [number | null, number | null];
const pohon = new Map<number, Anak>([
  [8, [3, 12]], [3, [null, 6]],
  [6, [null, null]], [12, [null, null]],
]);

function ada(target: number): boolean {
  let kini: number | null = 8;
  while (kini !== null) {
    if (kini === target) return true;
    const anak: Anak | undefined = pohon.get(kini);
    if (!anak) throw new Error("Simpul tidak dikenal");
    const [kiri, kanan] = anak;
    kini = target < kini ? kiri : kanan;
  }
  return false;
}

console.log(ada(6), ada(7)); // true false
```

</div>

Untuk 7, kunjungi 8, 3, 6, lalu ke kanan yang kosong. Coba target 12 di simulasi: cabang kiri 8 sama sekali tidak dibaca. Versi ini hanya mengingat posisi sekarang, jadi ruang kerjanya O(1). Tabel dipakai untuk menggambar sambungan; untuk sekadar mencari apakah kunci ada dalam [indeks](07-hashing.md), langsung gunakan `target in pohon` di Python atau `pohon.has(target)` di JS/TS.

<details>
<summary>Bila anak kanan 3 bernilai 10, kenapa pohon itu tidak valid walaupun 10 lebih besar dari 3?</summary>

Seluruh cabang itu ada di kiri 8, jadi harus lebih kecil dari 8 juga. Pemeriksaan induk langsung saja tidak cukup. Setiap simpul mewarisi batas dari leluhurnya.

</details>
