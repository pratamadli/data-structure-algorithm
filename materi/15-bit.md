# Operasi bit & izin

## Sesi 1: Sakelar

Sebuah layanan mengirim angka **5** untuk izin dokumen. Kok satu angka bisa berarti “boleh membaca dan membagikan, tetapi tidak boleh mengedit”?

### 15.1 Sederet sakelar

Satu bit hanya punya keadaan 0 atau 1. Anggap tiga sakelar dari kanan ke kiri bernilai 1, 2, dan 4. Setiap posisi mewakili kemampuan yang berbeda. Angka dalam basis dua disebut biner.

```text
Posisi      2        1        0
Izin       BAGI     EDIT     BACA
Bobot       4        2        1
Nilai       1        0        1     = 4 + 0 + 1 = 5
```

Di Python, JavaScript, dan TypeScript, `0b101` adalah cara menulis 5. `1 << 2` menggeser bit 1 ke kiri dua posisi, menghasilkan `0b100`. Dengan satu bit berbeda per izin, kombinasi bisa diurai kembali tanpa ambigu. Pola untuk memilih posisi tertentu disebut **mask**. Di tabel berikut, semua angka ditulis dalam biner tanpa awalan `0b`.

### 15.2 Empat alat kecil

| Ekspresi | Hasil | Makna per posisi |
| --- | --- | --- |
| `101 & 011` | `001` | AND: keduanya aktif |
| `101 \| 011` | `111` | OR: sedikitnya satu aktif |
| `101 ^ 011` | `110` | XOR: tepat satu aktif |
| `~010` | `101` dalam tiga bit | NOT: balik semua sakelar |

Operasi bekerja per kolom, berbeda dari `and` dan `or` di Python atau `&&` dan `||` di JavaScript dan TypeScript yang menguji nilai secara utuh. Ketiga bahasa menghasilkan **-3** untuk `~2`, bukan 5. Untuk melihat hanya tiga bit terbawah, gunakan `(~2) & 0b111`.

<div data-code-group>

```python
BACA = 1 << 0
EDIT = 1 << 1
BAGI = 1 << 2
izin = BACA | BAGI
print(izin, f"{izin:03b}")       # 5 101
print(bool(izin & EDIT))         # False
izin |= EDIT
print(f"{izin:03b}")             # 111
izin &= ~BAGI                    # 011
print(f"{izin:03b}")             # 011
izin ^= EDIT                     # 001
print(izin)                      # 1
```

```javascript
const BACA = 1 << 0;
const EDIT = 1 << 1;
const BAGI = 1 << 2;
let izin = BACA | BAGI;
console.log(izin, izin.toString(2).padStart(3, "0")); // 5 101
console.log(Boolean(izin & EDIT)); // false
izin |= EDIT;
console.log(izin.toString(2).padStart(3, "0")); // 111
izin &= ~BAGI;
console.log(izin.toString(2).padStart(3, "0")); // 011
izin ^= EDIT;
console.log(izin); // 1
```

```typescript
const BACA = 1 << 0;
const EDIT = 1 << 1;
const BAGI = 1 << 2;
let izin: number = BACA | BAGI;
console.log(izin, izin.toString(2).padStart(3, "0")); // 5 101
console.log(Boolean(izin & EDIT)); // false
izin |= EDIT;
console.log(izin.toString(2).padStart(3, "0")); // 111
izin &= ~BAGI;
console.log(izin.toString(2).padStart(3, "0")); // 011
izin ^= EDIT;
console.log(izin); // 1
```

</div>

Ikuti simulasi: **5 → 7 → 3 → 1**. Format `03b` dan `toString(2).padStart(3, "0")` menampilkan sedikitnya tiga digit biner. Keduanya menambahkan nol di kiri, bukan memangkas bit berlebih.

**Set bit** dengan OR menyalakan tanpa mengganggu posisi lain. **Unset bit** dengan AND terhadap kebalikan mask mematikan posisi itu. XOR membalik, bukan menyalakan. Dua kali menekan tombol toggle akan kembali ke keadaan semula. Dua kali meminta “aktifkan” seharusnya tetap aktif, maka gunakan OR.

<details>
<summary>Coba: bagaimana mematikan EDIT pada 110 tanpa mengubah BAGI? Mengapa bukan dikurangi 2?</summary>

Gunakan `izin & ~EDIT`, hasilnya `100`. Jika EDIT sudah mati, cara itu tidak mengubah apa pun. Mengurangi 2 dari `100` justru menghasilkan `010` dan mengubah dua posisi. Mengulang permintaan mematikan izin seharusnya tidak mengubah izin lain.

</details>

## Sesi 2: Periksa izin

Tombol publikasi memerlukan BACA dan EDIT. Pengguna punya BACA dan BAGI. Ada satu izin yang cocok, tetapi apakah itu cukup?

### 15.3 Satu saja atau harus semua?

<div data-code-group>

```python
izin = 0b101
wajib = 0b011
print(bool(izin & wajib))        # True: ada yang cocok
print((izin & wajib) == wajib)   # False: EDIT belum aktif
```

```javascript
const izin = 0b101;
const wajib = 0b011;
console.log((izin & wajib) !== 0);     // true
console.log((izin & wajib) === wajib); // false
```

```typescript
const izin: number = 0b101;
const wajib: number = 0b011;
console.log((izin & wajib) !== 0);     // true
console.log((izin & wajib) === wajib); // false
```

</div>

Pengguna yang boleh membaca belum tentu boleh mengubah. Untuk operasi yang mensyaratkan dua izin, jangan tertukar antara dua pemeriksaan ini. Menyembunyikan tombol di browser hanya membantu tampilan. Keputusan izin tetap dilakukan server berdasarkan data yang dipercaya.

```text
Pengguna     101   BAGI dan BACA
Syarat       011   EDIT dan BACA
AND          001   hanya BACA
```

### 15.4 Dari angka API ke tampilan

Sepakati kontraknya: hanya tiga bit tadi yang dikenal. Sebelum memakai operator bit, tolak pecahan, bilangan negatif, dan nilai di atas 7. Angka 0 sah: tidak ada izin aktif.

<div data-code-group>

```python
hak = {"baca": 1, "edit": 2, "bagi": 4}
izin = 5
if type(izin) is not int or not 0 <= izin <= 0b111:
    raise ValueError("Mask izin tidak valid")
aktif = [nama for nama, bit in hak.items() if izin & bit]
print(aktif)  # ['baca', 'bagi']
wajib = hak["baca"] | hak["edit"]
print((izin & wajib) == wajib)  # False
```

```javascript
const hak = { baca: 1, edit: 2, bagi: 4 };
const izin = 5;
if (!Number.isInteger(izin) || izin < 0 || izin > 0b111) {
  throw new RangeError("Mask izin tidak valid");
}
const aktif = Object.entries(hak)
  .filter(([, bit]) => (izin & bit) !== 0)
  .map(([nama]) => nama);
console.log(aktif);  // ['baca', 'bagi']
const wajib = hak.baca | hak.edit;
console.log((izin & wajib) === wajib);  // false
```

```typescript
const hak = { baca: 1, edit: 2, bagi: 4 };
const izin: unknown = 5;
if (typeof izin !== "number" || !Number.isInteger(izin) || izin < 0 || izin > 0b111) {
  throw new RangeError("Mask izin tidak valid");
}
const aktif = Object.entries(hak)
  .filter(([, bit]) => (izin & bit) !== 0)
  .map(([nama]) => nama);
console.log(aktif); // ['baca', 'bagi']
const wajib = hak.baca | hak.edit;
console.log((izin & wajib) === wajib); // false
```

</div>

Python memakai `type(izin) is int` agar `True` tidak dianggap sebagai 1. Di TypeScript, `unknown` mengharuskan kita memeriksa tipe data yang diterima; anotasi `number` saja tidak memvalidasi data API. Memeriksa satu mask berukuran tetap butuh waktu dan ruang O(1). Untuk menampilkan nama dari p jenis izin, kita memeriksa p entri dan memakai hingga O(p) ruang.

Gunakan tanda kurung di JavaScript dan TypeScript. Ekspresi `izin & wajib === wajib` membandingkan `wajib === wajib` dahulu. JavaScript lalu menjalankan AND terhadap hasil boolean; TypeScript menolak operasi itu.

<details>
<summary>Jika syarat kosong, apakah pemeriksaan “semua” dan “salah satu” memberi jawaban sama?</summary>

Untuk mask nol, hasil AND selalu nol. Pemeriksaan semua memberi benar karena tidak ada syarat yang belum dipenuhi, sementara salah satu memberi salah. Jangan menafsirkan konfigurasi izin yang gagal dimuat sebagai syarat kosong.

</details>

## Sesi 3: Pangkat dua

Tim menambah izin baru dan mengusulkan angka 3. Padahal 3 sudah berarti BACA ditambah EDIT. Bagaimana mengecek bahwa satu kode hanya mewakili satu sakelar?

### 15.5 Kenapa pangkat dua istimewa?

Bilangan bulat yang merupakan pangkat dua hanya punya satu bit aktif: `1, 10, 100, 1000` dalam biner. Saat dikurangi satu, bit aktif itu padam dan semua posisi di kanannya menyala. Karena itu AND dengan pendahulunya menghasilkan nol.

**Batas yang sama untuk latihan ini:** uji bilangan bulat dari 1 sampai `2³¹ − 1`. Di luar batas, fungsi mengembalikan salah, meskipun angkanya pangkat dua secara matematis.

<div data-code-group>

```python
def pangkat_dua(n):
    return type(n) is int and 0 < n < 2**31 and (n & (n - 1)) == 0

print([pangkat_dua(x) for x in (0, 1, 8, 10, 3)])  # [False, True, True, False, False]
```

```javascript
function pangkatDua(n) {
  return Number.isInteger(n) && n > 0 && n < 2 ** 31 && (n & (n - 1)) === 0;
}

console.log([0, 1, 8, 10, 3].map(pangkatDua)); // [false, true, true, false, false]
```

```typescript
function pangkatDua(n: number): boolean {
  return Number.isInteger(n) && n > 0 && n < 2 ** 31 && (n & (n - 1)) === 0;
}

console.log([0, 1, 8, 10, 3].map(pangkatDua)); // [false, true, true, false, false]
```

</div>

Mengapa membatasi lebar? Pada `number` di JavaScript dan TypeScript, operator `&`, `|`, `^`, `~` dan `<<` menghasilkan bilangan bulat bertanda 32 bit. `1 << 31` menjadi negatif dan `1 << 32` kembali ke 1 karena hanya lima bit terendah dari jumlah pergeseran yang dipakai. Memeriksa `Number.isSafeInteger` saja tidak cukup untuk menghindari pemotongan ini.

`int` Python tidak punya batas tetap itu. Untuk mask lebar di JavaScript atau TypeScript, gunakan `bigint` secara konsisten, misalnya `1n << 32n`, bukan `1n << 32`. Uji satu kode berlebar tetap butuh waktu dan ruang O(1); untuk bilangan presisi sebarang, biaya operasi bit dapat tumbuh sebanding dengan panjang bilangan.

### 15.6 Uji kontrak, bukan hanya rumus

```text
8  = 1000      10 = 1010
7  = 0111       9 = 1001
AND  0000      AND  1000
```

Memastikan tiap konstanta hanya punya satu bit aktif belum memastikan tidak ada dua nama memakai bit yang sama. Periksa juga bahwa jumlah kode unik sama dengan jumlah nama. Jangan mengganti arti bit lama selama masih ada data tersimpan dengan pengertian itu. Untuk aturan bisnis yang sering berubah, [himpunan nama izin](07-hashing.md) biasanya lebih mudah dibaca.

<details>
<summary>Untuk BACA=1, EDIT=2, BAGI=4, berapa nilai berikutnya yang tidak bertabrakan?</summary>

Nilai terkecil berikutnya adalah 8, yaitu `1 << 3`. Angka 0 harus ditolak sebagai kode izin tunggal karena tidak mengaktifkan bit apa pun, meski operasi AND dengan pendahulunya menghasilkan nol.

</details>
