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

**Array** menyimpan elemen berdasarkan posisi. Pada array klasik, slot berukuran sama berjajar di memori. Kalau alamat awalnya 100 dan tiap slot memakan 8 byte, slot 2 mulai di `100 + 2 × 8 = 116`. Kita bisa langsung menuju slot itu tanpa membaca dua isi sebelumnya. Inilah alasan akses indeks bisa O(1).

Di Python kita memakai `list`. Pada CPython, implementasi Python yang umum dipakai, list adalah array dinamis berisi **referensi**. Ibarat loker berisi kartu lokasi barang: kartunya berjajar, tetapi barang aslinya tidak harus bersebelahan. Array dinamis bisa bertambah panjang.

<div data-code-group>

```python
jual = [4, 2, 7, 1, 5]
print(len(jual))   # 5 elemen
print(jual[2])     # 7: Rabu
print(jual[-1])    # 5: elemen terakhir
print(jual[1:4])   # [2, 7, 1]: Selasa sampai Kamis
```

```javascript
const jual = [4, 2, 7, 1, 5];
console.log(jual.length);      // 5
console.log(jual[2]);          // 7
console.log(jual.at(-1));      // 5
console.log(jual.slice(1, 4)); // [2, 7, 1]
```

```typescript
const jual: number[] = [4, 2, 7, 1, 5];
console.log(jual.length);      // 5
console.log(jual[2]);          // 7
console.log(jual.at(-1));      // 5
console.log(jual.slice(1, 4)); // [2, 7, 1]
```

</div>

`[1:4]` dan `.slice(1, 4)` dibaca **mulai di indeks 1, berhenti sebelum 4**. Jadi ada `4 - 1 = 3` elemen. Ini disebut *slice*. Pada daftar padat seperti ini, mengambil potongan sepanjang k membuat daftar baru berisi k elemen: O(k) waktu dan ruang. Kalau elemennya objek, yang disalin cukup referensinya.

**Jebakan saat pindah bahasa:** Python `jual[-1]` mengambil elemen terakhir. Untuk array JavaScript atau TypeScript, gunakan `jual.at(-1)` karena `jual[-1]` mencari properti bernama `"-1"`. Indeks terakhir di sini adalah `5 - 1 = 4`. Membaca `jual[5]` memicu `IndexError` di Python dan menghasilkan `undefined` di JS/TS. Daftar kosong tidak punya elemen terakhir.

### 2.2 Traversal: waktu kita harus membuka loker

Untuk menjawab pertanyaan tentang Rabu, kita tahu posisinya. Untuk mencari hari pertama dengan tujuh penjualan, kita hanya tahu isinya. Pilih **Cari nilai 7** di simulasi. Lalu coba **Cari nilai 9**. Kapan kamu bisa yakin angka 9 tidak ada?

<div data-code-group>

```python
def cari_hari(data, target):
    for i, nilai in enumerate(data):
        if nilai == target:
            return i
    return None

jual = [4, 2, 7, 1, 5]
print(cari_hari(jual, 7))  # 2
print(cari_hari(jual, 9))  # None
print(cari_hari(jual, 4))  # 0
```

```javascript
function cariHari(data, target) {
  for (const [i, nilai] of data.entries()) {
    if (nilai === target) return i;
  }
  return null;
}

const jual = [4, 2, 7, 1, 5];
console.log(cariHari(jual, 7)); // 2
console.log(cariHari(jual, 9)); // null
console.log(cariHari(jual, 4)); // 0
```

```typescript
function cariHari(data: number[], target: number): number | null {
  for (const [i, nilai] of data.entries()) {
    if (nilai === target) return i;
  }
  return null;
}

const jual = [4, 2, 7, 1, 5];
console.log(cariHari(jual, 7)); // 2
console.log(cariHari(jual, 9)); // null
console.log(cariHari(jual, 4)); // 0
```

</div>

**Traversal** berarti menelusuri elemen satu demi satu. `enumerate` di Python dan `.entries()` di JS/TS memberi indeks dan nilai sekaligus. Begitu cocok, `return` menghentikan pencarian. Jika tidak ada, semua elemen terpaksa diperiksa. Ingat [Bab 1](01-dasar.md): terbaik O(1), terburuk O(n), ruang tambahan O(1).

Kalau hasilnya `0`, itu jawaban sah. Jangan menguji keberhasilan hanya dengan `if hasil:` karena nol dianggap salah. Periksa `hasil is not None` di Python atau `hasil !== null` di JS/TS. Keduanya juga cocok untuk daftar kosong: pencarian langsung melaporkan tidak ada hasil.

<details>
<summary>Episode 006: bagaimana menampilkan nama dengan dan tanpa indeks?</summary>

Lengkapi empat loker dari kiri. Coba baca tiga posisi tertentu. Nama siapa yang terlewat?

<div data-code-group>

```python
users = ["Adli", "Farah", "Budi", "Siti"]
print(users[0], users[1], users[3])  # Adli Farah Siti
```

```javascript
const users = ["Adli", "Farah", "Budi", "Siti"];
console.log(users[0], users[1], users[3]); // Adli Farah Siti
```

```typescript
const users: string[] = ["Adli", "Farah", "Budi", "Siti"];
console.log(users[0], users[1], users[3]); // Adli Farah Siti
```

</div>

Kita melewatkan Budi di indeks 2. Untuk menampilkan **semua** nama, pilih salah satu loop berikut. Kalau keduanya dijalankan, setiap nama muncul dua kali.

<div data-code-group>

```python
users = ["Adli", "Farah", "Budi", "Siti"]
for i in range(len(users)):
    print(i, users[i])  # 0 Adli sampai 3 Siti
for user in users:
    print(user)  # Adli, Farah, Budi, Siti (satu per baris)
```

```javascript
const users = ["Adli", "Farah", "Budi", "Siti"];
for (let i = 0; i < users.length; i++) {
  console.log(i, users[i]); // 0 Adli sampai 3 Siti
}
for (const user of users) console.log(user); // Adli, Farah, Budi, Siti
```

```typescript
const users: string[] = ["Adli", "Farah", "Budi", "Siti"];
for (let i = 0; i < users.length; i++) {
  console.log(i, users[i]); // 0 Adli sampai 3 Siti
}
for (const user of users) console.log(user); // Adli, Farah, Budi, Siti
```

</div>

`range(4)` menghasilkan 0, 1, 2, 3. Pasangannya di JS/TS adalah kondisi `i < users.length`, bukan `<=`. Jika hanya perlu nama, langsung baca nilainya dengan `for ... in` di Python atau `for...of` di JS/TS.

</details>

### 2.3 Satu kali lewat, satu laporan

Untuk menghitung total mingguan, tidak boleh berhenti ketika menemukan angka besar. Kita perlu semua hari. Coba mode **Jumlahkan semua** dan tebak nilai total sebelum setiap langkah.

<div data-code-group>

```python
jual = [4, 2, 7, 1, 5]
total = 0
for gelas in jual:
    total += gelas
    print(total)  # berturut-turut: 4, 6, 13, 14, 19
```

```javascript
const jual = [4, 2, 7, 1, 5];
let total = 0;
for (const gelas of jual) {
  total += gelas;
  console.log(total); // 4, 6, 13, 14, 19
}
```

```typescript
const jual: number[] = [4, 2, 7, 1, 5];
let total = 0;
for (const gelas of jual) {
  total += gelas;
  console.log(total); // 4, 6, 13, 14, 19
}
```

</div>

Sesudah setiap langkah, `total` selalu sama dengan jumlah semua hari yang sudah dilalui. Kalimat sederhana yang tetap benar selama perulangan seperti ini disebut **invariant**. Saat hasil program aneh, periksa langkah pertama ketika kalimat itu tidak lagi benar. Untuk kode produksi yang hanya perlu total akhir, `sum(jual)` lebih ringkas dan tetap O(n).

<details>
<summary>Episode 006: dari daftar produk menjadi baris katalog</summary>

Satu elemen juga bisa berisi beberapa informasi. Di sini satu produk berupa `dict` di Python atau objek di JS/TS. Baca nama dan harga untuk setiap baris. Simpan ID untuk mengenali produk yang sama saat urutan berubah.

<div data-code-group>

```python
products = [
    {"id": 1, "name": "Keyboard", "price": 300000},
    {"id": 2, "name": "Mouse", "price": 150000},
    {"id": 3, "name": "Monitor", "price": 2500000},
]
for product in products:
    print(product["name"], product["price"])
# Keyboard 300000
# Mouse 150000
# Monitor 2500000
```

```javascript
const products = [
  { id: 1, name: "Keyboard", price: 300000 },
  { id: 2, name: "Mouse", price: 150000 },
  { id: 3, name: "Monitor", price: 2500000 },
];
for (const product of products) console.log(product.name, product.price);
// Keyboard 300000
// Mouse 150000
// Monitor 2500000
```

```typescript
type Product = { id: number; name: string; price: number };
const products: Product[] = [
  { id: 1, name: "Keyboard", price: 300000 },
  { id: 2, name: "Mouse", price: 150000 },
  { id: 3, name: "Monitor", price: 2500000 },
];
for (const product of products) console.log(product.name, product.price);
// Keyboard 300000
// Mouse 150000
// Monitor 2500000
```

</div>

Dengan biaya tetap per baris, traversal penuh memerlukan O(n) waktu dan O(1) ruang kerja di luar keluaran. Mengumpulkan semua kartu untuk ditampilkan membutuhkan tempat bagi n kartu.

</details>

<details>
<summary>Uji diri: berapa isi indeks 2 pada [10, 20, 30, 40]? Bagaimana jika ada lima angka?</summary>

Indeks 2 menunjuk angka ketiga, yaitu 30. Jika kita menambah angka kelima di ujung, indeks terakhir menjadi 4 dan indeks 2 tetap berisi 30. Membaca satu indeks yang sudah diketahui O(1), menelusuri semua angka O(n).

</details>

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

<div data-code-group>

```python
tiket = ["A", "B", "C", "D"]
tiket[1] = "B2"         # ganti satu nilai
tiket.insert(1, "X")    # ['A', 'X', 'B2', 'C', 'D']
keluar = tiket.pop(1)   # hapus berdasarkan indeks dan ambil nilainya
tiket.append("E")       # tambahkan di akhir
print(keluar, tiket)    # X ['A', 'B2', 'C', 'D', 'E']
```

```javascript
const tiket = ["A", "B", "C", "D"];
tiket[1] = "B2";
tiket.splice(1, 0, "X");
const [keluar] = tiket.splice(1, 1);
tiket.push("E");
console.log(keluar, tiket); // X ['A', 'B2', 'C', 'D', 'E']
```

```typescript
const tiket: string[] = ["A", "B", "C", "D"];
tiket[1] = "B2";
tiket.splice(1, 0, "X");
const [keluar] = tiket.splice(1, 1);
tiket.push("E");
console.log(keluar, tiket); // X ['A', 'B2', 'C', 'D', 'E']
```

</div>

Python `insert(i, nilai)` menyisipkan sebelum indeks i. Di JS/TS, baca `splice(i, 0, nilai)` sebagai “mulai di i, hapus nol elemen, lalu sisipkan nilai”. `splice(i, 1)` mengembalikan **array** berisi satu elemen yang dihapus; `[keluar]` mengambil elemen itu. Python `pop(i)` langsung mengembalikan elemennya. `pop()` di JS/TS hanya untuk ujung. Jangan memakai `delete tiket[i]` untuk merapatkan barisan: panjangnya tetap dan muncul lubang.

Untuk array dinamis padat dengan `n` elemen sebelum operasi, dengan asumsi biaya tetap per elemen:

| Operasi | Elemen lama yang bergeser | Biaya waktu umum |
| --- | ---: | --- |
| Baca atau ganti indeks i yang valid | 0 | O(1) |
| Tambah di akhir dengan `append` atau `push` | 0 | O(1) secara amortisasi |
| Sisip sebelum indeks i, dari 0 sampai n | n − i | O(n) terburuk |
| Hapus indeks i, dari 0 sampai n − 1 | n − i − 1 | O(n) terburuk |
| Ambil terakhir dengan `pop()` | 0 | O(1) secara amortisasi |
| Cari nilai tanpa indeks tambahan | 0 | O(n) terburuk |
| Hapus berdasarkan nilai dengan `remove` di Python | Bergantung letaknya | O(n), termasuk pencarian |

<details>
<summary>Episode 007: sisipkan 25, lalu uji hapus dan cari pada data awal</summary>

Mulai **setiap percobaan** dari empat angka yang sama. Saat menyisipkan 25 di indeks 2, geser 40 lalu 30 ke kanan. Saat menghapus 20 dari daftar awal, geser 30 lalu 40 ke kiri.

<div data-code-group>

```python
numbers = [10, 20, 30, 40]
numbers.insert(2, 25)
print(numbers)  # [10, 20, 25, 30, 40]
```

```javascript
const numbers = [10, 20, 30, 40];
numbers.splice(2, 0, 25);
console.log(numbers); // [10, 20, 25, 30, 40]
```

```typescript
const numbers: number[] = [10, 20, 30, 40];
numbers.splice(2, 0, 25);
console.log(numbers); // [10, 20, 25, 30, 40]
```

</div>

<div data-code-group>

```python
numbers = [10, 20, 30, 40]
keluar = numbers.pop(1)
print(keluar, numbers)  # 20 [10, 30, 40]
```

```javascript
const numbers = [10, 20, 30, 40];
const [keluar] = numbers.splice(1, 1);
console.log(keluar, numbers); // 20 [10, 30, 40]
```

```typescript
const numbers: number[] = [10, 20, 30, 40];
const [keluar] = numbers.splice(1, 1);
console.log(keluar, numbers); // 20 [10, 30, 40]
```

</div>

Bandingkan dengan menambah dan mengambil **di ujung**. Tidak satu pun angka lama berganti indeks. `append` mengembalikan `None`, sedangkan `push` mengembalikan panjang baru. Keduanya mengubah daftar di tempat.

<div data-code-group>

```python
numbers = [10, 20, 30, 40]
numbers.append(50)
print(numbers)  # [10, 20, 30, 40, 50]
keluar = numbers.pop()
print(keluar, numbers)  # 50 [10, 20, 30, 40]
```

```javascript
const numbers = [10, 20, 30, 40];
numbers.push(50);
console.log([...numbers]); // [10, 20, 30, 40, 50]
const keluar = numbers.pop();
console.log(keluar, numbers); // 50 [10, 20, 30, 40]
```

```typescript
const numbers: number[] = [10, 20, 30, 40];
numbers.push(50);
console.log([...numbers]); // [10, 20, 30, 40, 50]
const keluar = numbers.pop();
console.log(keluar, numbers); // 50 [10, 20, 30, 40]
```

</div>

Salinan `[...]` saat mencetak hanya untuk membekukan tampilan sebelum `pop`, bukan bagian dari biaya `push`. Pada daftar kosong, `pop()` memicu `IndexError` di Python dan menghasilkan `undefined` di JS/TS.

Terakhir, cari posisi pertama tanpa mengandalkan urutan. Berapa kali kita membandingkan nilai untuk target 30 dan 99?

<div data-code-group>

```python
def cari_angka(numbers, target):
    for i, nilai in enumerate(numbers):
        if nilai == target:
            return i
    return None

numbers = [10, 20, 30, 40]
print(cari_angka(numbers, 30))  # 2
print(cari_angka(numbers, 99))  # None
```

```javascript
function cariAngka(numbers, target) {
  for (const [i, nilai] of numbers.entries()) {
    if (nilai === target) return i;
  }
  return null;
}

const numbers = [10, 20, 30, 40];
console.log(cariAngka(numbers, 30)); // 2
console.log(cariAngka(numbers, 99)); // null
```

```typescript
function cariAngka(numbers: number[], target: number): number | null {
  for (const [i, nilai] of numbers.entries()) {
    if (nilai === target) return i;
  }
  return null;
}

const numbers = [10, 20, 30, 40];
console.log(cariAngka(numbers, 30)); // 2
console.log(cariAngka(numbers, 99)); // null
```

</div>

Tiga perbandingan untuk 30, empat untuk 99. Seperti pada sesi 1, `None` atau `null` berarti tidak ketemu. Jangan langsung memakai hasil `indexOf` dari JS sebagai indeks Python: saat gagal, `indexOf` memberi `-1`, padahal Python membaca `-1` sebagai posisi terakhir.

</details>

<details>
<summary>Episode 007: tambah satu Mouse atau buat baris baru di keranjang?</summary>

Cari ID, bukan nama produk atau posisinya di layar. Jika ketemu, ubah jumlahnya dan berhenti. Jika tidak, tambahkan satu baris. Setelah menambah Mouse dan Monitor, coba keluarkan Keyboard dari posisi pertama.

<div data-code-group>

```python
def tambah(cart, product):
    for item in cart:
        if item["id"] == product["id"]:
            item["quantity"] += 1
            return
    cart.append({**product, "quantity": 1})

cart = [
    {"id": 1, "name": "Keyboard", "quantity": 1},
    {"id": 2, "name": "Mouse", "quantity": 2},
]
tambah(cart, {"id": 2, "name": "Mouse"})
tambah(cart, {"id": 3, "name": "Monitor"})
cart.pop(0)
for item in cart:
    print(item["name"], item["quantity"])  # Mouse 3 lalu Monitor 1
```

```javascript
function tambah(cart, product) {
  const item = cart.find(item => item.id === product.id);
  if (item) item.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
}

const cart = [
  { id: 1, name: "Keyboard", quantity: 1 },
  { id: 2, name: "Mouse", quantity: 2 },
];
tambah(cart, { id: 2, name: "Mouse" });
tambah(cart, { id: 3, name: "Monitor" });
cart.splice(0, 1);
for (const item of cart) console.log(item.name, item.quantity); // Mouse 3 lalu Monitor 1
```

```typescript
type Product = { id: number; name: string };
type Item = Product & { quantity: number };

function tambah(cart: Item[], product: Product): void {
  const item = cart.find(item => item.id === product.id);
  if (item) item.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
}

const cart: Item[] = [
  { id: 1, name: "Keyboard", quantity: 1 },
  { id: 2, name: "Mouse", quantity: 2 },
];
tambah(cart, { id: 2, name: "Mouse" });
tambah(cart, { id: 3, name: "Monitor" });
cart.splice(0, 1);
for (const item of cart) console.log(item.name, item.quantity); // Mouse 3 lalu Monitor 1
```

</div>

`find` juga mencari secara linear. Untuk keranjang kecil, cara ini sederhana. Jika sering mencari di daftar panjang, pertimbangkan [indeks berdasarkan ID](07-hashing.md) dengan `dict` atau `Map`. Perbarui indeks ketika isi berubah.

</details>

Kalau tugas utama terus-menerus mengambil tiket paling depan, `pop(0)` menggeser sisa tiket setiap kali. Untuk n tiket, total pergeserannya `(n - 1) + ... + 1`, yaitu `n × (n - 1) / 2`. Itu O(n²). Gunakan [deque](06-queue.md) untuk antrean seperti ini.

### 2.5 Array statis dan dinamis: ke mana angka kelima masuk?

**Alokasi** berarti menyediakan ruang di memori. Bayangkan kita memesan empat loker sekaligus. Pada **array statis** dalam model ini, jumlah slot tetap sejak dialokasikan. Kita bisa mengganti isi loker kedua, tetapi tidak bisa menempelkan loker kelima begitu saja. Ukuran tetap tidak berarti isinya tidak bisa diubah.

**Array dinamis** memisahkan dua angka:

- **Panjang (*length*)**: banyaknya elemen yang sedang kita simpan dalam daftar padat.
- **Kapasitas (*capacity*)**: jumlah seluruh slot yang tersedia sebelum perlu memperbesar ruang. Slot cadangan = kapasitas dikurangi panjang.

Mulai dengan `[10, 20, 30, 40]`, panjang 4, kapasitas 4. Coba tambahkan 50, lalu 60. Berhenti di langkah 6 sebelum 50 masuk. Penghitung kapasitas mengikuti rak yang aktif, bukan jumlah slot kedua rak. Apakah ada angka lama yang berubah **indeks**?

<div data-lab="resize"></div>

Saat penuh, model kita mengalokasikan delapan slot, menyalin empat elemen ke indeks yang sama, lalu beralih ke ruang baru. Ruang lama bisa dilepas. Tepat sebelum 50 ditulis, panjangnya masih 4 dan kapasitasnya sudah 8. Sesudahnya panjang 5, tersisa tiga slot. Angka 60 tinggal masuk di indeks 5: panjang 6, kapasitas tetap 8. Memperbesar ruang seperti ini disebut **resize**.

<div data-code-group>

```python
slot = [10, 20, 30, 40]
panjang = 4
for nilai in [50, 60]:
    if panjang == len(slot):
        baru = [None] * (2 * len(slot))
        for i in range(panjang):
            baru[i] = slot[i]
        slot = baru
    slot[panjang] = nilai
    panjang += 1
    print(panjang, len(slot))  # 5 8 lalu 6 8
```

```javascript
let slot = [10, 20, 30, 40];
let panjang = 4;
for (const nilai of [50, 60]) {
  if (panjang === slot.length) {
    const baru = Array(2 * slot.length).fill(null);
    for (let i = 0; i < panjang; i++) baru[i] = slot[i];
    slot = baru;
  }
  slot[panjang] = nilai;
  panjang += 1;
  console.log(panjang, slot.length); // 5 8 lalu 6 8
}
```

```typescript
let slot: (number | null)[] = [10, 20, 30, 40];
let panjang = 4;
for (const nilai of [50, 60]) {
  if (panjang === slot.length) {
    const baru = Array<number | null>(2 * slot.length).fill(null);
    for (let i = 0; i < panjang; i++) baru[i] = slot[i];
    slot = baru;
  }
  slot[panjang] = nilai;
  panjang += 1;
  console.log(panjang, slot.length); // 5 8 lalu 6 8
}
```

</div>

Ini **simulasi** mulai dari kapasitas positif. Kita sengaja memakai `None` atau `null` untuk menggambar slot cadangan. `len(slot)` dan `slot.length` menghitung semua kotak yang kita gambar, bukan membocorkan kapasitas internal Python atau JavaScript. Yang boleh dibaca sebagai data hanya indeks 0 sampai `panjang - 1`.

**Kenapa disebut amortized O(1)?** Mulai dari daftar kosong berkapasitas 4. Untuk 17 penambahan, kita menulis 17 nilai baru. Saat memasukkan nilai ke-5, ke-9, dan ke-17, kita juga menyalin `4 + 8 + 16 = 28` elemen lama. Satu penambahan saat penuh bisa butuh O(n) waktu dan sementara O(n) ruang ekstra karena kedua blok masih ada.

| Penambahan ke- | Kapasitas setelahnya | Salinan saat itu | Total salinan |
| --- | --- | --- | --- |
| 1–4 | 4 | 0 | 0 |
| 5 | 8 | 4 | 4 |
| 6–8 | 8 | 0 | 4 |
| 9 | 16 | 8 | 12 |
| 10–16 | 16 | 0 | 12 |
| 17 | 32 | 16 | 28 |

Khusus untuk **penggandaan** dari kapasitas 4, jika resize terakhir menyalin `c` elemen, jumlah salinannya `4 + 8 + ... + c = 2c - 4`, kurang dari `2n` untuk `n` penambahan. Faktor tetap lain yang lebih besar dari 1 juga menghasilkan pertumbuhan **geometris**, tetapi konstanta biayanya bisa berbeda. Menginisialisasi blok baru juga mengikuti deret geometris. Jadi total untuk n penambahan dari kosong O(n), atau O(1) per penambahan secara **amortisasi**. Ini batas biaya satu rangkaian, bukan jaminan tiap klik cepat. Kalau selalu menambah satu slot dan menyalin semuanya, jumlah salinan justru tumbuh kuadratik.

<details>
<summary>Uji diri: setelah 60 masuk, berapa kali lagi kita bisa menambah tanpa resize?</summary>

Dua kali. Panjangnya 6 dan kapasitasnya 8. Elemen ketujuh dan kedelapan mengisi dua slot terakhir. Baru saat menerima elemen kesembilan model ini meminta ruang untuk 16 slot dan menyalin delapan elemen lama.

</details>

<details>
<summary>Episode 008: apakah kita perlu mengatur kapasitas saat menekan Load More?</summary>

Dalam aplikasi biasa, cukup tambahkan data. Berikut tiga ID produk yang datang bertahap. Apa yang diukur angka terakhir?

<div data-code-group>

```python
numbers = []
numbers.append(10)
numbers.append(20)
numbers.append(30)
print(len(numbers))  # 3
```

```javascript
const numbers = [];
numbers.push(10);
numbers.push(20);
numbers.push(30);
console.log(numbers.length); // 3
```

```typescript
const numbers: number[] = [];
numbers.push(10);
numbers.push(20);
numbers.push(30);
console.log(numbers.length); // 3
```

</div>

Hasilnya panjang 3, bukan kapasitas. `list` CPython biasanya menyediakan ruang cadangan, tetapi tidak selalu menggandakan kapasitas. JavaScript tidak mewajibkan semua mesin menyimpan `Array` dengan susunan atau faktor pertumbuhan yang sama. TypeScript `number[]` memeriksa tipe saat pengembangan, bukan mengganti mesin JavaScript. Pada array JS yang berlubang, `length` bahkan bisa melebihi jumlah elemen yang terisi.

**Load More** bisa menambah satu halaman berisi m produk ke daftar berisi n produk. Menambahkan satu demi satu membutuhkan O(m) secara amortisasi sepanjang rangkaian append. Satu halaman yang memicu resize bisa membutuhkan O(n + m). Kalau harus mempertahankan daftar lama, `lama + halaman` di Python atau `[...lama, ...halaman]` di JS/TS membuat daftar baru berisi n + m referensi setiap kali, meski masih ada kapasitas.

Pagination membatasi jumlah data per permintaan. Jika halaman lama terus disimpan, penggunaan memori tetap bertambah. Daftar virtual membatasi baris yang dirender, bukan otomatis membuang data lama.

</details>

### 2.6 Praktik React: mengapa baris yang salah ikut berubah?

Bayangkan pengguna sedang mengedit baris B di posisi 1. Setelah X disisipkan di awal, posisi 1 sekarang milik A. Jika komponen memakai indeks sebagai `key`, React bisa mengaitkan state lokal editor yang lama dengan baris yang berbeda. Gunakan ID stabil untuk item yang bisa berpindah.

Contoh keranjang tadi **mutable**: daftar berubah di tempat dan siapa pun yang memegang referensi yang sama melihat perubahan itu. Untuk state React, gunakan pola **immutable**: biarkan daftar lama utuh, buat versi baru. Coba bandingkan ketiga versi berikut.

<div data-code-group>

```python
awal = [{"id": "A"}, {"id": "B"}, {"id": "C"}]
baru = [{"id": "X"}, *awal]
sisa = [tiket for tiket in baru if tiket["id"] != "B"]

print([t["id"] for t in awal])  # A, B, C
print([t["id"] for t in baru])  # X, A, B, C
print([t["id"] for t in sisa])  # X, A, C
```

```javascript
const awal = [{ id: "A" }, { id: "B" }, { id: "C" }];
const baru = [{ id: "X" }, ...awal];
const sisa = baru.filter(tiket => tiket.id !== "B");

console.log(awal.map(t => t.id));  // A, B, C
console.log(baru.map(t => t.id));  // X, A, B, C
console.log(sisa.map(t => t.id));  // X, A, C
```

```typescript
type Tiket = { id: string };
const awal: Tiket[] = [{ id: "A" }, { id: "B" }, { id: "C" }];
const baru = [{ id: "X" }, ...awal];
const sisa = baru.filter(tiket => tiket.id !== "B");

console.log(awal.map(t => t.id)); // A, B, C
console.log(baru.map(t => t.id)); // X, A, B, C
console.log(sisa.map(t => t.id)); // X, A, C
```

</div>

Di React, pembaruan seperti `setTiket(lama => [tiketBaru, ...lama])` membuat array baru. Begitu juga `[...lama, tiketBaru]` walaupun item ditambah **di belakang**. Keduanya menyalin referensi lama, O(n) waktu dan ruang tambahan. Ini bukan operasi `append` di tempat pada tabel tadi. Objek di dalamnya juga masih dibagi; menyalin array tidak otomatis menyalin setiap objek.

Kalau ingin mengubah satu tiket, salin juga objek yang berubah. `const` di JS/TS hanya mencegah variabel menunjuk ke array lain; isinya masih bisa diubah. `readonly` di TypeScript membatasi operasi lewat tipe itu saat pemeriksaan kode, bukan membekukan objek saat aplikasi berjalan.

<details>
<summary>Coba: hapus indeks 1 dari empat tiket. Mengapa yang bergeser bukan tiga?</summary>

A tetap di tempatnya. B dihapus, bukan digeser. Hanya C dan D yang maju satu posisi. Jadi `4 - 1 - 1 = 2`. Jika yang dihapus D, tidak ada tiket lain yang perlu bergeser.

</details>

## Sesi 3: Sliding window

Dasbor perlu menampilkan penjualan **tiga hari terakhir** untuk setiap tanggal. Kemarin kamu sudah menjumlahkan Senin sampai Rabu. Saat Kamis masuk, bagian mana yang masih bisa dipakai?

### 2.7 Geser bingkai, jangan hitung ulang

Bayangkan bingkai foto yang pas menutupi tiga loker. Saat digeser satu tempat, hanya dua angka yang berubah peran: satu keluar di kiri, satu masuk di kanan.

```text
Hari         Sen  Sel  Rab  Kam  Jum
Penjualan      4    2    7    1    5
Sen–Rab       [4    2    7]            13
Sel–Kam            [2    7    1]       13 - 4 + 1 = 10
Rab–Jum                 [7    1    5]  10 - 2 + 5 = 13
```

Itulah **sliding window** atau jendela geser. Yang harus selalu benar: `total` sama dengan jumlah tepat `k` elemen di dalam bingkai. Saat indeks baru `i = 3` dan lebar `k = 3`, angka yang keluar ada di `i - k = 0`. Bukan di indeks 1, karena Selasa masih masuk hitungan.

Gunakan bilangan bulat untuk lebar jendela. Jika k kurang dari satu atau lebih besar dari jumlah hari, tidak ada jendela penuh yang sah.

<div data-code-group>

```python
def total_berjalan(data, k):
    if type(k) is not int or not 1 <= k <= len(data):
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

```javascript
function totalBerjalan(data, k) {
  if (!Number.isInteger(k) || k < 1 || k > data.length) {
    throw new RangeError("Lebar jendela harus antara 1 dan jumlah data");
  }
  let total = 0;
  for (let i = 0; i < k; i++) total += data[i];
  const hasil = [total];
  for (let i = k; i < data.length; i++) {
    const keluar = data[i - k];
    const masuk = data[i];
    total = total - keluar + masuk;
    hasil.push(total);
  }
  return hasil;
}

const jual = [4, 2, 7, 1, 5];
console.log(totalBerjalan(jual, 3)); // [13, 10, 13]
console.log(totalBerjalan(jual, 1)); // [4, 2, 7, 1, 5]
console.log(totalBerjalan(jual, 5)); // [19]
```

```typescript
function totalBerjalan(data: number[], k: number): number[] {
  if (!Number.isInteger(k) || k < 1 || k > data.length) {
    throw new RangeError("Lebar jendela harus antara 1 dan jumlah data");
  }
  let total = 0;
  for (let i = 0; i < k; i++) total += data[i];
  const hasil = [total];
  for (let i = k; i < data.length; i++) {
    const keluar = data[i - k];
    const masuk = data[i];
    total = total - keluar + masuk;
    hasil.push(total);
  }
  return hasil;
}

const jual = [4, 2, 7, 1, 5];
console.log(totalBerjalan(jual, 3)); // [13, 10, 13]
console.log(totalBerjalan(jual, 1)); // [4, 2, 7, 1, 5]
console.log(totalBerjalan(jual, 5)); // [19]
```

</div>

Dengan n hari dan lebar k ada `n - k + 1` jendela penuh. Cara langsung menjumlah ulang k angka per jendela, O((n − k + 1) × k). Cara geser membaca k angka di awal lalu melakukan satu pengurangan dan penambahan per geseran, O(n). **Kalau k selalu tiga**, keduanya linear terhadap n. Keuntungan ketika k besar adalah menghindari banyak pembacaan berulang.

Untuk 365 hari dan jendela 30 hari, ada 336 hasil. Cara langsung membaca `336 × 30 = 10.080` nilai. Cara geser membaca `30 + 335 × 2 = 700` nilai dari array. Ini perbandingan pembacaan, bukan janji faktor percepatan aplikasi.

### 2.8 Data langsung dari jaringan

Contoh sebelumnya perlu O(1) ruang kerja di luar input dan O(n − k + 1) untuk daftar hasil. Jika pengukuran datang satu per satu, kita tidak bisa begitu saja membaca `data[i - k]`. Simpan k angka terbaru dalam antrean. Contoh berikut menampilkan rata-rata waktu respons tiga permintaan terakhir.

<div data-code-group>

```python
from collections import deque

def rata_terbaru(aliran, k):
    if type(k) is not int or k < 1:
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

```javascript
function* rataTerbaru(aliran, k) {
  if (!Number.isInteger(k) || k < 1) {
    throw new RangeError("Ukuran jendela harus positif");
  }
  const antrean = [];
  let posisi = 0;
  let total = 0;
  for (const durasi of aliran) {
    if (antrean.length === k) total -= antrean[posisi];
    antrean[posisi] = durasi;
    total += durasi;
    posisi = (posisi + 1) % k;
    if (antrean.length === k) yield total / k;
  }
}

for (const rata of rataTerbaru([90, 120, 150, 60], 3)) {
  console.log(rata); // 120 lalu 110 milidetik
}
```

```typescript
function* rataTerbaru(aliran: Iterable<number>, k: number): Generator<number> {
  if (!Number.isInteger(k) || k < 1) {
    throw new RangeError("Ukuran jendela harus positif");
  }
  const antrean: number[] = [];
  let posisi = 0;
  let total = 0;
  for (const durasi of aliran) {
    if (antrean.length === k) total -= antrean[posisi];
    antrean[posisi] = durasi;
    total += durasi;
    posisi = (posisi + 1) % k;
    if (antrean.length === k) yield total / k;
  }
}

for (const rata of rataTerbaru([90, 120, 150, 60], 3)) {
  console.log(rata); // 120 lalu 110 milidetik
}
```

</div>

Python memakai `deque` untuk melepas elemen terlama. Di JS/TS kita memakai antrean melingkar agar tidak perlu menggeser semua elemen dengan `shift()`. Setelah menulis posisi 2, `(2 + 1) % 3` membawa kita kembali ke posisi 0. Kurangi dulu 90 dari total, baru timpa slotnya dengan 60. Hasil kedua adalah `(360 - 90 + 60) / 3 = 110`.

`yield` mengirim satu hasil tanpa menunggu seluruh aliran selesai. Untuk n permintaan, waktunya O(n) dan ruang kerjanya O(k). Jika belum ada tiga permintaan, belum ada hasil penuh. Berbeda dari daftar tetap, kita belum tahu kapan data berhenti datang.

**Penting:** tiga permintaan terakhir tidak selalu sama dengan tiga menit terakhir. Untuk jendela waktu, simpan juga waktu kedatangan. Setiap data baru tiba, keluarkan **semua** entri yang sudah kedaluwarsa. Ini mengasumsikan data datang berurutan menurut waktu.

<details>
<summary>Coba: Senin, Selasa, dan Kamis tercatat. Apakah satu jendela berisi tiga hari kalender berturut-turut?</summary>

Tidak. Rabu hilang. Isikan nol hanya jika toko memang tidak menjual apa pun. Jika datanya belum terkirim, tandai periode tidak lengkap. Sebelum menghitung laporan harian, sepakati zona waktu dan gabungkan dulu transaksi pada tanggal yang sama.

</details>

## Sesi 4: Prefix sum

Manajer ingin memilih sendiri tanggal laporan. Sekarang Selasa sampai Kamis, sebentar lagi Senin sampai Jumat. Kalau datanya sama, bisakah setiap pertanyaan dijawab dengan **satu pengurangan**?

### 2.9 Baca meteran sebelum dan sesudah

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

### 2.10 Dari pilihan tanggal ke indeks

Pengguna memilih tanggal awal dan akhir **termasuk keduanya**. Seperti pada slice, kita memakai `[kiri, kanan)`, artinya batas kanan tidak ikut. Jika Kamis berada di indeks 3, pakai batas 4 agar Kamis masuk. Panjang rentangnya selalu `kanan - kiri`.

<div data-code-group>

```python
def buat_prefix(data):
    prefix = [0]
    for nilai in data:
        prefix.append(prefix[-1] + nilai)
    return prefix

def total_rentang(prefix, kiri, kanan):
    if type(kiri) is not int or type(kanan) is not int:
        raise ValueError("Batas harus bilangan bulat")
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

```javascript
function buatPrefix(data) {
  const prefix = [0];
  for (const nilai of data) prefix.push(prefix[prefix.length - 1] + nilai);
  return prefix;
}

function totalRentang(prefix, kiri, kanan) {
  if (!Number.isInteger(kiri) || !Number.isInteger(kanan)) {
    throw new RangeError("Batas harus bilangan bulat");
  }
  if (kiri < 0 || kiri > kanan || kanan >= prefix.length) {
    throw new RangeError("Batas rentang tidak valid");
  }
  return prefix[kanan] - prefix[kiri];
}

const p = buatPrefix([4, 2, 7, 1, 5]);
console.log(p);                     // [0, 4, 6, 13, 14, 19]
console.log(totalRentang(p, 1, 4)); // 10
console.log(totalRentang(p, 2, 3)); // 7
console.log(totalRentang(p, 0, 5)); // 19
console.log(totalRentang(p, 2, 2)); // 0
```

```typescript
function buatPrefix(data: number[]): number[] {
  const prefix = [0];
  for (const nilai of data) prefix.push(prefix[prefix.length - 1] + nilai);
  return prefix;
}

function totalRentang(prefix: number[], kiri: number, kanan: number): number {
  if (!Number.isInteger(kiri) || !Number.isInteger(kanan)) {
    throw new RangeError("Batas harus bilangan bulat");
  }
  if (kiri < 0 || kiri > kanan || kanan >= prefix.length) {
    throw new RangeError("Batas rentang tidak valid");
  }
  return prefix[kanan] - prefix[kiri];
}

const p = buatPrefix([4, 2, 7, 1, 5]);
console.log(p);                     // [0, 4, 6, 13, 14, 19]
console.log(totalRentang(p, 1, 4)); // 10
console.log(totalRentang(p, 2, 3)); // 7
console.log(totalRentang(p, 0, 5)); // 19
console.log(totalRentang(p, 2, 2)); // 0
```

</div>

`prefix[-1]` adalah jumlah terakhir yang sudah dihitung. Setelah paham prosesnya, versi pustaka Python adalah `list(accumulate(data, initial=0))` dengan `accumulate` dari `itertools`.

Membuat tabel membutuhkan O(n) waktu dan ruang tambahan. Setelah itu satu pertanyaan O(1), sehingga untuk q pertanyaan totalnya O(n + q). Kalau pertanyaannya hanya satu dan rentangnya pendek, menjumlah langsung bisa lebih murah daripada menyiapkan seluruh tabel.

**Contoh AI:** sebelum mengirim paragraf berurutan ke model, simpan jumlah token tiap paragraf. Untuk biaya `[120, 80, 300, 50]`, akumulasi `[0, 120, 200, 500, 550]` memberi perkiraan paragraf kedua sampai ketiga `500 - 120 = 380` token. Sisakan ruang untuk instruksi dan jawaban. Hitung kembali teks final dengan tokenizer model karena penggabungan teks dan pemisah bisa mengubah jumlah token.

<details>
<summary>Coba: penjualan Selasa dikoreksi dari 2 menjadi 5. Batas mana yang harus diperbarui?</summary>

Tambahkan 3 mulai batas 2 hingga akhir. Akumulasi baru `[0, 4, 9, 16, 17, 22]`. Total Selasa–Kamis kini `17 - 4 = 13`. Menambah hari baru di ujung cukup menambah satu akumulasi, tetapi koreksi hari lama bisa menyentuh O(n) batas. Jika koreksi dan pertanyaan sama-sama sering, lihat [Fenwick tree](16-lanjutan.md).

</details>

## Sesi 5: Kadane & praktik

Kali ini angka berarti **laba bersih** dalam ratusan ribu rupiah. Manajer ingin tahu rentang hari berurutan paling menguntungkan, bebas berapa hari, tetapi minimal satu hari. Apakah hari rugi selalu harus dibuang?

### 2.11 Mulai baru atau lanjutkan?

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

### 2.12 Jangan hanya memberi angka, tunjukkan tanggalnya

Untuk menggambar rentang terbaik di grafik, ingat kapan rentang aktif dimulai. Saat ada rekor baru, salin juga batasnya. Contoh mengembalikan batas kanan **eksklusif**, sama seperti sesi 4.

<div data-code-group>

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

```javascript
function labaTerbaik(data) {
  if (data.length === 0) throw new RangeError("Perlu minimal satu hari");
  let akhir = data[0], terbaik = data[0];
  let awal = 0, kiri = 0, kanan = 1;
  for (let i = 1; i < data.length; i++) {
    const nilai = data[i];
    if (nilai > akhir + nilai) {
      akhir = nilai;
      awal = i;
    } else {
      akhir += nilai;
    }
    if (akhir > terbaik) {
      terbaik = akhir;
      kiri = awal;
      kanan = i + 1;
    }
  }
  return [terbaik, kiri, kanan];
}

const laba = [-4, 5, -2, 6, -8];
const [rekor, kiri, kanan] = labaTerbaik(laba);
console.log(rekor, laba.slice(kiri, kanan)); // 9 [5, -2, 6]
console.log(labaTerbaik([-6, -2, -8]));     // [-2, 1, 2]
```

```typescript
function labaTerbaik(data: number[]): [number, number, number] {
  if (data.length === 0) throw new RangeError("Perlu minimal satu hari");
  let akhir = data[0], terbaik = data[0];
  let awal = 0, kiri = 0, kanan = 1;
  for (let i = 1; i < data.length; i++) {
    const nilai = data[i];
    if (nilai > akhir + nilai) {
      akhir = nilai;
      awal = i;
    } else {
      akhir += nilai;
    }
    if (akhir > terbaik) {
      terbaik = akhir;
      kiri = awal;
      kanan = i + 1;
    }
  }
  return [terbaik, kiri, kanan];
}

const laba = [-4, 5, -2, 6, -8];
const [rekor, kiri, kanan] = labaTerbaik(laba);
console.log(rekor, laba.slice(kiri, kanan)); // 9 [5, -2, 6]
console.log(labaTerbaik([-6, -2, -8]));     // [-2, 1, 2]
```

</div>

Ketiga versi mengembalikan rekor, batas kiri, lalu batas kanan, sebagai tuple di Python dan array di JS/TS. Waktu O(n), ruang kerja O(1). Membuat potongan `laba[kiri:kanan]` atau `laba.slice(kiri, kanan)` untuk tampilan memakai ruang tambahan sesuai panjang hasil. Jika jumlah seri, contoh mempertahankan rekor yang ditemukan lebih dahulu. Mengawali rekor dari nol akan salah untuk deretan yang semuanya rugi karena nol berarti kita memilih **tidak ada hari**.

### 2.13 Pilih teknik berdasarkan pertanyaannya

| Permintaan di tempat kerja | Pilihan pertama | Alasannya |
| --- | --- | --- |
| Ambil angka pada posisi yang diketahui | Akses indeks | Tidak perlu membaca seluruh daftar |
| Hitung total sekali | Traversal | Tidak perlu tabel tambahan |
| Tambah satu tiket tanpa mempertahankan versi lama | `append` atau `push` | Tidak perlu membuat salinan setiap kali |
| Simpan kedua versi daftar saat memperbarui UI | Pembaruan immutable | Pembaca versi awal tidak melihat perubahan |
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
