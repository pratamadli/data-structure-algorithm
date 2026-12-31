# Linked list & cache

## Sesi 1: Sambungan

Ada tiga gerbong A, B, dan C. Kamu diminta menyelipkan X setelah A. Di array kita menggeser B dan C. Di sini cukup ubah dua sambungan, **asalkan kamu sudah memegang A**.

### 4.1 Gerbong yang bisa dilepas

Berbeda dari loker bernomor, setiap gerbong menyimpan sambungan ke gerbong berikutnya. Satu gerbong disebut **node** atau simpul. Untuk sampai ke gerbong kelima dari depan, ikuti empat sambungan.

```text
Singly    A → B → C → selesai
Doubly    A ⇄ B ⇄ C
Circular  A → B → C → kembali ke A
```

- **Singly linked list:** setiap simpul hanya tahu `next`. Menambah setelah simpul yang diketahui cukup menyambung simpul baru ke penerus lama, lalu memperbarui `next`.
- **Doubly linked list:** ada `prev` dan `next`. Mengeluarkan B berarti menghubungkan A ke C dan C ke A. Ujung depan dan belakang perlu ikut diperbarui jika yang dilepas ada di ujung.
- **Circular linked list:** simpul terakhir kembali ke awal. Cocok sebagai model giliran pemain. Perulangan harus berhenti setelah kembali ke titik awal, bukan menunggu `None` (Python) atau `null` (JS/TS).

### 4.2 Coba mengganti satu sambungan

<div data-code-group>

```python
class Node:
    def __init__(self, nilai, next=None):
        self.nilai = nilai
        self.next = next

a = Node("A", Node("B", Node("C")))
x = Node("X", a.next)
a.next = x
print(a.next.nilai, a.next.next.nilai)  # X B
a.next = a.next.next
print(a.next.nilai)  # B
```

```javascript
class Simpul {
  constructor(nilai, next = null) {
    this.nilai = nilai;
    this.next = next;
  }
}

const a = new Simpul("A", new Simpul("B", new Simpul("C")));
const x = new Simpul("X", a.next);
a.next = x;
console.log(a.next.nilai, a.next.next?.nilai); // X B
a.next = a.next.next;
console.log(a.next?.nilai); // B
```

```typescript
class Simpul {
  nilai: string;
  next: Simpul | null;

  constructor(nilai: string, next: Simpul | null = null) {
    this.nilai = nilai;
    this.next = next;
  }
}

const a = new Simpul("A", new Simpul("B", new Simpul("C")));
const x = new Simpul("X", a.next);
a.next = x;
console.log(a.next.nilai, a.next.next?.nilai); // X B
a.next = a.next.next;
console.log(a.next?.nilai); // B
```

</div>

Sebelum A diarahkan ke X, X sudah menyimpan jalan ke B. Kalau urutannya dibalik, `a.next` sudah berarti X. Memberi `x.next = a.next` saat itu membuat X menunjuk dirinya sendiri.

`Simpul | null` berarti sambungan bisa berakhir. Di JS/TS, `?.nilai` menghasilkan `undefined` jika simpulnya tidak ada. Contoh melepas X setelah menyisipkannya. Untuk mencoba pilihan hapus B di simulasi, mulai dari rantai awal dan langsung jalankan `a.next = a.next.next`.

Mencari simpul berdasarkan posisi butuh O(n). Memindahkan simpul di rantai dua arah bisa O(1) **kalau referensinya sudah ada**. Sambungan tambahan memakan memori; untuk daftar yang sering dibaca berurutan, array biasanya lebih praktis.

<details>
<summary>Coba: mengapa menghapus simpul terakhir rantai satu arah belum tentu O(1) walau tahu ekornya?</summary>

Kamu masih perlu pendahulunya untuk memutus sambungan dan menetapkan ekor baru. Pada rantai satu arah biasa, cari dari kepala. Pada rantai dua arah, ikuti `prev` sekali.

</details>

## Sesi 2: Cache LRU

Aplikasi galeri hanya boleh menyimpan tiga foto di memori. Saat foto keempat dibuka, buang yang paling lama **tidak dilihat**. Bagaimana kalau pengguna baru saja membuka ulang foto pertama?

### 4.3 Bedah cache LRU

Cache adalah tempat menyimpan hasil yang mahal diambil ulang. **Least Recently Used** membuang yang paling lama tidak diakses. Bayangkan kartu foto disusun dari paling lama ke paling baru.

```text
Buka A, B, C   A ⇄ B ⇄ C
Buka A lagi    B ⇄ C ⇄ A     A pindah, bukan disalin
Buka D         C ⇄ A ⇄ D     B keluar
```

Rantai menjawab “siapa yang paling lama?”. [Hash map](07-hashing.md) menjawab “di mana simpul A?”. Menggabungkan keduanya menghindari penelusuran dari awal. Untuk meniru urutan ini tanpa membuat rantai sendiri, pakai `OrderedDict` di Python atau `Map` di JS/TS.

<div data-code-group>

```python
from collections import OrderedDict

cache = OrderedDict()
for foto in "ABCAD":
    if foto in cache:
        cache.move_to_end(foto)
    else:
        cache[foto] = f"pratinjau {foto}"
        if len(cache) > 3:
            cache.popitem(last=False)
print(list(cache))  # ['C', 'A', 'D']
```

```javascript
const cache = new Map();
for (const foto of "ABCAD") {
  const isi = cache.get(foto) ?? `pratinjau ${foto}`;
  cache.delete(foto);
  cache.set(foto, isi);
  if (cache.size > 3) {
    const tertua = cache.keys().next();
    if (!tertua.done) cache.delete(tertua.value);
  }
}
console.log([...cache.keys()]); // ["C", "A", "D"]
```

```typescript
const cache = new Map<string, string>();
for (const foto of "ABCAD") {
  const isi = cache.get(foto) ?? `pratinjau ${foto}`;
  cache.delete(foto);
  cache.set(foto, isi);
  if (cache.size > 3) {
    const tertua = cache.keys().next();
    if (!tertua.done) cache.delete(tertua.value);
  }
}
console.log([...cache.keys()]); // ["C", "A", "D"]
```

</div>

`move_to_end` memindahkan kunci lama ke belakang dan `popitem(last=False)` mengeluarkan yang terdepan. `Map` mengikuti urutan penyisipan: `set` pada kunci yang sudah ada tidak memindahkannya. Karena itu, simpan isinya lalu hapus dan masukkan kuncinya kembali. `keys().next()` membaca kunci pertama; `done` berarti tidak ada lagi kunci.

Mengapa bukan [antrean biasa](06-queue.md)? Dalam antrean biasa, A tetap yang paling awal masuk. Padahal A baru dipakai. Dalam sistem nyata, tiga gambar bisa punya ukuran berbeda; bila batasnya byte, mungkin beberapa foto perlu dikeluarkan sekaligus.

### 4.4 Apa yang perlu diukur?

Pada `A, B, C, A, D`, hanya A kedua yang sudah tersedia. Ini disebut *cache hit*. Empat lainnya perlu diambil dari sumber (*miss*). Rasio hit adalah `1/5 = 20%`. Jika tiap foto butuh 200 ms untuk diunduh, satu hit menghindari satu pengunduhan, bukan menjamin layar 20% lebih cepat.

LRU menjawab siapa yang dikeluarkan ketika tempat habis, **bukan** kapan data kedaluwarsa. Saat pengguna mengganti foto, gunakan versi foto dalam kunci atau hapus entri lama. Kalau tidak, foto lama yang sering dibuka justru bertahan.

<details>
<summary>Setelah A, B, C, A, D, pengguna membuka C lalu E. Foto mana yang keluar?</summary>

Urutan berubah dari C–A–D menjadi A–D–C. Saat E datang, A keluar. Yang penting adalah waktu akses terakhir, bukan waktu foto pertama kali disimpan.

</details>

## Sesi 3: Balik & siklus

Sebuah program membaca rantai tanpa pernah selesai. Sebelum mengubah arah panah, pastikan dulu jalurnya memang punya ujung. Coba bedakan lintasan lurus dan lintasan yang kembali ke B.

### 4.5 Membalik rantai tanpa kehilangan sisanya

Untuk `A → B → C`, simpan alamat B **sebelum** membalik panah A. Kalau tidak, kita kehilangan jalan ke B dan C. Pada setiap langkah, bagian kiri sudah terbalik dan bagian kanan belum disentuh.

<div data-code-group>

```python
class Node:
    def __init__(self, nilai, next=None):
        self.nilai = nilai
        self.next = next

def balik(kini):
    lalu = None
    while kini is not None:
        nanti = kini.next
        kini.next = lalu
        lalu, kini = kini, nanti
    return lalu

awal = balik(Node("A", Node("B", Node("C"))))
print(awal.nilai, awal.next.nilai, awal.next.next.nilai)  # C B A
```

```javascript
class Simpul {
  constructor(nilai, next = null) {
    this.nilai = nilai;
    this.next = next;
  }
}

function balik(kini) {
  let lalu = null;
  while (kini !== null) {
    const nanti = kini.next;
    kini.next = lalu;
    lalu = kini;
    kini = nanti;
  }
  return lalu;
}

const awal = balik(new Simpul("A", new Simpul("B", new Simpul("C"))));
console.log(awal?.nilai, awal?.next?.nilai, awal?.next?.next?.nilai); // C B A
```

```typescript
class Simpul {
  nilai: string;
  next: Simpul | null;

  constructor(nilai: string, next: Simpul | null = null) {
    this.nilai = nilai;
    this.next = next;
  }
}

function balik(kini: Simpul | null): Simpul | null {
  let lalu: Simpul | null = null;
  while (kini !== null) {
    const nanti: Simpul | null = kini.next;
    kini.next = lalu;
    lalu = kini;
    kini = nanti;
  }
  return lalu;
}

const awal = balik(new Simpul("A", new Simpul("B", new Simpul("C"))));
console.log(awal?.nilai, awal?.next?.nilai, awal?.next?.next?.nilai); // C B A
```

</div>

Waktu O(n), ruang tambahan O(1). Fungsi ini mengubah rantai asli dan mengasumsikan rantai berakhir. Simpan nilai kembaliannya sebagai kepala baru. Pada rantai kosong, hasilnya tetap `None` atau `null`.

```text
Sudah dibalik    Belum disentuh
kosong           A → B → C
A                B → C
B → A            C
C → B → A        kosong
```

### 4.6 Floyd: mendeteksi putaran

Dua pelari mulai bersama. Yang lambat maju satu simpul, yang cepat dua. Jika lintasan lurus, yang cepat mencapai ujung. Jika keduanya masuk lingkaran, jarak relatif berubah satu tiap langkah sampai mereka bertemu. Bandingkan **identitas simpul**, bukan isi.

<div data-code-group>

```python
from types import SimpleNamespace

def bersiklus(awal):
    lambat = cepat = awal
    while cepat is not None and cepat.next is not None:
        lambat = lambat.next
        cepat = cepat.next.next
        if cepat is lambat:
            return True
    return False

d = SimpleNamespace(next=None)
c = SimpleNamespace(next=d)
b = SimpleNamespace(next=c)
a = SimpleNamespace(next=b)
print(bersiklus(a))  # False
d.next = b
print(bersiklus(a))  # True
```

```javascript
function bersiklus(awal) {
  let lambat = awal;
  let cepat = awal;
  while (lambat !== null && cepat !== null && cepat.next !== null) {
    lambat = lambat.next;
    cepat = cepat.next.next;
    if (cepat === lambat) return true;
  }
  return false;
}

const d = { next: null };
const c = { next: d };
const b = { next: c };
const a = { next: b };
console.log(bersiklus(a)); // false
d.next = b;
console.log(bersiklus(a)); // true
```

```typescript
type Simpul = { next: Simpul | null };

function bersiklus(awal: Simpul | null): boolean {
  let lambat = awal;
  let cepat = awal;
  while (lambat !== null && cepat !== null && cepat.next !== null) {
    lambat = lambat.next;
    cepat = cepat.next.next;
    if (cepat === lambat) return true;
  }
  return false;
}

const d: Simpul = { next: null };
const c: Simpul = { next: d };
const b: Simpul = { next: c };
const a: Simpul = { next: b };
console.log(bersiklus(a)); // false
d.next = b;
console.log(bersiklus(a)); // true
```

</div>

Seperti di simulasi, mula-mula lintasan berakhir di D. Setelah D diarahkan ke B, keduanya bertemu di D pada langkah ketiga. `is` di Python dan `===` pada objek JS/TS memeriksa apakah kedua pelari menunjuk objek yang sama.

Ini O(n) waktu dan O(1) ruang tambahan tanpa menyimpan daftar kunjungan. Cocok jika setiap simpul hanya punya satu jalur maju. Untuk dependensi bercabang, gunakan [graph](11-graph.md).

<details>
<summary>Kenapa membandingkan pelari setelah bergerak, bukan sebelum?</summary>

Keduanya mulai di kepala yang sama, bahkan ketika rantai lurus. Yang menjadi bukti siklus adalah pertemuan kembali setelah bergerak.

</details>
