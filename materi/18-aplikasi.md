# Bedah aplikasi sehari-hari

## Sesi 1: Pencarian

Kamu mencari **kopi susu** di aplikasi pesan makanan. Dalam satu layar ada hasil pencarian, rekomendasi, dan perkiraan perjalanan. Masing-masing sebenarnya menjawab pertanyaan yang berbeda.

### 18.1 Satu permintaan, beberapa keputusan

Berikut model belajar untuk fitur yang familiar dari Google Search, aplikasi pesan makanan, Spotify, Google Maps, dan jejaring sosial. Ini **bukan** klaim tentang kode internal produk tersebut. Kita akan membangun versi kecil yang hasilnya bisa dihitung dengan tangan.

```text
"Kopi Susu" → normalisasi → indeks kata → kandidat toko
                                           ↓
hasil layar ← pilih tiga terbaik ← beri skor dan filter
     ↓
pilih toko → cari rute → masukkan pesanan ke antrean
```

### 18.2 Mesin pencari: balik arah buku telepon

Katalog biasa menjawab “produk A berisi kata apa?”. Pencarian butuh kebalikannya: “kata kopi ada di produk mana?”. **Inverted index** seperti indeks istilah di belakang buku yang menunjuk nomor halaman.

```text
A  Kopi Susu Gula Aren        kopi → A, B, D
B  Kopi Hitam                 susu → A, C, D
C  Susu Jahe                  gula → A
D  Es Kopi Susu               aren → A
```

Tuntut semua kata kueri ada: irisan `{A,B,D}` dan `{A,C,D}` menghasilkan `{A,D}`. Menggabungkan dengan union justru meloloskan B dan C. Dalam model kecil ini setiap toko menawarkan satu menu dan keduanya memakai ID yang sama.

Ikuti tiga tahap: buat indeks sekali, saring ID yang memenuhi semua syarat, lalu pilih [Top K](10-heap.md). Python sudah menyediakan `nlargest`. Versi JavaScript dan TypeScript membuat min-heap sendiri: akar menyimpan **kandidat terlemah** dari yang lolos sementara. Nilai positif dari `banding(a, b)` berarti a lebih unggul.

<div data-code-group>

```python
from collections import defaultdict
from heapq import nlargest
from unicodedata import normalize

menu = {"A": "Kopi Susu Gula Aren", "B": "Kopi Hitam",
        "C": "Susu Jahe", "D": "Es Kopi Susu"}
terjual = {"A": 30, "B": 80, "C": 20, "D": 45}

def kata(teks):
    return set(normalize("NFC", teks).lower().split())

indeks = defaultdict(set)
for kode, nama in menu.items():
    for token in kata(nama):
        indeks[token].add(kode)

def peringkat(kode):
    return terjual[kode], kode

def cari(kueri, buka, k=3):
    daftar = [indeks.get(t, set()) for t in kata(kueri)]
    if not daftar or k <= 0:
        return []
    terkecil = min(daftar, key=len)
    kandidat = [i for i in terkecil if i in buka and all(i in s for s in daftar)]
    urut = nlargest(k, kandidat, key=peringkat)
    return [menu[i] for i in urut]

print(cari(" KOPI susu ", set(menu)))  # ['Es Kopi Susu', 'Kopi Susu Gula Aren']
print(cari("kopi susu", {"A", "B", "C"}))  # ['Kopi Susu Gula Aren']
print(cari("matcha", set(menu)))  # []
print(cari("   ", set(menu)))     # []
```

```javascript
const menu = { A: "Kopi Susu Gula Aren", B: "Kopi Hitam",
               C: "Susu Jahe", D: "Es Kopi Susu" };
const terjual = { A: 30, B: 80, C: 20, D: 45 };

function kata(teks) {
  return new Set(teks.normalize("NFC").toLowerCase().split(/\s+/).filter(Boolean));
}

const indeks = new Map();
for (const [kode, nama] of Object.entries(menu)) {
  for (const token of kata(nama)) {
    const toko = indeks.get(token) ?? new Set();
    toko.add(kode);
    indeks.set(token, toko);
  }
}

function banding(a, b) {
  return terjual[a] - terjual[b] || (a > b ? 1 : a < b ? -1 : 0);
}

function topK(kandidat, k) {
  const heap = kandidat.slice(0, k);
  function turun(i) {
    while (2 * i + 1 < heap.length) {
      let anak = 2 * i + 1;
      if (anak + 1 < heap.length && banding(heap[anak + 1], heap[anak]) < 0) anak++;
      if (banding(heap[i], heap[anak]) <= 0) break;
      [heap[i], heap[anak]] = [heap[anak], heap[i]];
      i = anak;
    }
  }
  for (let i = Math.floor(heap.length / 2) - 1; i >= 0; i--) turun(i);
  for (let i = k; i < kandidat.length; i++) {
    if (banding(kandidat[i], heap[0]) > 0) {
      heap[0] = kandidat[i];
      turun(0);
    }
  }
  return heap.sort((a, b) => banding(b, a));
}

function cari(kueri, buka, k = 3) {
  const daftar = [...kata(kueri)].map(t => indeks.get(t) ?? new Set());
  if (!daftar.length || k <= 0) return [];
  const terkecil = daftar.reduce((a, b) => a.size <= b.size ? a : b);
  const kandidat = [];
  for (const i of terkecil) {
    if (buka.has(i) && daftar.every(s => s.has(i))) kandidat.push(i);
  }
  return topK(kandidat, k).map(i => menu[i]);
}

const semua = new Set(Object.keys(menu));
console.log(cari(" KOPI susu ", semua)); // ['Es Kopi Susu', 'Kopi Susu Gula Aren']
console.log(cari("kopi susu", new Set(["A", "B", "C"]))); // ['Kopi Susu Gula Aren']
console.log(cari("matcha", semua)); // []
console.log(cari("   ", semua));    // []
```

```typescript
const menu: Record<string, string> = {
  A: "Kopi Susu Gula Aren", B: "Kopi Hitam", C: "Susu Jahe", D: "Es Kopi Susu",
};
const terjual: Record<string, number> = { A: 30, B: 80, C: 20, D: 45 };

function kata(teks: string): Set<string> {
  return new Set(teks.normalize("NFC").toLowerCase().split(/\s+/).filter(Boolean));
}

const indeks = new Map<string, Set<string>>();
for (const [kode, nama] of Object.entries(menu)) {
  for (const token of kata(nama)) {
    const toko = indeks.get(token) ?? new Set<string>();
    toko.add(kode);
    indeks.set(token, toko);
  }
}

function banding(a: string, b: string): number {
  return terjual[a] - terjual[b] || (a > b ? 1 : a < b ? -1 : 0);
}

function topK(kandidat: string[], k: number): string[] {
  const heap = kandidat.slice(0, k);
  function turun(i: number): void {
    while (2 * i + 1 < heap.length) {
      let anak = 2 * i + 1;
      if (anak + 1 < heap.length && banding(heap[anak + 1], heap[anak]) < 0) anak++;
      if (banding(heap[i], heap[anak]) <= 0) break;
      [heap[i], heap[anak]] = [heap[anak], heap[i]];
      i = anak;
    }
  }
  for (let i = Math.floor(heap.length / 2) - 1; i >= 0; i--) turun(i);
  for (let i = k; i < kandidat.length; i++) {
    if (banding(kandidat[i], heap[0]) > 0) {
      heap[0] = kandidat[i];
      turun(0);
    }
  }
  return heap.sort((a, b) => banding(b, a));
}

function cari(kueri: string, buka: Set<string>, k = 3): string[] {
  const daftar = [...kata(kueri)].map(t => indeks.get(t) ?? new Set<string>());
  if (!daftar.length || k <= 0) return [];
  const terkecil = daftar.reduce((a, b) => a.size <= b.size ? a : b);
  const kandidat: string[] = [];
  for (const i of terkecil) {
    if (buka.has(i) && daftar.every(s => s.has(i))) kandidat.push(i);
  }
  return topK(kandidat, k).map(i => menu[i]);
}

const semua = new Set(Object.keys(menu));
console.log(cari(" KOPI susu ", semua)); // ['Es Kopi Susu', 'Kopi Susu Gula Aren']
console.log(cari("kopi susu", new Set(["A", "B", "C"]))); // ['Kopi Susu Gula Aren']
console.log(cari("matcha", semua)); // []
console.log(cari("   ", semua));    // []
```

</div>

`buka` membatasi ke toko yang melayani pesanan. Kita memfilter **sebelum** mengambil Top K agar slot tidak habis oleh toko tutup. `all` dan `every` menguji apakah ID ada di setiap himpunan. Skor seri dimenangkan ID lebih besar dalam contoh ID ASCII ini. Gunakan k bilangan bulat; k nol atau negatif menghasilkan daftar kosong. Coba `kopi` dengan k = 2: B dan D mengalahkan A.

Dengan operasi hash rata-rata O(1) untuk token dan ID pendek, indeks menyimpan satu entri per pasangan unik kata–toko. Ketika menu berubah, hapus kata lama dan tambahkan yang baru. Setelah [normalisasi dan pemisahan kata](03-string.md), untuk q kata unik dan s ID pada himpunan terkecil, penyaringan butuh rata-rata O(q + s × q) waktu. Dari c kandidat, memilih dan mengurutkan paling banyak k hasil butuh O(c log(k + 1)) waktu untuk k positif, dengan asumsi pengurutan efisien. Di luar indeks dan teks, daftar himpunan dan kandidat beserta heap memakai O(q + c) ruang.

**Batasnya:** “susu kopi” juga cocok karena urutan hilang. “kopi,” dengan koma bisa gagal. `lower()` dan `toLowerCase()` cukup untuk data ini, tetapi bukan pencocokan universal lintas bahasa. `casefold()` Python, misalnya, juga mengubah `ß` menjadi `ss`. Sepakati aturan yang sama saat mengindeks dan mencari. Untuk frasa persis, simpan posisi kata atau periksa lagi frasa pada kandidat. Untuk salah ketik, perlu strategi pencocokan lain.

### 18.3 Proyek mini: ubah satu aturan

Lanjutkan kode pencarian. Beri waktu antar `A=5, B=4, C=8, D=9`. Untuk hasil “kopi susu”, tampilkan yang tercepat lebih dulu, lalu penjualan tertinggi jika waktu sama. Uji juga toko A tutup dan dua waktu sama.

<details>
<summary>Lihat pembahasan</summary>

Tambahkan tabel `menit` berisi waktu di atas. Di Python, kembalikan `-menit[kode], terjual[kode], kode` dari `peringkat`. Nilai -5 lebih besar daripada -9, jadi A menang. Di JavaScript dan TypeScript, tambahkan `menit[b] - menit[a] ||` di depan ekspresi `return` dalam `banding` (gunakan `Record<string, number>` untuk tabel di TypeScript). Bila A tutup, D satu-satunya hasil. Bila waktunya sama, D menang karena 45 lebih besar dari 30.

Hal yang diubah hanya **aturan peringkat**. Normalisasi, indeks, irisan, dan filter tetap sama. Memisahkan keputusan seperti ini membuat fitur lebih mudah diuji dan lebih murah diubah.

</details>

## Sesi 2: Rekomendasi

Di beranda, pengguna belum mengetik apa pun. Bagaimana kita menawarkan menu yang mungkin ia suka tanpa sekadar menampilkan daftar paling laris?

### 18.4 Rekomendasi: relevan untuk siapa?

Bayangkan fitur mirip rekomendasi lagu, tetapi untuk menu. Ayu pernah menyukai A dan B. Bima menyukai A, B, D. Citra menyukai C dan D. Ukur kemiripan dua orang dengan **Jaccard**: jumlah favorit bersama dibagi jumlah favorit unik gabungan.

- Ayu dan Bima: `2 / 3`. Ayu dan Citra: `0 / 4`.
- Dari Bima, keluarkan yang sudah disukai Ayu. Tersisa D.
- Gabungkan hasil banyak tetangga, jumlahkan dukungan, lalu pilih [Top K](10-heap.md). Untuk pengguna baru yang belum punya favorit, coba menu populer dari kategori yang dipilihnya.

Ini berbeda dari “paling laris”. B laris, tapi sudah dikenal Ayu. Jika semua orang hanya ditawari yang populer, menu baru sulit ditemukan. Ukur keberhasilan melalui pesanan dan variasi yang berguna, bukan jumlah klik saja.

<div data-code-group>

```python
favorit = {"Ayu": {"A", "B"}, "Bima": {"A", "B", "D"}, "Citra": {"C", "D"}}
asal = favorit["Ayu"]
skor = {}
for nama, lain in favorit.items():
    if nama == "Ayu":
        continue
    bersama = sum(1 for kode in lain if kode in asal)
    if bersama == 0:
        continue
    bobot = bersama / (len(asal) + len(lain) - bersama)
    for kode in lain:
        if kode not in asal:
            skor[kode] = skor.get(kode, 0) + bobot
print(skor)  # {'D': 0.6666666666666666}
```

```javascript
const favorit = new Map([
  ["Ayu", new Set(["A", "B"])],
  ["Bima", new Set(["A", "B", "D"])],
  ["Citra", new Set(["C", "D"])],
]);
const asal = favorit.get("Ayu") ?? new Set();
const skor = new Map();
for (const [nama, lain] of favorit) {
  if (nama === "Ayu") continue;
  let bersama = 0;
  for (const kode of lain) {
    if (asal.has(kode)) bersama++;
  }
  if (bersama === 0) continue;
  const bobot = bersama / (asal.size + lain.size - bersama);
  for (const kode of lain) {
    if (!asal.has(kode)) skor.set(kode, (skor.get(kode) ?? 0) + bobot);
  }
}
console.log(Object.fromEntries(skor)); // { D: 0.6666666666666666 }
```

```typescript
const favorit = new Map<string, Set<string>>([
  ["Ayu", new Set(["A", "B"])],
  ["Bima", new Set(["A", "B", "D"])],
  ["Citra", new Set(["C", "D"])],
]);
const asal = favorit.get("Ayu") ?? new Set<string>();
const skor = new Map<string, number>();
for (const [nama, lain] of favorit) {
  if (nama === "Ayu") continue;
  let bersama = 0;
  for (const kode of lain) {
    if (asal.has(kode)) bersama++;
  }
  if (bersama === 0) continue;
  const bobot = bersama / (asal.size + lain.size - bersama);
  for (const kode of lain) {
    if (!asal.has(kode)) skor.set(kode, (skor.get(kode) ?? 0) + bobot);
  }
}
console.log(Object.fromEntries(skor)); // { D: 0.6666666666666666 }
```

</div>

Di Python, `&` pada set adalah irisan, `|` gabungan dan `-` selisih. Di sini kita menghitung ukuran gabungan tanpa membuat set baru: jumlahkan kedua ukuran lalu kurangi banyaknya favorit bersama agar tak dihitung dua kali. Melewati pengguna tanpa irisan mencegah rekomendasi berskor nol dan pembagian `0 / 0` jika kedua set kosong.

Untuk satu pengguna sasaran, dengan u pengguna dan f entri favorit yang diperiksa, waktu rata-rata O(u + f) dan ruang tambahan O(c) untuk c kandidat berskor. Kita mengasumsikan akses set dan map rata-rata konstan. Pada data besar, gunakan indeks balik menu ke pengguna untuk mempersempit tetangga sebelum membandingkan favorit.

### 18.5 Hubungannya dengan aplikasi AI

Untuk asisten tanya jawab dokumen, ganti menu dengan potongan teks. **Embedding** merepresentasikan teks sebagai deretan angka agar kita bisa memperkirakan kemiripan, bukan menjamin kebenaran isinya. Cari kandidat dari dokumen yang boleh dibaca pengguna dengan kemiripan vektor atau indeks kata. Urutkan, hapus duplikat, dan pilih yang muat di anggaran konteks. Kirim teks beserta ID sumber ke model. Ini gambaran *retrieval-augmented generation* (RAG).

Jika jawaban keliru, cek dahulu apakah potongan yang benar ada di kandidat. Kalau tidak, memperbaiki instruksi model saja tidak memperbaiki tahap pencarian. Pisahkan pengujian pencarian dan pengujian jawaban.

<details>
<summary>Apakah kandidat yang relevan tetapi tidak boleh dibaca pengguna bisa dikirim ke model untuk disaring?</summary>

Jangan. Batasi akses di sumber atau tahap pengambilan, sebelum dokumen masuk ke konteks model. Uji dengan dua akun contoh yang hak bacanya berbeda. Periksa ID sumber yang terambil, bukan hanya jawaban akhir.

</details>

## Sesi 3: Navigasi

Kamu ingin memesan dari toko A ke rumah D. Jalur langsung terlihat pendek di layar, tetapi sedang macet. Peta perlu membedakan jumlah ruas, waktu berkendara, dan waktu menunggu pesanan.

### 18.6 Dekat belum tentu cepat

Toko A berjarak satu ruas dari rumah D, tetapi ruas itu macet 9 menit. A → B → C → D membutuhkan `2 + 2 + 1 = 5` menit. [BFS](11-graph.md) menang untuk jumlah ruas; Dijkstra menang untuk menit nonnegatif. Simpan pendahulu tiap titik agar garis rute bisa digambar, bukan hanya angka 5.

Jika pesanan butuh 8 menit disiapkan lalu 5 menit diantar, estimasinya 13 menit tanpa waktu tunggu lain. Jangan menampilkan durasi jalan sebagai total waktu pesanan. Ketika jalan ditutup, hitung ulang dengan hubungan yang masih tersedia.

### 18.7 Gabungkan estimasi tanpa menghitung ganda

```text
Restoran   0 ────────── 8 siap
Kurir      0 ──── 5 tiba di toko
Antar                   8 ───── 13 tiba di rumah
```

Kalau kurir menuju toko sambil makanan dimasak, kedua durasi itu **tumpang tindih**. Ukur keduanya dari menit nol. Waktu berangkat adalah yang lebih lambat dari dua pekerjaan, bukan jumlah keduanya.

<div data-code-group>

```python
def estimasi(siap, kurir_tiba, langsung, lewat_halte):
    rute = [t for t in (langsung, lewat_halte) if t is not None]
    if not rute:
        return None
    return max(siap, kurir_tiba) + min(rute)

print(estimasi(8, 5, 9, 5))     # 13
print(estimasi(8, 12, 9, 5))    # 17
print(estimasi(8, 5, 9, None))  # 17
print(estimasi(8, 5, None, None))  # None
```

```javascript
function estimasi(siap, kurirTiba, langsung, lewatHalte) {
  const rute = [langsung, lewatHalte].filter(t => t !== null);
  if (rute.length === 0) return null;
  return Math.max(siap, kurirTiba) + Math.min(...rute);
}

console.log(estimasi(8, 5, 9, 5));       // 13
console.log(estimasi(8, 12, 9, 5));      // 17
console.log(estimasi(8, 5, 9, null));    // 17
console.log(estimasi(8, 5, null, null)); // null
```

```typescript
function estimasi(
  siap: number, kurirTiba: number,
  langsung: number | null, lewatHalte: number | null,
): number | null {
  const rute = [langsung, lewatHalte].filter((t): t is number => t !== null);
  if (rute.length === 0) return null;
  return Math.max(siap, kurirTiba) + Math.min(...rute);
}

console.log(estimasi(8, 5, 9, 5));       // 13
console.log(estimasi(8, 12, 9, 5));      // 17
console.log(estimasi(8, 5, 9, null));    // 17
console.log(estimasi(8, 5, null, null)); // null
```

</div>

`None` atau `null` berarti rute tidak tersedia. Jangan menyaring berdasarkan benar atau salah saja karena nol menit sah. `t is number` memberi tahu TypeScript bahwa hasil saringan hanya berisi angka.

Kode ini menggabungkan durasi nonnegatif dari dua rute yang sudah dihitung. Waktu dan ruangnya O(1) untuk dua pilihan tetap, **di luar** biaya mencari rute. Durasi perjalanan dianggap tidak berubah menurut jam berangkat.

<details>
<summary>Jika keduanya ditutup, mengapa tidak mengembalikan waktu memasak saja?</summary>

Pelanggan menunggu sampai pesanan tiba di rumah. Waktu memasak hanya satu bagian. Kembalikan “rute tidak tersedia” dan jangan menjanjikan jam kedatangan yang tidak mungkin dipenuhi.

</details>

## Sesi 4: Jejaring sosial

Nama Deni muncul dari dua jalur pertemanan. Kita ingin satu kartu profil dengan dua teman bersama, bukan dua kartu yang sama.

### 18.8 Teman dari teman

Ayu berteman dengan Bima dan Citra. Keduanya berteman dengan Deni. Jelajahi dua lapis dengan BFS; keluarkan Ayu dan teman langsung. Deni ditemui dua kali, tapi seharusnya muncul satu kali dengan label “2 teman bersama”. Gunakan map kandidat ke set teman penghubung. Terapkan blokir dan aturan privasi sebelum menampilkan hasil.

Pola ini juga bisa dipakai untuk melihat dependensi tidak langsung suatu paket kode. Bedanya, hubungan “membutuhkan” punya arah, sementara contoh pertemanan tadi dua arah.

<div data-code-group>

```python
teman = {
    "Ayu": {"Bima", "Citra"}, "Bima": {"Ayu", "Deni"},
    "Citra": {"Ayu", "Deni", "Eka"}, "Deni": {"Bima", "Citra"},
    "Eka": {"Citra"},
}

def saran(orang, dikecualikan):
    abaikan = teman[orang] | {orang} | dikecualikan
    lewat = {}
    for penghubung in teman[orang]:
        if penghubung in dikecualikan:
            continue
        for kandidat in teman[penghubung]:
            if kandidat not in abaikan:
                lewat.setdefault(kandidat, set()).add(penghubung)
    return sorted(lewat, key=lambda nama: (-len(lewat[nama]), nama))

print(saran("Ayu", set()))       # ['Deni', 'Eka']
print(saran("Ayu", {"Deni"}))    # ['Eka']
```

```javascript
const teman = {
  Ayu: new Set(["Bima", "Citra"]), Bima: new Set(["Ayu", "Deni"]),
  Citra: new Set(["Ayu", "Deni", "Eka"]), Deni: new Set(["Bima", "Citra"]),
  Eka: new Set(["Citra"]),
};

function saran(orang, dikecualikan) {
  const abaikan = new Set([orang, ...teman[orang], ...dikecualikan]);
  const lewat = new Map();
  for (const penghubung of teman[orang]) {
    if (dikecualikan.has(penghubung)) continue;
    for (const kandidat of teman[penghubung]) {
      if (abaikan.has(kandidat)) continue;
      const jalur = lewat.get(kandidat) ?? new Set();
      jalur.add(penghubung);
      lewat.set(kandidat, jalur);
    }
  }
  return [...lewat.entries()]
    .sort(([a, x], [b, y]) => y.size - x.size || (a < b ? -1 : a > b ? 1 : 0))
    .map(([nama]) => nama);
}

console.log(saran("Ayu", new Set()));         // ['Deni', 'Eka']
console.log(saran("Ayu", new Set(["Deni"]))); // ['Eka']
```

```typescript
const teman: Record<string, Set<string>> = {
  Ayu: new Set(["Bima", "Citra"]), Bima: new Set(["Ayu", "Deni"]),
  Citra: new Set(["Ayu", "Deni", "Eka"]), Deni: new Set(["Bima", "Citra"]),
  Eka: new Set(["Citra"]),
};

function saran(orang: string, dikecualikan: Set<string>): string[] {
  const abaikan = new Set([orang, ...teman[orang], ...dikecualikan]);
  const lewat = new Map<string, Set<string>>();
  for (const penghubung of teman[orang]) {
    if (dikecualikan.has(penghubung)) continue;
    for (const kandidat of teman[penghubung]) {
      if (abaikan.has(kandidat)) continue;
      const jalur = lewat.get(kandidat) ?? new Set<string>();
      jalur.add(penghubung);
      lewat.set(kandidat, jalur);
    }
  }
  return [...lewat.entries()]
    .sort(([a, x], [b, y]) => y.size - x.size || (a < b ? -1 : a > b ? 1 : 0))
    .map(([nama]) => nama);
}

console.log(saran("Ayu", new Set()));         // ['Deni', 'Eka']
console.log(saran("Ayu", new Set(["Deni"]))); // ['Eka']
```

</div>

Kita menganggap setiap nama unik, memakai huruf ASCII, dan punya daftar teman. Untuk produk nyata gunakan ID, bukan nama tampilan. Nama yang dikecualikan tidak boleh muncul sebagai kandidat **maupun** penghubung. Jika Bima dikecualikan, Deni dan Eka sama-sama punya satu penghubung dan diurutkan berdasarkan nama.

Misalkan e jumlah entri pertemanan yang dibaca di kedua lapis, b jumlah pengecualian, dan c jumlah kandidat. Dengan operasi hash rata-rata konstan dan [pengurutan](17-pola.md) yang efisien, waktu rata-rata O(b + e + c log(c + 1)) dan ruang tambahan hingga O(b + e) karena tiap hubungan kandidat–penghubung bisa disimpan.

### 18.9 Mengapa tidak langsung menandai Deni “sudah pernah dilihat”?

Untuk mengetahui bisa dijangkau atau tidak, satu kunjungan cukup. Untuk menjelaskan ada berapa penghubung berbeda, jalur kedua masih membawa informasi. Kunci map menjamin satu kartu per orang, sedangkan set di dalamnya menjamin satu suara per penghubung.

<details>
<summary>Jika Deni sudah berteman langsung dengan Ayu, apa yang perlu berubah?</summary>

Tambahkan hubungan di kedua arah. Karena Deni sekarang masuk himpunan `abaikan`, ia tidak disarankan lagi. Di produk nyata, daftar pengecualian juga perlu memperhitungkan pengaturan visibilitas kedua pihak.

</details>

## Sesi 5: Game & proyek

Sebuah karakter harus mendekati pemain tanpa menembus tembok. Papan hanya sembilan petak, jadi kita bisa memeriksa sendiri jalur yang dipilih komputer.

### 18.10 Bergerak satu petak per giliran

```text
M  .  #
#  .  #
.  .  P
```

M adalah musuh, P pemain, `#` tembok. Anggap hanya bisa bergerak atas, bawah, kiri, kanan. Setiap petak terbuka menjadi simpul. BFS menemukan jalur kanan, bawah, bawah, kanan: empat langkah. Jika lumpur berbiaya 4 dan lantai biasa 1, gunakan pencarian berbobot. Untuk banyak musuh menuju satu pemain di grid tak berarah berbobot sama, jalankan BFS **sekali dari pemain**, lalu tiap musuh memilih tetangga dengan jarak lebih kecil.

<div data-code-group>

```python
from collections import deque

peta = ["M.#", "#.#", "..P"]
pemain = (2, 2)
jarak = {pemain: 0}
antrean = deque([pemain])
while antrean:
    r, c = antrean.popleft()
    for y, x in [(r-1, c), (r+1, c), (r, c-1), (r, c+1)]:
        if not (0 <= y < len(peta) and 0 <= x < len(peta[y])):
            continue
        if peta[y][x] == "#" or (y, x) in jarak:
            continue
        jarak[y, x] = jarak[r, c] + 1
        antrean.append((y, x))
print(jarak.get((0, 0)))  # 4
```

```javascript
const peta = ["M.#", "#.#", "..P"];
const pemain = [2, 2];
const jarak = peta.map(baris => Array(baris.length).fill(null));
jarak[pemain[0]][pemain[1]] = 0;
const antrean = [pemain];
let depan = 0;
while (depan < antrean.length) {
  const [r, c] = antrean[depan++];
  const tetangga = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]];
  for (const [y, x] of tetangga) {
    if (y < 0 || y >= peta.length || x < 0 || x >= peta[y].length) continue;
    if (peta[y][x] === "#" || jarak[y][x] !== null) continue;
    jarak[y][x] = jarak[r][c] + 1;
    antrean.push([y, x]);
  }
}
console.log(jarak[0][0]); // 4
```

```typescript
type Petak = [baris: number, kolom: number];
const peta = ["M.#", "#.#", "..P"];
const pemain: Petak = [2, 2];
const jarak = peta.map(baris => new Array<number | null>(baris.length).fill(null));
jarak[pemain[0]][pemain[1]] = 0;
const antrean: Petak[] = [pemain];
let depan = 0;
while (depan < antrean.length) {
  const [r, c] = antrean[depan++];
  const langkah = jarak[r][c];
  if (langkah === null) throw new Error("Jarak belum tercatat");
  const tetangga: Petak[] = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]];
  for (const [y, x] of tetangga) {
    if (y < 0 || y >= peta.length || x < 0 || x >= peta[y].length) continue;
    if (peta[y][x] === "#" || jarak[y][x] !== null) continue;
    jarak[y][x] = langkah + 1;
    antrean.push([y, x]);
  }
}
console.log(jarak[0][0]); // 4
```

</div>

Catat jarak **sebelum** memasukkan petak ke [antrean](06-queue.md) agar setiap petak masuk paling banyak sekali. Python memakai `deque` dan pasangan koordinat sebagai kunci kamus. Di JavaScript dan TypeScript, dua array `[0, 0]` yang dibuat terpisah bukan kunci `Map` yang sama. Karena itu kita memakai tabel dua dimensi dan memajukan indeks `depan` alih-alih menggeser isi array antrean.

Untuk papan dengan n petak, waktu dan ruang tambahan terburuk O(n) karena setiap petak punya paling banyak empat tetangga. Tutup petak tengah dengan mengganti baris kedua menjadi `"###"`. Hasil `None` di Python atau `null` di JavaScript dan TypeScript berarti jalan terputus. Saat pemain berpindah atau tembok berubah, peta jarak lama perlu diperbarui.

### 18.11 Proyek penutup: satu fitur sampai bisa diuji

Kembali ke pencarian “kopi susu” di sesi 1. Gabungkan peringkat berdasarkan waktu dengan perkiraan perjalanan dari sesi 3. Tuliskan dulu perilaku yang diharapkan:

1. Toko yang tutup atau tidak punya rute tidak masuk kandidat.
2. D yang lebih laris boleh kalah dari A jika estimasi A lebih singkat.
3. Jika estimasi sama, pakai penjualan lalu ID agar urutan stabil.
4. Jika kandidat kosong, tampilkan keadaan kosong, bukan perkiraan nol menit.

<details>
<summary>Periksa hasil dengan data kecil</summary>

A butuh 8 menit menyiapkan makanan, kurir tiba pada menit 5 dan perjalanan 5 menit. Total A adalah 13. Untuk D, makanan siap pada menit 4, kurir tiba pada menit 6, perjalanan 9 menit. Total D adalah 15, jadi A menang. Jika jalan A tutup semua, D menang. Jika perjalanan D turun menjadi 7, estimasi seri 13 dan D menang karena penjualannya lebih tinggi.

Coba jelaskan fungsi setiap struktur: set untuk menyaring, map untuk membaca atribut, graph untuk rute, dan heap untuk mengambil beberapa kandidat. Jika kandidat hanya dua, mengurutkan langsung sudah cukup.

</details>
