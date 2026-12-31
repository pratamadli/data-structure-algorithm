# Hashing, map & set

## Sesi 1: Indeks ID

API mengirim 1.000 pesanan dan 500 profil pelanggan. Untuk menampilkan nama di setiap baris, apakah kita harus mencari ulang di antara 500 profil setiap kali?

### 7.1 Buat buku indeks sekali

Bayangkan laci arsip berlabel ID. **Map** menyimpan pasangan kunci dan nilai, misalnya `42 → "Ayu"`. **Set** hanya mencatat apakah kunci ada. Di Python gunakan `dict` dan `set`; padanannya di JavaScript dan TypeScript adalah `Map` dan `Set`.

```text
Pesanan    P1:42    P2:13    P3:42
               ↘      ↓     ↙
Indeks       42:Ayu  13:Bima
Tampilan   P1:Ayu  P2:Bima  P3:Ayu
```

<div data-code-group>

```python
profil = [(42, "Ayu"), (13, "Bima")]
pesanan = [("P1", 42), ("P2", 13), ("P3", 42)]
nama = dict(profil)
for nomor, pelanggan in pesanan:
    print(nomor, nama.get(pelanggan, "Profil belum tersedia"))
```

```javascript
const profil = [[42, "Ayu"], [13, "Bima"]];
const pesanan = [["P1", 42], ["P2", 13], ["P3", 42]];
const nama = new Map(profil);
for (const [nomor, pelanggan] of pesanan) {
  console.log(nomor, nama.get(pelanggan) ?? "Profil belum tersedia");
}
```

```typescript
const profil: [number, string][] = [[42, "Ayu"], [13, "Bima"]];
const pesanan: [string, number][] = [["P1", 42], ["P2", 13], ["P3", 42]];
const nama = new Map(profil);
for (const [nomor, pelanggan] of pesanan) {
  console.log(nomor, nama.get(pelanggan) ?? "Profil belum tersedia");
}
```

</div>

Coba ganti pelanggan P3 menjadi 99 seperti pilihan terakhir di simulasi. Python memakai nilai cadangan dari `get` saat kunci tidak ada. Di JS/TS, `get` mengembalikan `undefined`, lalu `??` memilih teks cadangan. Di sini nama selalu string. Jika `null` juga nilai yang sah, gunakan `has` untuk membedakannya dari kunci yang hilang.

Dengan pencarian berulang, kasus buruknya `1.000 × 500 = 500.000` pemeriksaan. Dengan indeks, sekitar 500 pemasukan dan 1.000 pencarian. Untuk `p` profil dan `n` pesanan, rata-rata O(p + n) waktu dan O(p) ruang tambahan. Ini analogi operasi *join* berdasarkan ID. Bila data sudah di database, sering lebih hemat melakukan join di sana daripada mengunduh semua profil.

### 7.2 Kunci sama, data hilang

Pada `dict` atau `Map`, satu kunci hanya punya satu nilai. Jika lokasi kedua menggantikan lokasi pertama, alamat Rumah akan hilang. Jadikan **daftar alamat** sebagai nilainya.

<div data-code-group>

```python
alamat = [(42, "Rumah"), (42, "Kantor"), (13, "Toko")]
per_orang = {}
for id_orang, lokasi in alamat:
    per_orang.setdefault(id_orang, []).append(lokasi)
print(per_orang[42])  # ['Rumah', 'Kantor']
```

```javascript
const alamat = [[42, "Rumah"], [42, "Kantor"], [13, "Toko"]];
const perOrang = new Map();
for (const [idOrang, lokasi] of alamat) {
  const daftar = perOrang.get(idOrang) ?? [];
  daftar.push(lokasi);
  perOrang.set(idOrang, daftar);
}
console.log(perOrang.get(42)); // ["Rumah", "Kantor"]
```

```typescript
const alamat: [number, string][] = [[42, "Rumah"], [42, "Kantor"], [13, "Toko"]];
const perOrang = new Map<number, string[]>();
for (const [idOrang, lokasi] of alamat) {
  const daftar = perOrang.get(idOrang) ?? [];
  daftar.push(lokasi);
  perOrang.set(idOrang, daftar);
}
console.log(perOrang.get(42)); // ["Rumah", "Kantor"]
```

</div>

`setdefault` memakai daftar yang sudah ada atau memasukkan daftar kosong untuk kunci baru. Di JS/TS, `?? []` saja tidak menyimpan daftar baru ke map; kita perlu `set`. Gunakan ini untuk relasi satu ke banyak. Sebaliknya, jika ID profil harus unik, dua entri dengan ID sama adalah kesalahan data yang perlu dilaporkan, bukan digabung sembarangan.

<details>
<summary>Profil 42 ada, tetapi tampilan tetap “Profil belum tersedia”. Apa yang perlu dicek?</summary>

Lihat tipe ID dari kedua API. Angka `42` dan teks `"42"` adalah kunci berbeda di `dict` Python maupun `Map` JS/TS. Samakan format menurut kontrak data. Jangan sembarangan membuang nol di depan jika `"0042"` dan `"42"` adalah kode berbeda.

</details>

## Sesi 2: Collision

Lima laci menampung arsip dengan ribuan kemungkinan ID. Saat dua ID memilih laci yang sama, apakah salah satu harus ditimpa?

### 7.3 Bagaimana laci ditemukan?

**Fungsi hash** mengubah kunci menjadi angka. Tabel memakai angka itu untuk menentukan lokasi awal. Contoh mainan: pilih laci dengan `id % 5`. ID 12 dan 17 sama-sama memilih laci 2. Dua kunci berbeda yang bertemu disebut **collision**.

```text
Laci              0    1      2        3    4
Chaining          -    -   [12,17]     -    -
Open addressing   -    -      12      17    -
```

- **Chaining:** satu laci menyimpan beberapa pasangan. Saat mencari 17, bandingkan kunci asli di dalam laci sampai cocok.
- **Open addressing:** jika laci terisi kunci lain, ikuti aturan pindah. Pada contoh ini coba slot berikutnya. Pencarian harus mengikuti aturan yang sama. Saat menghapus 12, gunakan penanda bekas isi atau tata ulang agar pencarian 17 tidak berhenti terlalu dini.

Nomor laci sama **bukan** berarti kunci sama. Tabel memperbesar kapasitas untuk menjaga kelonggaran. Pencarian rata-rata O(1) dengan sebaran baik dan kunci berbiaya tetap, tetapi bisa O(n) jika tabrakan menumpuk. Menghitung hash pertama kali untuk teks panjang juga perlu membaca teks itu.

### 7.4 Coba satu laci dengan dua penghuni

Simulasi memakai *open addressing*: 17 pindah ke laci 3. Sekarang coba **chaining** pada ID yang sama. Gunakan ID bilangan bulat nonnegatif supaya `kode % 5` selalu memberi indeks 0 sampai 4 di ketiga bahasa.

<div data-code-group>

```python
laci = [[] for _ in range(5)]
for kode, nama in [(12, "Ayu"), (17, "Bima")]:
    laci[kode % 5].append((kode, nama))

def baca(kode):
    for kunci, nilai in laci[kode % 5]:
        if kunci == kode:
            return nilai
    return None

print(baca(17), baca(22))  # Bima None
```

```javascript
const laci = Array.from({ length: 5 }, () => []);
const profil = [[12, "Ayu"], [17, "Bima"]];
for (const [kode, nama] of profil) {
  laci[kode % 5].push([kode, nama]);
}

function baca(kode) {
  for (const [kunci, nilai] of laci[kode % 5]) {
    if (kunci === kode) return nilai;
  }
  return null;
}

console.log(baca(17), baca(22)); // Bima null
```

```typescript
type Entri = [number, string];
const laci: Entri[][] = Array.from({ length: 5 }, () => []);
const profil: Entri[] = [[12, "Ayu"], [17, "Bima"]];
for (const [kode, nama] of profil) {
  laci[kode % 5].push([kode, nama]);
}

function baca(kode: number): string | null {
  for (const [kunci, nilai] of laci[kode % 5]) {
    if (kunci === kode) return nilai;
  }
  return null;
}

console.log(baca(17), baca(22)); // Bima null
```

</div>

Ini model chaining untuk kunci unik, bukan implementasi `dict` atau `Map` bawaan. Laci 2 berisi dua orang. ID 22 juga memilih laci itu tetapi tidak cocok dengan keduanya, sehingga hasilnya `None` atau `null`. Nomor laci cukup untuk mempersempit pencarian, bukan menentukan hasil akhir.

Buat daftar baru untuk **setiap** laci. `[[]] * 5` di Python dan `Array(5).fill([])` di JS/TS justru menaruh referensi ke satu daftar yang sama di kelima laci.

<details>
<summary>Bagaimana jika semua ID merupakan kelipatan lima?</summary>

Semuanya masuk laci 0 dalam contoh ini. Membaca ID terakhir di rantai berarti menelusuri seluruh data. Rumus sederhana tadi sengaja dipilih untuk memperlihatkan tabrakan; gunakan struktur bawaan untuk pekerjaan nyata.

</details>

## Sesi 3: Dedup & frekuensi

Layanan pembayaran mengirim lima notifikasi. Dua di antaranya ternyata pengiriman ulang. Berapa kejadian berbeda yang harus diproses, dan ID mana yang paling sering berulang?

### 7.5 Satu aliran kejadian, dua pertanyaan

Sistem menerima webhook, yaitu notifikasi dari layanan lain. Kadang notifikasi dikirim ulang. Untuk tahu “pernah masuk?”, gunakan set. Untuk tahu “berapa kali?”, gunakan tabel frekuensi.

<div data-code-group>

```python
from collections import Counter

masuk = ["e7", "e2", "e7", "e9", "e2"]
terlihat = set()
unik = []
for event in masuk:
    if event not in terlihat:
        terlihat.add(event)
        unik.append(event)
print(unik)            # ['e7', 'e2', 'e9']
print(dict(Counter(masuk)))  # {'e7': 2, 'e2': 2, 'e9': 1}
```

```javascript
const masuk = ["e7", "e2", "e7", "e9", "e2"];
const terlihat = new Set();
const unik = [];
const jumlah = new Map();
for (const id of masuk) {
  if (!terlihat.has(id)) {
    terlihat.add(id);
    unik.push(id);
  }
  jumlah.set(id, (jumlah.get(id) ?? 0) + 1);
}
console.log(unik); // ["e7", "e2", "e9"]
console.log(Object.fromEntries(jumlah)); // { e7: 2, e2: 2, e9: 1 }
```

```typescript
const masuk = ["e7", "e2", "e7", "e9", "e2"];
const terlihat = new Set<string>();
const unik: string[] = [];
const jumlah = new Map<string, number>();
for (const id of masuk) {
  if (!terlihat.has(id)) {
    terlihat.add(id);
    unik.push(id);
  }
  jumlah.set(id, (jumlah.get(id) ?? 0) + 1);
}
console.log(unik); // ["e7", "e2", "e9"]
console.log(Object.fromEntries(jumlah)); // { e7: 2, e2: 2, e9: 1 }
```

</div>

Daftar `unik` menjaga urutan kedatangan pertama. `set` Python tidak menjamin urutan itu, sedangkan `Set` JS/TS menjaminnya. `Counter` menghitung semua notifikasi, termasuk pengiriman ulang. Itulah sebabnya penambahan frekuensi di JS/TS berada **di luar** `if`. `e7` dan `e2` sama-sama muncul dua kali.

Kedua solusi memerlukan ruang sebanding jumlah ID berbeda. Untuk data tanpa akhir, pikirkan berapa lama ID perlu disimpan.

### 7.6 Jebakan di dunia kerja

Set di satu proses tidak terlihat oleh proses lain. Dua [pekerja antrean](#bab-06/3) bisa sama-sama merasa belum memproses `e7`. Untuk pencatatan penting, gunakan batasan unik pada ID kejadian di penyimpanan bersama dan simpan perubahan terkait secara atomik. Jangan menjadikan ID pelanggan sebagai ID kejadian: satu pelanggan bisa membuat banyak pesanan sah.

<details>
<summary>Jika proses mati setelah mencatat ID tetapi sebelum menyimpan hasil, apakah cukup mengabaikan semua ID lama?</summary>

Tidak. “Pernah diterima” berbeda dari “selesai diproses”. Jika keduanya disimpan terpisah, kejadian sah bisa hilang. Untuk perubahan dalam satu database, simpan hasil dan tanda selesai dalam satu transaksi. Untuk layanan luar, ikuti mekanisme pencegahan pemrosesan ganda yang didukung layanan tersebut.

</details>
