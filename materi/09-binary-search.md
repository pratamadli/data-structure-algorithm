# Binary search

## Sesi 1: Bagi dua

Sebuah log berisi waktu kejadian yang sudah terurut. Kamu perlu memastikan apakah ada kejadian tepat di detik 40. Berapa banyak waktu yang benar-benar perlu diperiksa?

### 9.1 Seperti menebak harga dengan petunjuk

Kalau tebakanmu terlalu besar, semua angka yang lebih besar ikut gugur. **Binary search** memeriksa tengah supaya kira-kira separuh kandidat gugur pada tiap langkah. Untuk mencari angka persis di sini, data harus sudah terurut dari kecil ke besar. Nilai yang sama boleh berulang.

```text
Indeks    0    1    2    3    4    5    6
Detik     5   12   18   31   40   55   70
```

Pencarian linear dari kiri membaca lima angka sampai menemukan 40. Coba mulai di 31. Karena semua nilai di kirinya paling besar 31, kita bisa mencoret **empat** angka sekaligus. Seandainya 40 terselip di kiri 31, langkah ini justru membuang jawaban.

### 9.2 Versi klasik: cari nomor persis

Gunakan rentang **setengah terbuka** `[low, high)`. `low` ikut, `high` tidak. Awalnya `low = 0` dan `high = n`, jumlah elemen. Jadi angka 7 boleh menjadi batas kanan, tetapi bukan indeks yang boleh dibaca. `mid` adalah indeks tengah, dibulatkan ke bawah.

| Kandidat | `mid` | `data[mid]` | Keputusan untuk target 40 |
| --- | --- | --- | --- |
| `[0, 7)` | 3 | 31 | Terlalu kecil. Mulai lagi di `low = 4`. |
| `[4, 7)` | 5 | 55 | Terlalu besar. Berhenti sebelum `high = 5`. |
| `[4, 5)` | 4 | 40 | Kembalikan indeks 4, bukan angka 40. |

<div data-code-group>

```python
def cari(data, target):
    low, high = 0, len(data)
    while low < high:
        mid = (low + high) // 2
        if data[mid] == target:
            return mid
        if data[mid] < target:
            low = mid + 1
        else:
            high = mid
    return None

waktu = [5, 12, 18, 31, 40, 55, 70]
print(cari(waktu, 40))  # 4
print(cari(waktu, 42))  # None
print(cari([], 40), cari([40], 41))  # None None
```

```javascript
function cari(data, target) {
  let low = 0, high = data.length;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (data[mid] === target) return mid;
    if (data[mid] < target) low = mid + 1;
    else high = mid;
  }
  return null;
}

const waktu = [5, 12, 18, 31, 40, 55, 70];
console.log(cari(waktu, 40)); // 4
console.log(cari(waktu, 42)); // null
console.log(cari([], 40), cari([40], 41)); // null null
```

```typescript
function cari(data: number[], target: number): number | null {
  let low = 0, high = data.length;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (data[mid] === target) return mid;
    if (data[mid] < target) low = mid + 1;
    else high = mid;
  }
  return null;
}

const waktu = [5, 12, 18, 31, 40, 55, 70];
console.log(cari(waktu, 40)); // 4
console.log(cari(waktu, 42)); // null
console.log(cari([], 40), cari([40], 41)); // null null
```

</div>

Kalau target ada, `cari` mengembalikan **salah satu** indeks yang cocok. Kalau rentang habis, hasilnya `None` di Python atau `null` di JavaScript dan TypeScript. Jangan menguji keberhasilan hanya dengan nilai benar atau salah: indeks 0 juga sah.

Tiap langkah yang belum berhasil memperkecil `high - low`. Dengan akses indeks dan perbandingan O(1), waktu terburuknya O(log n), sekitar 20 pemeriksaan tengah untuk sejuta elemen. Ruang kerja O(1) karena kita hanya mengubah indeks, bukan menyalin potongan array.

**Kalau batas kanan ikut dihitung?** Kedua aturan berikut benar untuk pencarian persis. Pilih satu baris utuh. Di bab ini kita memakai baris pertama.

| Kandidat | `high` awal | Lanjut selama | Terlalu kecil | Terlalu besar |
| --- | --- | --- | --- | --- |
| `[low, high)` | `n` | `low < high` | `low = mid + 1` | `high = mid` |
| `[low, high]` | `n - 1` | `low <= high` | `low = mid + 1` | `high = mid - 1` |

Mencampur keduanya bisa membuat kita meleset satu posisi (*off-by-one*). Saat membaca 55 di indeks 5, menetapkan `high = 4` pada versi setengah terbuka menyisakan `[4, 4)`. Kita melewatkan 40!

<details>
<summary>Kenapa tidak cukup menulis low = mid?</summary>

Uji `[40]` dengan target 41. `low = 0`, `high = 1`, `mid = 0`. Kalau `low` diisi 0 lagi, tidak ada yang berubah. Dengan `mid + 1`, rentang menjadi `[1, 1)` dan perulangan berhenti. Pada data kosong, rentang sudah kosong sejak awal.

</details>

## Sesi 2: Dua batas

Video berhenti di detik ke-42. Ada ribuan baris subtitle dengan waktu mulai terurut. Bagaimana menemukan baris terakhir yang sudah dimulai tanpa membaca dari awal?

### 9.3 Cari yang terakhir sudah mulai

Kita tahu `cari(waktu, 42)` gagal. Sekarang pertanyaannya berbeda: **kapan baris berikutnya baru akan dimulai?** Cari posisi pertama dengan waktu mulai yang lebih besar dari 42. Posisi itu disebut *upper bound*. Mundur satu posisi untuk menemukan baris terakhir yang sudah mulai.

```text
Waktu mulai    5   12   18   31   40   55   70
[0, 7)    31 sudah mulai  → low = 4
[4, 7)    55 belum mulai  → high = 5
[4, 5)    40 sudah mulai  → low = 5
[5, 5)    batas = 5       → lihat indeks 4, detik 40
```

Ikuti simulasi **Subtitle pada detik 42**. Periksa juga waktu berakhir sebelum menampilkan teks; mungkin layar seharusnya kosong. Contoh ini menganggap subtitle tidak tumpang tindih dan hanya mengembalikan waktu mulai kandidat.

<div data-code-group>

```python
from bisect import bisect_right

def mulai_terakhir(mulai, detik):
    i = bisect_right(mulai, detik) - 1
    return mulai[i] if i >= 0 else None

mulai = [5, 12, 18, 31, 40, 55, 70]
print(mulai_terakhir(mulai, 42))  # 40
print(mulai_terakhir(mulai, 40))  # 40
print(mulai_terakhir(mulai, 4))  # None
```

```javascript
function mulaiTerakhir(mulai, detik) {
  let low = 0, high = mulai.length;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (mulai[mid] <= detik) low = mid + 1;
    else high = mid;
  }
  return low > 0 ? mulai[low - 1] : null;
}

const mulai = [5, 12, 18, 31, 40, 55, 70];
console.log(mulaiTerakhir(mulai, 42)); // 40
console.log(mulaiTerakhir(mulai, 40)); // 40
console.log(mulaiTerakhir(mulai, 4)); // null
```

```typescript
function mulaiTerakhir(mulai: number[], detik: number): number | null {
  let low = 0, high = mulai.length;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (mulai[mid] <= detik) low = mid + 1;
    else high = mid;
  }
  return low > 0 ? mulai[low - 1] : null;
}

const mulai = [5, 12, 18, 31, 40, 55, 70];
console.log(mulaiTerakhir(mulai, 42)); // 40
console.log(mulaiTerakhir(mulai, 40)); // 40
console.log(mulaiTerakhir(mulai, 4)); // null
```

</div>

Pada detik 40, baris yang mulai tepat sekarang **ikut**. Itu sebabnya kita melewati nilai yang sama. Sebelum detik 5, batasnya 0. Jangan langsung mundur dan membaca indeks `-1`: di Python itu justru mengambil elemen terakhir.

### 9.4 Jika nilainya kembar, cari batas

Di katalog terurut `[1, 2, 2, 2, 4, 5]`, harga dinyatakan dalam ribuan rupiah. Untuk harga 2, `cari` langsung menemukan indeks 3. Apakah cuma ada satu produk? Coba letakkan dua garis di sela angka.

```text
Indeks     0     1   2   3     4   5
Harga      1  |  2   2   2  |  4   5
              ↑             ↑
           lower = 1     upper = 4
```

- **Lower bound** adalah posisi pertama dengan nilai `>= target`. Lewati hanya nilai yang lebih kecil.
- **Upper bound** adalah posisi pertama dengan nilai `> target`. Lewati juga nilai yang sama.
- Jika tidak ada nilai yang memenuhi syarat, batasnya `n`. Itu posisi sisip setelah elemen terakhir, bukan indeks untuk membaca data.

Semua kecocokan ada di `[lower, upper)`. Jumlahnya `count = upper - lower`. **Hanya kalau `lower < upper`**, indeks pertama (*first occurrence*) adalah `lower` dan indeks terakhir (*last occurrence*) adalah `upper - 1`. Kalau kedua batas sama, jumlahnya nol dan kedua indeksnya `None` atau `null`.

<div data-lab="bounds"></div>

**Telusuri dua pencarian.** Keduanya mulai di `[0, 6)`. Ketika menemukan angka 2 di indeks 3, perhatikan perbedaan keputusan:

| Batas | Urutan `mid` | Rentang setelah tiap pemeriksaan |
| --- | --- | --- |
| `lower` | 3 → 1 → 0 | `[0, 3)` → `[0, 1)` → `[1, 1)` |
| `upper` | 3 → 5 → 4 | `[4, 6)` → `[4, 5)` → `[4, 4)` |

**Versi manual.** `kanan` memilih batas yang dicari. Saat `high = mid`, kita berhenti memeriksa elemen itu, tetapi posisinya tetap mungkin menjadi jawaban. Begitu `low` bertemu `high`, kembalikan posisinya, bukan isi array.

<div data-code-group>

```python
def batas(data, target, kanan=False):
    low, high = 0, len(data)
    while low < high:
        mid = (low + high) // 2
        lewati = data[mid] <= target if kanan else data[mid] < target
        if lewati:
            low = mid + 1
        else:
            high = mid
    return low

def kemunculan(data, target):
    lower = batas(data, target)
    upper = batas(data, target, kanan=True)
    first = lower if lower < upper else None
    last = upper - 1 if lower < upper else None
    return lower, upper, first, last, upper - lower

harga = [1, 2, 2, 2, 4, 5]
print(kemunculan(harga, 2))  # (1, 4, 1, 3, 3)
print(kemunculan(harga, 3))  # (4, 4, None, None, 0)
print(kemunculan([], 2))  # (0, 0, None, None, 0)
print(kemunculan([2, 2, 2], 2))  # (0, 3, 0, 2, 3)
```

```javascript
function batas(data, target, kanan = false) {
  let low = 0, high = data.length;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    const lewati = kanan ? data[mid] <= target : data[mid] < target;
    if (lewati) low = mid + 1;
    else high = mid;
  }
  return low;
}

function kemunculan(data, target) {
  const lower = batas(data, target);
  const upper = batas(data, target, true);
  const first = lower < upper ? lower : null;
  const last = lower < upper ? upper - 1 : null;
  return [lower, upper, first, last, upper - lower];
}

const harga = [1, 2, 2, 2, 4, 5];
console.log(kemunculan(harga, 2)); // [1, 4, 1, 3, 3]
console.log(kemunculan(harga, 3)); // [4, 4, null, null, 0]
console.log(kemunculan([], 2)); // [0, 0, null, null, 0]
console.log(kemunculan([2, 2, 2], 2)); // [0, 3, 0, 2, 3]
```

```typescript
function batas(data: number[], target: number, kanan = false): number {
  let low = 0, high = data.length;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    const lewati = kanan ? data[mid] <= target : data[mid] < target;
    if (lewati) low = mid + 1;
    else high = mid;
  }
  return low;
}

type Hasil = [number, number, number | null, number | null, number];

function kemunculan(data: number[], target: number): Hasil {
  const lower = batas(data, target);
  const upper = batas(data, target, true);
  const first = lower < upper ? lower : null;
  const last = lower < upper ? upper - 1 : null;
  return [lower, upper, first, last, upper - lower];
}

const harga = [1, 2, 2, 2, 4, 5];
console.log(kemunculan(harga, 2)); // [1, 4, 1, 3, 3]
console.log(kemunculan(harga, 3)); // [4, 4, null, null, 0]
console.log(kemunculan([], 2)); // [0, 0, null, null, 0]
console.log(kemunculan([2, 2, 2], 2)); // [0, 3, 0, 2, 3]
```

</div>

Urutan hasilnya `lower, upper, first, last, count`. Untuk target 3, posisi sisipnya 4, tetapi produk di indeks 4 berharga **4**, bukan 3. Untuk target 6, kedua batas bernilai 6. Keduanya sama-sama tidak punya kecocokan. Dua pencarian tetap O(log n) waktu dan O(1) ruang kerja, bahkan ketika semua harga sama.

**Versi bawaan untuk memeriksa kedua batas.** Di Python, `bisect_left` dan `bisect_right` sudah memakai pencarian biner. Di JS/TS, `Array` tidak punya padanan langsung. `findIndex` mudah dipakai sebagai pembanding, tetapi membaca dari kiri dan bisa memakan O(n) waktu. Ubah nilai gagal `-1` menjadi panjang array agar hasilnya tetap posisi sisip.

<div data-code-group>

```python
from bisect import bisect_left, bisect_right

def dua_batas(data, target):
    return bisect_left(data, target), bisect_right(data, target)

harga = [1, 2, 2, 2, 4, 5]
print(dua_batas(harga, 2))  # (1, 4)
print(dua_batas(harga, 3))  # (4, 4)
print(dua_batas(harga, 6))  # (6, 6)
print(dua_batas([], 2))  # (0, 0)
```

```javascript
function duaBatas(data, target) {
  const lower = data.findIndex(x => x >= target);
  const upper = data.findIndex(x => x > target);
  return [lower === -1 ? data.length : lower, upper === -1 ? data.length : upper];
}

const harga = [1, 2, 2, 2, 4, 5];
console.log(duaBatas(harga, 2)); // [1, 4]
console.log(duaBatas(harga, 3)); // [4, 4]
console.log(duaBatas(harga, 6)); // [6, 6]
console.log(duaBatas([], 2)); // [0, 0]
```

```typescript
function duaBatas(data: number[], target: number): [number, number] {
  const lower = data.findIndex(x => x >= target);
  const upper = data.findIndex(x => x > target);
  return [lower === -1 ? data.length : lower, upper === -1 ? data.length : upper];
}

const harga = [1, 2, 2, 2, 4, 5];
console.log(duaBatas(harga, 2)); // [1, 4]
console.log(duaBatas(harga, 3)); // [4, 4]
console.log(duaBatas(harga, 6)); // [6, 6]
console.log(duaBatas([], 2)); // [0, 0]
```

</div>

**Filter harga.** Pilih **Filter harga · 2 sampai 4** di simulasi. Untuk menyertakan kedua ujung, gunakan `lower(2) = 1` sampai sebelum `upper(4) = 5`. Ada empat produk di `[1, 5)`: `[2, 2, 2, 4]`. Menghitungnya cukup dengan selisih, tetapi menyalin `k` hasil butuh tambahan waktu dan ruang O(k). Katalog nyata juga bisa memerlukan kueri basis data, indeks, dan pembagian halaman.

<details>
<summary>Riwayat [5, 12, 12, 12, 31]. Berapa kejadian sejak detik 12 hingga sebelum 31?</summary>

Gunakan `lower(31) - lower(12)`. Hasilnya `4 - 1 = 3`. Batas kanan tidak ikut. Kalau 31 juga harus masuk, pakai `upper(31)` untuk batas akhir. Pada data subtitle tanpa duplikat di atas, `lower(31)` justru 3.

</details>

## Sesi 3: Cari kapasitas

Armada mengirim paket sesuai urutan. Kamu tidak sedang mencari satu angka di dalam daftar, tetapi **kapasitas terkecil yang cukup**. Petunjuk “terlalu kecil” ternyata masih berlaku.

### 9.5 Dua variasi yang sering muncul

**Array berotasi.** `[40, 55, 70, 5, 12, 18, 31]` dulunya terurut lalu dipotong dan disambung. Dengan angka unik, minimal salah satu sisi dari tengah tetap terurut. Tengah 5, sisi kanan `5…31` terurut. Target 55 tidak mungkin di sana; sisakan kiri. Ulangi sampai ketemu. Angka kembar bisa menyamarkan sisi yang terurut dan membuat kasus terburuk O(n).

**Binary search on answer.** Cari kapasitas minimum untuk mengirim paket berbobot `[3, 2, 4]` dalam paling lama dua hari, sesuai urutan dan tanpa membelah paket. Kapasitas 4 membutuhkan tiga hari. Kapasitas 5 memungkinkan `[3, 2]` lalu `[4]`. Semua kapasitas lebih besar juga cukup. Kita mencari perubahan pertama dari “tidak” menjadi “ya”.

```text
Kapasitas       4     5     6     7     8     9
Cukup?        tidak   ya    ya    ya    ya    ya
                      ↑
                  batas pertama
```

Berat dan kapasitas berupa bilangan bulat positif. Paket terberat menentukan `low = 4`. Jumlah seluruh berat, `high = 9`, pasti cukup. Seperti saat mencari batas, kita hanya perlu **menguji** nilai di `[low, high)`. Kalau semuanya gagal, `high` sendiri jawabannya.

<div data-code-group>

```python
def cukup(kapasitas):
    hari, isi = 1, 0
    for berat in [3, 2, 4]:
        if berat > kapasitas:
            return False
        if isi + berat > kapasitas:
            hari, isi = hari + 1, 0
        isi += berat
    return hari <= 2

low, high = 4, 9
while low < high:
    mid = (low + high) // 2
    if cukup(mid):
        high = mid
    else:
        low = mid + 1
print(low)  # 5
```

```javascript
function cukup(kapasitas) {
  let hari = 1, isi = 0;
  for (const berat of [3, 2, 4]) {
    if (berat > kapasitas) return false;
    if (isi + berat > kapasitas) {
      hari += 1;
      isi = 0;
    }
    isi += berat;
  }
  return hari <= 2;
}

let low = 4, high = 9;
while (low < high) {
  const mid = Math.floor((low + high) / 2);
  if (cukup(mid)) high = mid;
  else low = mid + 1;
}
console.log(low); // 5
```

```typescript
function cukup(kapasitas: number): boolean {
  let hari = 1, isi = 0;
  for (const berat of [3, 2, 4]) {
    if (berat > kapasitas) return false;
    if (isi + berat > kapasitas) {
      hari += 1;
      isi = 0;
    }
    isi += berat;
  }
  return hari <= 2;
}

let low = 4, high = 9;
while (low < high) {
  const mid = Math.floor((low + high) / 2);
  if (cukup(mid)) high = mid;
  else low = mid + 1;
}
console.log(low); // 5
```

</div>

Mulai pada 6: cukup, tetapi mungkin masih terlalu besar. Simpan 6 sebagai batas kanan dan coba 5. Masih cukup. Coba 4, ternyata gagal. Karena urutan paket tetap dan berat positif, mengambil sebanyak mungkin paket yang muat per hari tidak memerlukan lebih banyak hari daripada berhenti lebih awal.

Setiap percobaan membaca hingga `n` paket. Jadi biayanya O(n log R) untuk rentang kapasitas berukuran `R`, bukan sekadar O(log n). Tanpa sifat sekali benar selalu benar, teknik ini bisa membuang jawaban yang tepat.

### 9.6 Coba sendiri

Kamu hanya mencari satu ID sekali dalam daftar acak. Perlu mengurutkan dahulu?

<details>
<summary>Lihat pembahasan</summary>

Biasanya tidak. Satu pemindaian O(n) lebih sederhana daripada pengurutan umum O(n log n) lalu pencarian. Jika pertanyaan berulang, pertimbangkan indeks terurut untuk rentang atau map untuk ID persis.

</details>
