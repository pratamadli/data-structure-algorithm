# Greedy & penjadwalan

## Sesi 1: Pilih rapat

Satu ruang rapat, empat undangan. Targetnya menerima **sebanyak mungkin** rapat tanpa tabrakan. Apakah mengambil rapat yang mulai paling pagi selalu berhasil?

### 12.1 Pilih yang menyisakan kesempatan

Greedy adalah cara mengambil keputusan terbaik menurut aturan lokal, lalu tidak meninjau ulang keputusan itu. Seperti mengemas koper dengan mengambil barang paling ringan dulu. Bisa cocok untuk memaksimalkan jumlah barang, belum tentu untuk memaksimalkan nilainya.

```text
Jam   09   10   11   12   13
A     |-------------------|
B     |----|
C          |----|
D               |----|
```

Mengambil A memberi satu rapat. Mengambil B, C, D memberi tiga. Untuk masalah **activity selection**, urutkan berdasarkan **waktu selesai paling awal**, lalu ambil rapat berikutnya yang bisa mulai setelah ruangan tersedia.

<div data-code-group>

```python
rapat = [("A", 9, 13), ("B", 9, 10), ("C", 10, 11), ("D", 11, 12)]
terpilih = []
tersedia = 0
for nama, mulai, selesai in sorted(rapat, key=lambda r: r[2]):
    if mulai >= tersedia:
        terpilih.append(nama)
        tersedia = selesai
print(terpilih)  # ['B', 'C', 'D']
```

```javascript
const rapat = [["A", 9, 13], ["B", 9, 10], ["C", 10, 11], ["D", 11, 12]];
const terpilih = [];
let tersedia = 0;
for (const [nama, mulai, selesai] of [...rapat].sort((a, b) => a[2] - b[2])) {
  if (mulai >= tersedia) {
    terpilih.push(nama);
    tersedia = selesai;
  }
}
console.log(terpilih); // ["B", "C", "D"]
```

```typescript
type Rapat = [nama: string, mulai: number, selesai: number];
const rapat: Rapat[] = [["A", 9, 13], ["B", 9, 10], ["C", 10, 11], ["D", 11, 12]];
const terpilih: string[] = [];
let tersedia = 0;
for (const [nama, mulai, selesai] of [...rapat].sort((a, b) => a[2] - b[2])) {
  if (mulai >= tersedia) {
    terpilih.push(nama);
    tersedia = selesai;
  }
}
console.log(terpilih); // ["B", "C", "D"]
```

</div>

Kita memakai interval `[mulai, selesai)` dengan `0 ≤ mulai < selesai` pada hari yang sama. Pukul 10 sudah bebas untuk C. Jika perlu 15 menit membersihkan ruangan, tambahkan waktu itu saat menghitung kapan ruang tersedia.

`sorted` di Python menghasilkan daftar baru. Di JavaScript dan TypeScript, `sort` mengubah array, jadi urutkan salinan `[...rapat]`. Pembanding `a[2] - b[2]` membandingkan jam selesai sebagai angka. Dengan asumsi sorting O(n log n), tinggal satu lintasan O(n) setelahnya. Salinan dan daftar hasil membutuhkan ruang O(n).

### 12.2 Kenapa ini bukan sekadar tebakan?

Bayangkan solusi terbaik orang lain dimulai dengan X. Tukar X dengan rapat yang selesai paling awal. Karena rapat pengganti selesai tidak lebih lambat daripada X, semua rapat setelah X masih muat. Jumlahnya tidak berkurang. Alasan yang sama berlaku untuk sisa jadwal. Ini disebut *exchange argument*.

Kalau A bernilai Rp1 juta sedangkan B, C, D masing-masing Rp100 ribu, hasil tadi kalah untuk target pendapatan. Masalahnya berubah; pertimbangkan [dynamic programming](13-dp.md).

<details>
<summary>Apakah memilih rapat berdurasi terpendek selalu berhasil?</summary>

Tidak. Bandingkan 09–12, 11–13, dan 12–15. Rapat 11–13 paling singkat tetapi bertabrakan dengan dua lainnya. Memilih 09–12 lalu 12–15 memberi dua rapat. Yang kita perlukan adalah selesai paling awal, bukan durasi terpendek.

</details>

## Sesi 2: Jam sibuk

Tiga kalender anggota tim penuh dengan undangan. Untuk mencari waktu kosong bersama, kamu harus mengetahui kapan **setidaknya satu orang** sedang sibuk. Jangan menjumlahkan semua durasi begitu saja.

### 12.3 Gabungkan rentang yang bertumpuk

Untuk menampilkan kapan ruangan terpakai, kita tidak menolak rapat apa pun. Gabungkan rentang waktu yang bertumpuk. Sekarang urutkan berdasarkan **mulai**, bukan selesai.

<div data-code-group>

```python
sesi = [(9, 11), (10, 12), (14, 15), (9, 10)]
sibuk = []
for awal, akhir in sorted(sesi):
    if not sibuk or awal > sibuk[-1][1]:
        sibuk.append([awal, akhir])
    else:
        sibuk[-1][1] = max(sibuk[-1][1], akhir)
print(sibuk)  # [[9, 12], [14, 15]]
```

```javascript
const sesi = [[9, 11], [10, 12], [14, 15], [9, 10]];
const sibuk = [];
const urut = [...sesi].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
for (const [awal, akhir] of urut) {
  const terakhir = sibuk[sibuk.length - 1];
  if (!terakhir || awal > terakhir[1]) {
    sibuk.push([awal, akhir]);
  } else {
    terakhir[1] = Math.max(terakhir[1], akhir);
  }
}
console.log(sibuk); // [[9, 12], [14, 15]]
```

```typescript
type Rentang = [awal: number, akhir: number];
const sesi: Rentang[] = [[9, 11], [10, 12], [14, 15], [9, 10]];
const sibuk: Rentang[] = [];
const urut = [...sesi].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
for (const [awal, akhir] of urut) {
  const terakhir = sibuk[sibuk.length - 1];
  if (!terakhir || awal > terakhir[1]) {
    sibuk.push([awal, akhir]);
  } else {
    terakhir[1] = Math.max(terakhir[1], akhir);
  }
}
console.log(sibuk); // [[9, 12], [14, 15]]
```

</div>

Kalau jam mulai sama, bandingkan jam akhir. Python sudah mengurutkan pasangan seperti itu; di JavaScript dan TypeScript bagian setelah `||` dipakai jika selisih pertama nol. `max` atau `Math.max` mencegah rapat pendek yang seluruhnya di dalam rapat panjang memendekkan jam sibuk. Rentang bersentuhan juga digabung karena tidak menyisakan waktu kosong. Seperti di sesi pertama, waktu O(n log n) didominasi pengurutan dan ruang untuk salinan serta hasil O(n).

### 12.4 Mencari celah setelah penggabungan

```text
Rapat pertama    09 ───── 11
Rapat kedua           10 ───── 12
Hasil gabungan   09 ────────── 12     14 ── 15
Waktu kosong                    12 ── 14
```

Jam kerja 09–17. Mulai penunjuk di 09. Lewati rentang sibuk sampai 12. Awal rentang berikutnya 14, jadi catat celah 12–14. Lanjutkan dari 15 dan jangan lupa celah terakhir hingga 17. Waktu kosong total empat jam.

<div data-code-group>

```python
sibuk = [(9, 12), (14, 15)]
penunjuk = 9
kosong = []
for mulai, akhir in sibuk:
    if penunjuk < mulai:
        kosong.append((penunjuk, mulai))
    penunjuk = akhir
if penunjuk < 17:
    kosong.append((penunjuk, 17))
print(kosong)  # [(12, 14), (15, 17)]
```

```javascript
const sibuk = [[9, 12], [14, 15]];
let penunjuk = 9;
const kosong = [];
for (const [mulai, akhir] of sibuk) {
  if (penunjuk < mulai) kosong.push([penunjuk, mulai]);
  penunjuk = akhir;
}
if (penunjuk < 17) kosong.push([penunjuk, 17]);
console.log(kosong); // [[12, 14], [15, 17]]
```

```typescript
type Rentang = [mulai: number, akhir: number];
const sibuk: Rentang[] = [[9, 12], [14, 15]];
let penunjuk = 9;
const kosong: Rentang[] = [];
for (const [mulai, akhir] of sibuk) {
  if (penunjuk < mulai) kosong.push([penunjuk, mulai]);
  penunjuk = akhir;
}
if (penunjuk < 17) kosong.push([penunjuk, 17]);
console.log(kosong); // [[12, 14], [15, 17]]
```

</div>

Contoh menerima rentang yang sudah digabung, terurut, dan dibatasi jam kerja. Di aplikasi nyata, samakan zona waktu lebih dulu. Satu lintasan atas k rentang butuh waktu O(k) dan ruang kerja O(1) di luar hasil. Kalau `sibuk` kosong, seluruh jam 09–17 tersedia. Kalau rapat memenuhi jam kerja, hasilnya `[]`.

<details>
<summary>Apakah gabungan jam sibuk juga menjawab berapa ruang rapat yang dibutuhkan?</summary>

Tidak. Gabungan menghilangkan informasi tentang berapa rapat yang terjadi bersamaan. Untuk kapasitas ruangan, lacak jumlah rapat aktif saat setiap rapat dimulai dan selesai, lalu ambil nilai puncaknya.

</details>

## Sesi 3: Nilai & kompresi

Koper hanya muat tiga kilogram. Apakah selalu benar mengambil barang yang paling mahal per kilogram lebih dulu? Coba bedakan kopi curah dan kemasan yang tidak boleh dibuka.

### 12.5 Kapan boleh membagi barang?

**Fractional knapsack.** Tas berkapasitas 3 kg. Kopi A senilai 60 ribu/kg tersedia 2 kg, B senilai 40 ribu/kg tersedia 3 kg. Ambil 2 kg A lalu 1 kg B, total 160 ribu. Setiap gram B yang bisa ditukar dengan A meningkatkan nilai. Ini benar jika barang boleh dibagi dan nilainya sebanding berat. Bukan untuk laptop utuh.

Pilih **Curah** di simulasi. Kode menerima pasangan `(harga per kg dalam ribuan, stok dalam kg)` dengan harga dan stok positif. Kita sengaja menaruh B lebih dulu untuk melihat pengaruh pengurutan.

<div data-code-group>

```python
kopi = [(40, 3), (60, 2)]
sisa = 3
nilai = 0
for harga, stok in sorted(kopi, key=lambda item: item[0], reverse=True):
    ambil = min(stok, sisa)
    nilai += harga * ambil
    sisa -= ambil
    if sisa == 0:
        break
print(nilai)  # 160
```

```javascript
const kopi = [[40, 3], [60, 2]];
let sisa = 3;
let nilai = 0;
for (const [harga, stok] of [...kopi].sort((a, b) => b[0] - a[0])) {
  const ambil = Math.min(stok, sisa);
  nilai += harga * ambil;
  sisa -= ambil;
  if (sisa === 0) break;
}
console.log(nilai); // 160
```

```typescript
const kopi: [harga: number, stok: number][] = [[40, 3], [60, 2]];
let sisa = 3;
let nilai = 0;
for (const [harga, stok] of [...kopi].sort((a, b) => b[0] - a[0])) {
  const ambil = Math.min(stok, sisa);
  nilai += harga * ambil;
  sisa -= ambil;
  if (sisa === 0) break;
}
console.log(nilai); // 160
```

</div>

Untuk n jenis kopi, mengurutkan salinan dengan pengurutan berbasis perbandingan yang efisien membutuhkan O(n log n) waktu dan O(n) ruang untuk salinan. Memilih takaran setelahnya cukup satu lintasan O(n). Coba ubah kapasitas menjadi 1,5 kg (`sisa = 1.5`): kita cukup mengambil sebagian A senilai 90 ribu.

Kalau kopi A hanya dijual dalam kantong 2 kg dan B dalam kantong 3 kg, sisa satu kilogram tidak bisa dipakai. Coba turunkan harga A menjadi 50 ribu/kg. Aturan rasio memilih A senilai 100 ribu, padahal B utuh bernilai 120 ribu. Sekarang kita perlu membandingkan kombinasi barang utuh.

### 12.6 Huffman: pendek untuk yang sering muncul

Huruf yang sering muncul bisa diberi kode pendek. Untuk frekuensi `A:5, B:2, C:1`, gabungkan dua yang terjarang, C dan B, menjadi simpul berbobot 3. Gabungkan dengan A. Beri setiap cabang kiri 0 dan kanan 1. Salah satu hasil: `A=0, B=10, C=11`.

Tidak ada kode yang menjadi awalan kode lain, jadi `01011` dapat dibaca `A B C` tanpa pemisah. Delapan huruf tadi memakai `5×1 + 2×2 + 1×2 = 11` bit, dibanding 16 bit untuk dua bit per huruf. Belum termasuk biaya menyimpan tabel kode, yang bisa membuat berkas kecil justru lebih besar.

<details>
<summary>Mengapa kode A=0, B=01, C=1 menyulitkan pembaca?</summary>

`01` bisa dibaca sebagai B atau A lalu C. Pada pohon Huffman hanya daun yang memuat huruf. Setelah mencapai satu daun, tidak ada kode lain yang melanjutkan jalur itu. Untuk memilih dua bobot terkecil berkali-kali, gunakan [min heap](10-heap.md).

</details>
