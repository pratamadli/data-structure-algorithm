# Stack & fitur undo

## Sesi 1: Undo & redo

Kamu mengetik “Hai”, menambahkan tanda seru, lalu menekan **Undo**. Kenapa yang hilang tanda serunya, bukan huruf H?

### 5.1 Tumpukan piring

Piring terakhir yang ditaruh adalah yang pertama diambil. Aturan ini bernama **Last In, First Out** (LIFO). `push` menaruh di atas, `peek` melihat paling atas tanpa mengambil, `pop` mengambilnya.

```text
Riwayat teks sebelum perubahan       sesudah Undo
atas   "Hai"  ← ambil ini
       "Ha"                          "Ha" ← atas
       "H"                           "H"
dasar  ""                            ""
```

Pakai sisi kanan list atau array sebagai bagian atas. Di Python tambahkan dengan `append`, intip dengan `data[-1]`. Di JS/TS gunakan `push` dan `data[data.length - 1]`. Di ketiga bahasa, `pop()` mengambil yang terakhir. Operasi di ujung ini O(1) secara amortisasi. Dengan [linked list](04-linked-list.md), jadikan kepala sebagai bagian atas: push menyambung kepala baru ke kepala lama, pop memajukan kepala.

### 5.2 Undo ternyata butuh teman

Untuk mendukung **Redo**, pindahkan keadaan sekarang ke tumpukan kedua sebelum memulihkan keadaan lama.

<div data-code-group>

```python
undo, redo = [], []
teks = ""
for huruf in "Hai!":
    undo.append(teks)
    teks += huruf
    redo.clear()

if undo:
    redo.append(teks)
    teks = undo.pop()
print(teks, redo)  # Hai ['Hai!']

if redo:
    undo.append(teks)
    teks = redo.pop()
print(teks)  # Hai!
```

```javascript
const undo = [];
const redo = [];
let teks = "";
for (const huruf of "Hai!") {
  undo.push(teks);
  teks += huruf;
  redo.length = 0;
}

const sebelumnya = undo.pop();
if (sebelumnya !== undefined) {
  redo.push(teks);
  teks = sebelumnya;
}
console.log(teks, [...redo]); // Hai ["Hai!"]

const berikutnya = redo.pop();
if (berikutnya !== undefined) {
  undo.push(teks);
  teks = berikutnya;
}
console.log(teks); // Hai!
```

```typescript
const undo: string[] = [];
const redo: string[] = [];
let teks = "";
for (const huruf of "Hai!") {
  undo.push(teks);
  teks += huruf;
  redo.length = 0;
}

const sebelumnya = undo.pop();
if (sebelumnya !== undefined) {
  redo.push(teks);
  teks = sebelumnya;
}
console.log(teks, [...redo]); // Hai ["Hai!"]

const berikutnya = redo.pop();
if (berikutnya !== undefined) {
  undo.push(teks);
  teks = berikutnya;
}
console.log(teks); // Hai!
```

</div>

Pada list kosong, `pop()` di Python memicu `IndexError`, jadi periksa dulu `if undo`. Di JS/TS, `pop()` pada array kosong mengembalikan `undefined`. Uji nilai itu secara eksplisit: `""` adalah versi teks yang sah sebelum H diketik.

Kalau setelah Undo kamu mengetik `?`, riwayat masa depan `Hai!` biasanya dihapus. Itulah tugas `redo.clear()` atau `redo.length = 0`. Contoh ini menyimpan seluruh teks. Menyimpan salinan setiap panjang dari 1 sampai n bisa menghabiskan O(n²) karakter. Editor besar bisa menyimpan perintah perubahan dan cara membatalkannya, misalnya “hapus satu karakter di posisi 3”.

<details>
<summary>Coba: setelah mengetik Hai!, tekan Undo dua kali lalu Redo sekali.</summary>

Undo pertama memulihkan Hai. Undo kedua memulihkan Ha. Tumpukan redo sekarang berisi `["Hai!", "Hai"]` dengan puncak di kanan. Redo mengambil Hai, bukan Hai!. Kalau pengguna sekarang mengetik titik, kosongkan redo.

</details>

## Sesi 2: Kurung & ekspresi

Kamu membuat editor rumus diskon. Ada pengguna menulis `([)]`. Jumlah pembuka dan penutup benar. Mengapa editor tetap perlu memberi tanda kesalahan?

### 5.3 Dari kurung ke parser

Parser membaca teks dan mengenali strukturnya. Dalam `([x])`, kurung siku dibuka belakangan sehingga wajib ditutup lebih dahulu. Menghitung jumlah pembuka dan penutup saja keliru: `([)]` memiliki jumlah yang benar tapi urutan yang salah.

<div data-code-group>

```python
def seimbang(teks):
    pasangan = {")": "(", "]": "[", "}": "{"}
    tumpukan = []
    for karakter in teks:
        if karakter in "([{":
            tumpukan.append(karakter)
        elif karakter in pasangan:
            if not tumpukan or tumpukan.pop() != pasangan[karakter]:
                return False
    return not tumpukan

print(seimbang("([x])"), seimbang("([)]"))  # True False
```

```javascript
function seimbang(teks) {
  const pasangan = new Map([[")", "("], ["]", "["], ["}", "{"]]);
  const tumpukan = [];
  for (const karakter of teks) {
    if ("([{".includes(karakter)) {
      tumpukan.push(karakter);
    } else if (pasangan.has(karakter)) {
      if (tumpukan.pop() !== pasangan.get(karakter)) return false;
    }
  }
  return tumpukan.length === 0;
}

console.log(seimbang("([x])"), seimbang("([)]")); // true false
```

```typescript
function seimbang(teks: string): boolean {
  const pasangan = new Map([[")", "("], ["]", "["], ["}", "{"]]);
  const tumpukan: string[] = [];
  for (const karakter of teks) {
    if ("([{".includes(karakter)) {
      tumpukan.push(karakter);
    } else if (pasangan.has(karakter)) {
      if (tumpukan.pop() !== pasangan.get(karakter)) return false;
    }
  }
  return tumpukan.length === 0;
}

console.log(seimbang("([x])"), seimbang("([)]")); // true false
```

</div>

Saat kurung penutup datang tanpa pembuka, Python berhenti di `not tumpukan`. Di JS/TS, `undefined` tidak cocok dengan pembuka mana pun. Di akhir, periksa `length` karena array kosong tetap dianggap benar dalam kondisi JS/TS.

Setiap simbol dibaca sekali, O(n). Ruang tergantung kedalaman, paling besar O(n). Ini bukan pemeriksa kode lengkap: kurung di dalam string dan komentar perlu dikenali terpisah.

```text
Baca (    tumpukan: (
Baca [    tumpukan: ( [
Baca )    butuh ( tetapi yang teratas [  → gagal di sini
```

Saat ingin memberi pesan yang jelas, simpan juga posisi pembuka di stack. Dengan begitu editor bisa memberi tahu “kurung siku di posisi 2 belum ditutup”, bukan hanya “input salah”.

### 5.4 Infix, prefix, postfix

Satu perhitungan bisa ditulis tiga cara. Nama notasinya menunjukkan posisi operator.

| Notasi | Bentuk | Cara membaca |
| --- | --- | --- |
| Infix | `2 + 3 * 4` | Operator di tengah, perlu prioritas |
| Prefix | `+ 2 * 3 4` | Operator mendahului dua operand |
| Postfix | `2 3 4 * +` | Operator mengambil dua nilai terakhir |

Evaluasi postfix: masukkan `2, 3, 4`. Saat `*`, ambil 4 dan 3 lalu taruh 12. Saat `+`, gabungkan 2 dan 12 menjadi 14. Untuk `8 3 -`, nilai pertama yang keluar adalah **operand kanan**, jadi hasilnya `8 - 3`, bukan sebaliknya.

Gunakan bilangan bulat desimal dan pisahkan token dengan spasi. Misalnya, `-3` adalah satu angka, tetapi `-` saja adalah operator. Agar hasilnya sama di tiga bahasa, batasi angka dan semua hasil antara pada rentang bilangan bulat aman JS/TS, dari `-(2⁵³ - 1)` sampai `2⁵³ - 1`.

<div data-code-group>

```python
import re
from operator import add, sub, mul

def hitung(rumus):
    operasi = {"+": add, "-": sub, "*": mul}
    data = []
    for token in rumus.split():
        if token not in operasi:
            if not re.fullmatch(r"[+-]?[0-9]+", token):
                raise ValueError("Token tidak dikenal")
            data.append(int(token))
        else:
            if len(data) < 2:
                raise ValueError("Operasi butuh dua angka")
            kanan, kiri = data.pop(), data.pop()
            data.append(operasi[token](kiri, kanan))
    if len(data) != 1:
        raise ValueError("Rumus belum lengkap")
    return data[0]

print(hitung("2 3 4 * +"), hitung("8 3 -"))  # 14 5
```

```javascript
function hitung(rumus) {
  const operasi = new Map([
    ["+", (a, b) => a + b],
    ["-", (a, b) => a - b],
    ["*", (a, b) => a * b],
  ]);
  const data = [];
  for (const token of rumus.match(/\S+/gu) ?? []) {
    const hitungDua = operasi.get(token);
    if (!hitungDua) {
      if (!/^[+-]?[0-9]+$/.test(token)) throw new Error("Token tidak dikenal");
      data.push(Number(token));
    } else {
      const kanan = data.pop();
      const kiri = data.pop();
      if (kiri === undefined || kanan === undefined) {
        throw new Error("Operasi butuh dua angka");
      }
      data.push(hitungDua(kiri, kanan));
    }
  }
  if (data.length !== 1) throw new Error("Rumus belum lengkap");
  return data[0];
}

console.log(hitung("2 3 4 * +"), hitung("8 3 -")); // 14 5
```

```typescript
function hitung(rumus: string): number {
  const operasi = new Map<string, (a: number, b: number) => number>([
    ["+", (a, b) => a + b],
    ["-", (a, b) => a - b],
    ["*", (a, b) => a * b],
  ]);
  const data: number[] = [];
  for (const token of rumus.match(/\S+/gu) ?? []) {
    const hitungDua = operasi.get(token);
    if (!hitungDua) {
      if (!/^[+-]?[0-9]+$/.test(token)) throw new Error("Token tidak dikenal");
      data.push(Number(token));
    } else {
      const kanan = data.pop();
      const kiri = data.pop();
      if (kiri === undefined || kanan === undefined) {
        throw new Error("Operasi butuh dua angka");
      }
      data.push(hitungDua(kiri, kanan));
    }
  }
  if (data.length !== 1) throw new Error("Rumus belum lengkap");
  return data[0];
}

console.log(hitung("2 3 4 * +"), hitung("8 3 -")); // 14 5
```

</div>

`split()` di Python dan `match(/\S+/gu) ?? []` di JS/TS membaca token tanpa menyertakan spasi. Coba `8 -` untuk menguji kekurangan operand dan `2 x +` untuk menguji token yang tidak dikenal.

<details>
<summary>Mengapa “2 3 4 +” belum lengkap?</summary>

Setelah menjumlahkan 3 dan 4 masih ada dua angka, 2 dan 7. Mengembalikan 7 saja akan membuang 2 secara diam-diam. Rumus yang sah menyisakan tepat satu hasil.

</details>

## Sesi 3: Monotonic stack

Sebuah dasbor harga ingin menampilkan berapa lama seseorang harus menunggu harga naik. Alih-alih mencari ke depan dari setiap hari, simpan hari yang masih menunggu jawaban.

### 5.5 Selesaikan beberapa pertanyaan sekaligus

Berapa hari sampai harga berikutnya lebih tinggi? Untuk harga `[5, 3, 4, 6]`, simpan indeks hari yang belum punya jawaban. Saat 4 datang, ia menjawab 3, tapi belum menjawab 5. Saat 6 datang, ia menjawab 4 dan 5 sekaligus.

<div data-code-group>

```python
harga = [5, 3, 4, 6]
tunggu = []
jarak = [None] * len(harga)
for i, nilai in enumerate(harga):
    while tunggu and harga[tunggu[-1]] < nilai:
        j = tunggu.pop()
        jarak[j] = i - j
    tunggu.append(i)
print(jarak)  # [3, 1, 1, None]
```

```javascript
const harga = [5, 3, 4, 6];
const tunggu = [];
const jarak = Array(harga.length).fill(null);
for (const [i, nilai] of harga.entries()) {
  while (tunggu.length > 0) {
    const j = tunggu[tunggu.length - 1];
    if (harga[j] >= nilai) break;
    tunggu.pop();
    jarak[j] = i - j;
  }
  tunggu.push(i);
}
console.log(jarak); // [3, 1, 1, null]
```

```typescript
const harga = [5, 3, 4, 6];
const tunggu: number[] = [];
const jarak = Array<number | null>(harga.length).fill(null);
for (const [i, nilai] of harga.entries()) {
  while (tunggu.length > 0) {
    const j = tunggu[tunggu.length - 1];
    if (harga[j] >= nilai) break;
    tunggu.pop();
    jarak[j] = i - j;
  }
  tunggu.push(i);
}
console.log(jarak); // [3, 1, 1, null]
```

</div>

Harga dalam tumpukan tidak pernah naik dari dasar ke atas. Python melanjutkan saat harga lama lebih rendah. JS/TS menuliskan kebalikannya: berhenti saat harga lama sama atau lebih tinggi. Meskipun ada `while` di dalam `for`, setiap indeks masuk sekali dan keluar paling banyak sekali: total O(n) waktu dan paling banyak O(n) ruang.

### 5.6 Mengapa menyimpan indeks?

Harga yang sama bisa terjadi pada hari berbeda. Jika 5 muncul dua hari berturut-turut lalu 6, keduanya dijawab oleh 6, tetapi jaraknya dua hari dan satu hari. Menyimpan nilai 5 saja tidak cukup untuk menghitung selisih posisi.

Untuk grafik pemantauan server, ganti harga dengan waktu respons. Pertanyaannya menjadi “berapa pengukuran sampai muncul waktu respons yang lebih buruk?”. Jika jarak antar-sampel tidak tetap, gunakan selisih timestamp untuk menampilkan durasi, bukan jumlah sampel.

<details>
<summary>Ubah perbandingan dari lebih tinggi menjadi sama atau lebih tinggi. Apa yang terjadi pada [5, 5, 6]?</summary>

Di Python ganti `<` dengan `<=`. Di JS/TS ganti kondisi berhenti `>=` dengan `>`. Hari pertama langsung dijawab hari kedua. Hasil berubah dari `[2, 1, None]` menjadi `[1, 1, None]`. `None` di Python atau `null` di JS/TS berarti belum ada jawaban, bukan jarak nol.

</details>
