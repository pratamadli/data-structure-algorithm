# Backtracking

## Sesi 1: Jadwal piket

Kamu menyusun jadwal piket pagi dan malam. Ayu bisa keduanya, Bima hanya pagi. Tiap orang maksimal satu kali. Kalau Ayu langsung mengambil pagi, siapa yang kebagian malam?

### 14.1 Berani membatalkan pilihan

Bayangkan mencoba kunci di sebuah lorong. Saat mentok, mundur ke pintu terakhir yang masih punya alternatif. **Backtracking** melakukan tiga hal: pilih, jelajahi, batalkan pilihan. Berbeda dengan greedy, keputusan yang kelihatan bagus sekarang boleh diubah nanti.

```text
Pagi
├─ Ayu
│  └─ Malam: Ayu sudah bertugas, Bima tidak bisa → buntu
└─ Bima
   └─ Malam: Ayu → lengkap
```

Kita tidak perlu menuntaskan semua jadwal untuk mengetahui bahwa Ayu tidak boleh muncul dua kali. Memotong cabang yang pasti gagal disebut **pruning**. Memotong hanya karena cabangnya terlihat kurang menjanjikan bisa menghilangkan jawaban yang benar.

### 14.2 Susun semua jadwal sah

<div data-code-group>

```python
boleh = {"pagi": ["Ayu", "Bima"], "malam": ["Ayu"]}
shift = ["pagi", "malam"]

def susun(i, jadwal, dipakai):
    if i == len(shift):
        yield jadwal.copy()
        return
    waktu = shift[i]
    for orang in boleh[waktu]:
        if orang in dipakai:
            continue
        jadwal[waktu] = orang
        dipakai.add(orang)
        yield from susun(i + 1, jadwal, dipakai)
        dipakai.remove(orang)
        del jadwal[waktu]

print(list(susun(0, {}, set())))  # [{'pagi': 'Bima', 'malam': 'Ayu'}]
```

```javascript
const boleh = { pagi: ["Ayu", "Bima"], malam: ["Ayu"] };
const shift = ["pagi", "malam"];

function* susun(i, jadwal, dipakai) {
  if (i === shift.length) {
    yield { ...jadwal };
    return;
  }
  const waktu = shift[i];
  for (const orang of boleh[waktu]) {
    if (dipakai.has(orang)) continue;
    jadwal[waktu] = orang;
    dipakai.add(orang);
    yield* susun(i + 1, jadwal, dipakai);
    dipakai.delete(orang);
    delete jadwal[waktu];
  }
}

console.log([...susun(0, {}, new Set())]); // [{ pagi: "Bima", malam: "Ayu" }]
```

```typescript
type Jadwal = Record<string, string>;
const boleh: Record<string, string[]> = { pagi: ["Ayu", "Bima"], malam: ["Ayu"] };
const shift = ["pagi", "malam"];

function* susun(i: number, jadwal: Jadwal, dipakai: Set<string>): Generator<Jadwal> {
  if (i === shift.length) {
    yield { ...jadwal };
    return;
  }
  const waktu = shift[i];
  for (const orang of boleh[waktu]) {
    if (dipakai.has(orang)) continue;
    jadwal[waktu] = orang;
    dipakai.add(orang);
    yield* susun(i + 1, jadwal, dipakai);
    dipakai.delete(orang);
    delete jadwal[waktu];
  }
}

console.log([...susun(0, {}, new Set<string>())]); // [{ pagi: "Bima", malam: "Ayu" }]
```

</div>

`yield from` di Python dan `yield*` di JavaScript atau TypeScript meneruskan hasil dari cabang lebih dalam. `jadwal.copy()` atau `{ ...jadwal }` memotret jadwal sebelum dibongkar. Tanpa salinan, semua hasil bisa menunjuk objek yang nantinya kosong. Dua baris terakhir membatalkan perubahan. Jika lupa menghapus Ayu dari `dipakai`, cabang Bima tidak pernah bisa memasangkan Ayu di malam hari.

**Trik praktis:** mulai dari shift yang kandidatnya paling sedikit. Malam cuma punya Ayu. Setelah itu, pagi pasti Bima. Urutan pencarian berubah tanpa mengubah aturan validitas.

<details>
<summary>Jika Bima juga bisa malam, berapa jadwal sah? Jika keduanya hanya bisa pagi?</summary>

Ada dua: Ayu–Bima dan Bima–Ayu. Jika tidak ada yang bisa malam, hasilnya kosong. Itu berbeda dari jadwal yang belum selesai dihitung. Di UI, bedakan “tidak ada pilihan yang cocok” dari indikator memuat.

</details>

## Sesi 2: Subset & urutan

Tim QA ingin menguji tiga fitur yang bisa dinyalakan atau dimatikan. Kemudian mereka ingin menguji urutan tiga langkah checkout. Yang satu menanyakan **mana yang dipilih**, yang lain **mana yang dilakukan dahulu**.

### 14.3 Kenali bentuk pilihan

| Pertanyaan | Pilihan per langkah | Banyak kemungkinan |
| --- | --- | --- |
| Fitur apa saja yang diaktifkan? | Ambil atau lewati tiap fitur | 2ⁿ subset |
| Dalam urutan apa semua tugas dijalankan? | Pilih salah satu yang belum dipakai | n! permutasi |

Untuk A, B, C ada 8 subset termasuk kosong. `{A,B}` sama dengan `{B,A}`. Untuk permutasi penuh ada `3 × 2 × 1 = 6` urutan, dan ABC berbeda dari BAC. Sepuluh tugas sudah punya 3.628.800 urutan. Menyalin setiap hasil juga memerlukan waktu. Jika hanya ingin satu jadwal, ambil jawaban pertama dengan `next(susun(0, {}, set()), None)` di Python atau `susun(0, {}, new Set()).next().value ?? null` di JavaScript dan TypeScript. Jika tak ada solusi, hasilnya `None` atau `null`.

### 14.4 Bangun cabang tanpa menggandakan hasil

```text
Mulai         []
Pilihan A     []                 [A]
Pilihan B     []    [B]          [A]    [A,B]
```

Cetak semua subset menurut ukurannya, lalu semua urutan **dua** fitur. Python menyediakan `itertools`. Di JavaScript dan TypeScript, generator `pilih` mencoba posisi berikutnya mulai dari `i + 1` untuk kombinasi. Untuk permutasi, mulai lagi dari nol tetapi lewati posisi yang sudah dipakai.

<div data-code-group>

```python
from itertools import combinations, permutations

fitur = ["A", "B", "C"]
for banyak in range(len(fitur) + 1):
    print(list(combinations(fitur, banyak)))
print(list(permutations(fitur, 2)))
```

```javascript
function* pilih(fitur, banyak, urutanPenting) {
  if (banyak > fitur.length) return;
  const pilihan = [];
  const dipakai = new Set();

  function* coba(awal) {
    if (pilihan.length === banyak) {
      yield [...pilihan];
      return;
    }
    const sisa = banyak - pilihan.length;
    for (let i = awal; i < fitur.length; i++) {
      if (!urutanPenting && fitur.length - i < sisa) break;
      if (dipakai.has(i)) continue;
      pilihan.push(fitur[i]);
      dipakai.add(i);
      yield* coba(urutanPenting ? 0 : i + 1);
      dipakai.delete(i);
      pilihan.pop();
    }
  }

  yield* coba(0);
}

const fitur = ["A", "B", "C"];
for (let banyak = 0; banyak <= fitur.length; banyak++) {
  console.log([...pilih(fitur, banyak, false)]);
}
console.log([...pilih(fitur, 2, true)]);
```

```typescript
function* pilih(fitur: string[], banyak: number, urutanPenting: boolean): Generator<string[]> {
  if (banyak > fitur.length) return;
  const pilihan: string[] = [];
  const dipakai = new Set<number>();

  function* coba(awal: number): Generator<string[]> {
    if (pilihan.length === banyak) {
      yield [...pilihan];
      return;
    }
    const sisa = banyak - pilihan.length;
    for (let i = awal; i < fitur.length; i++) {
      if (!urutanPenting && fitur.length - i < sisa) break;
      if (dipakai.has(i)) continue;
      pilihan.push(fitur[i]);
      dipakai.add(i);
      yield* coba(urutanPenting ? 0 : i + 1);
      dipakai.delete(i);
      pilihan.pop();
    }
  }

  yield* coba(0);
}

const fitur = ["A", "B", "C"];
for (let banyak = 0; banyak <= fitur.length; banyak++) {
  console.log([...pilih(fitur, banyak, false)]);
}
console.log([...pilih(fitur, 2, true)]);
```

</div>

Untuk memilih dua fitur, `combinations` atau `pilih(fitur, 2, false)` menghasilkan AB, AC, BC. Cabang yang diawali C bisa dipangkas: tidak ada lagi fitur setelah C untuk melengkapi pasangan. Untuk `permutations` atau `pilih(fitur, 2, true)`, urutannya AB, AC, BA, BC, CA, CB. Posisi input dianggap berbeda. Bila nama yang sama muncul dua kali, validasi dulu apakah itu sengaja.

Python menampilkan setiap pilihan sebagai tuple, JavaScript dan TypeScript sebagai array. Menyalin semua subset membutuhkan waktu O(n × 2ⁿ) dan menyalin semua permutasi penuh O(n × n!). `list(...)` atau `[...generator]` menampung semua hasil panggilan itu di memori, jadi pakai hanya pada contoh kecil. Kedalaman rekursi generator JavaScript dan TypeScript bisa mencapai n.

<details>
<summary>Dengan 20 sakelar fitur, apakah menjalankan seluruh kombinasi selama satu detik per tes masih masuk akal?</summary>

Ada 1.048.576 kombinasi atau sekitar 12,1 hari jika berurutan. Singkirkan kombinasi yang mustahil lebih awal. Untuk tes rutin, pilih kelompok berisiko tinggi dan uji interaksi berpasangan, sambil menyadari bahwa pengujian ini tidak mencakup semua interaksi tiga fitur.

</details>

## Sesi 3: Saring kandidat

Ada 81 petak Sudoku. Kamu tidak harus mencoba sembilan angka pada setiap petak. Mulailah dari aturan yang membuat banyak pilihan langsung gugur.

### 14.5 Mengapa ada N-Queens dan Sudoku di silabus?

**N-Queens** melatih cara mengecek aturan dengan murah. Taruh satu ratu per baris. Simpan kolom `c` serta diagonal `r - c` dan `r + c` yang sudah terpakai dalam tiga set. Ratu di `(1, 2)` menghalangi `(2, 3)` karena selisih keduanya -1. Tidak perlu menelusuri seluruh papan setiap mencoba petak.

**Sudoku** melatih pemilihan cabang. Untuk setiap petak kosong, coret angka yang sudah ada di baris, kolom, atau kotak 3 × 3. Pilih petak dengan kandidat paling sedikit. Nol kandidat berarti mundur; satu kandidat berarti pilihan terpaksa; lebih dari satu berarti coba bergantian. Papan lengkap harus tetap memenuhi aturan awal.

Padanannya di tempat kerja: ruang, jam, dan orang adalah sumber daya yang tak boleh bentrok. Untuk jadwal besar dengan banyak aturan dan target optimasi, gunakan pemecah kendala yang teruji. Backtracking membantu memahami kenapa tambahan satu aturan bisa membuat pencarian lebih cepat atau justru buntu.

### 14.6 Satu langkah di dalam pemecah Sudoku

<div data-code-group>

```python
def kandidat(baris, kolom, kotak):
    semua = set(range(1, 10))
    return semua.difference(baris, kolom, kotak)

print(kandidat([1, 2, 3], [4, 5, 6], [7, 8]))     # {9}
print(kandidat([1, 2, 3], [4, 5, 6], [7, 8, 9]))  # set()
```

```javascript
function kandidat(baris, kolom, kotak) {
  const semua = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  for (const daftar of [baris, kolom, kotak]) {
    for (const angka of daftar) semua.delete(angka);
  }
  return semua;
}

console.log(kandidat([1, 2, 3], [4, 5, 6], [7, 8]));    // Set {9}
console.log(kandidat([1, 2, 3], [4, 5, 6], [7, 8, 9])); // Set kosong
```

```typescript
function kandidat(baris: number[], kolom: number[], kotak: number[]): Set<number> {
  const semua = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  for (const daftar of [baris, kolom, kotak]) {
    for (const angka of daftar) semua.delete(angka);
  }
  return semua;
}

console.log(kandidat([1, 2, 3], [4, 5, 6], [7, 8]));    // Set {9}
console.log(kandidat([1, 2, 3], [4, 5, 6], [7, 8, 9])); // Set kosong
```

</div>

`difference` di Python membuat himpunan baru. Di JavaScript dan TypeScript, `delete` mencoret angka dari `Set` lokal. Mencoret angka yang sudah tidak ada tidak mengubah hasil. Pada papan 9 × 9, banyak angka yang perlu diperiksa dibatasi ukuran papan.

Ini fungsi penyaring, belum pemecah seluruh papan. Isi kandidat sementara, perbarui pilihan petak lain, lalu panggil kembali proses pemilihan. Jika tidak ada petak kosong, periksa aturan dan simpan solusi. Jika ada petak tanpa kandidat, kembalikan keadaan **semua** bagian yang tadi berubah. Proses yang sama terjadi saat memesan ruang rapat dan kemudian membatalkannya.

Pada penjadwalan, ganti angka 1–9 dengan jam yang tersedia. Baris adalah jadwal orang pertama, kolom jadwal orang kedua, dan kotak adalah jadwal ruangan. Selisih himpunan menghasilkan slot yang belum terpakai oleh siapa pun.

<details>
<summary>Pendalaman: selesaikan Sudoku mini 4 × 4 dengan pilih, coba, batalkan</summary>

Aturannya sama, tetapi kita hanya memakai angka 1 sampai 4 dan kotak 2 × 2. Angka 0 menandakan petak kosong. Contoh ini mengasumsikan petunjuk awal sudah sah dan mencari satu solusi, bukan memeriksa keunikan solusi.

<div data-code-group>

```python
def selesaikan(papan):
    pilihan = None
    for r in range(4):
        for c in range(4):
            if papan[r][c]:
                continue
            y, x = r - r % 2, c - c % 2
            kotak = {papan[i][j] for i in (y, y+1) for j in (x, x+1)}
            kolom = {baris[c] for baris in papan}
            boleh = {1, 2, 3, 4}.difference(papan[r], kolom, kotak)
            if not boleh:
                return False
            if pilihan is None or len(boleh) < len(pilihan[2]):
                pilihan = (r, c, boleh)
    if pilihan is None:
        return True
    r, c, boleh = pilihan
    for angka in sorted(boleh):
        papan[r][c] = angka
        if selesaikan(papan):
            return True
        papan[r][c] = 0
    return False

papan = [[1, 0, 0, 4], [0, 4, 1, 0], [2, 0, 4, 0], [0, 3, 0, 1]]
if selesaikan(papan):
    for baris in papan:
        print(baris)
else:
    print("Tidak ada solusi")
```

```javascript
function selesaikan(papan) {
  let pilihan = null;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (papan[r][c] !== 0) continue;
      const y = r - r % 2, x = c - c % 2;
      const kotak = [papan[y][x], papan[y][x + 1],
                     papan[y + 1][x], papan[y + 1][x + 1]];
      const kolom = papan.map(baris => baris[c]);
      const dipakai = new Set([...papan[r], ...kolom, ...kotak]);
      const boleh = [1, 2, 3, 4].filter(angka => !dipakai.has(angka));
      if (boleh.length === 0) return false;
      if (pilihan === null || boleh.length < pilihan.boleh.length) {
        pilihan = { r, c, boleh };
      }
    }
  }
  if (pilihan === null) return true;
  const { r, c, boleh } = pilihan;
  for (const angka of boleh) {
    papan[r][c] = angka;
    if (selesaikan(papan)) return true;
    papan[r][c] = 0;
  }
  return false;
}

const papan = [[1, 0, 0, 4], [0, 4, 1, 0], [2, 0, 4, 0], [0, 3, 0, 1]];
if (selesaikan(papan)) {
  for (const baris of papan) console.log(baris);
} else {
  console.log("Tidak ada solusi");
}
```

```typescript
type Pilihan = { r: number; c: number; boleh: number[] };

function selesaikan(papan: number[][]): boolean {
  let pilihan: Pilihan | null = null;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (papan[r][c] !== 0) continue;
      const y = r - r % 2, x = c - c % 2;
      const kotak = [papan[y][x], papan[y][x + 1],
                     papan[y + 1][x], papan[y + 1][x + 1]];
      const kolom = papan.map(baris => baris[c]);
      const dipakai = new Set([...papan[r], ...kolom, ...kotak]);
      const boleh = [1, 2, 3, 4].filter(angka => !dipakai.has(angka));
      if (boleh.length === 0) return false;
      if (pilihan === null || boleh.length < pilihan.boleh.length) {
        pilihan = { r, c, boleh };
      }
    }
  }
  if (pilihan === null) return true;
  const { r, c, boleh } = pilihan;
  for (const angka of boleh) {
    papan[r][c] = angka;
    if (selesaikan(papan)) return true;
    papan[r][c] = 0;
  }
  return false;
}

const papan = [[1, 0, 0, 4], [0, 4, 1, 0], [2, 0, 4, 0], [0, 3, 0, 1]];
if (selesaikan(papan)) {
  for (const baris of papan) console.log(baris);
} else {
  console.log("Tidak ada solusi");
}
```

</div>

Baris `papan[r][c] = 0` sama perannya dengan menghapus nama dari jadwal sementara di sesi 1. Saat cabang berhasil, fungsi langsung kembali agar solusi tetap ada di papan. `sorted` di Python dan `filter` pada daftar `[1, 2, 3, 4]` di JavaScript dan TypeScript membuat urutan percobaan sama. Untuk k petak kosong, kedalaman pencarian paling banyak k langkah, dengan paling banyak empat pilihan per langkah sebelum pemangkasan.

</details>

<details>
<summary>Satu cabang gagal. Apakah seluruh jadwal pasti mustahil?</summary>

Jika satu cabang buntu, batalkan pilihan terakhir dan coba kandidat berikutnya. Seluruh masalah baru dinyatakan tidak punya solusi setelah semua cabang yang mungkin habis dicoba. Berhenti karena batas waktu bukan bukti tidak ada solusi.

</details>
