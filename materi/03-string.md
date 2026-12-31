# String & pencarian teks

## Sesi 1: Normalisasi

Pengguna mengetik **kopi susu**, tapi menu menulis KOPI dan Susu dengan tiga spasi di antaranya. Mata kita menganggapnya sama. Komputer perlu diberi aturan tentang perbedaan yang boleh diabaikan. Di pilihan simulasi, tiga titik tengah mewakili tiga spasi.

### 3.1 Rapikan sebelum membandingkan

Bayangkan petugas perpustakaan memberi label pencarian yang seragam pada buku, tanpa mencoret judul aslinya. Simpan teks asli untuk tampilan dan buat versi kedua untuk pencarian.

```text
"  KOPI   Susu " → "  kopi   susu " → ["kopi", "susu"] → "kopi susu"
    asli             huruf kecil       potong spasi        gabung
```

<div data-code-group>

```python
from unicodedata import normalize

def kunci(teks):
    kata = normalize("NFC", teks).lower().split()
    return " ".join(kata)

menu = ["  KOPI   Susu ", "Es Kopi", "Susu Jahe"]
kueri = kunci("kopi susu")
print([nama for nama in menu if kueri in kunci(nama)])  # ['  KOPI   Susu ']
```

```javascript
function kunci(teks) {
  return teks.normalize("NFC").toLowerCase().trim().replace(/\s+/gu, " ");
}

const menu = ["  KOPI   Susu ", "Es Kopi", "Susu Jahe"];
const kueri = kunci("kopi susu");
console.log(menu.filter(nama => kunci(nama).includes(kueri))); // ["  KOPI   Susu "]
```

```typescript
function kunci(teks: string): string {
  return teks.normalize("NFC").toLowerCase().trim().replace(/\s+/gu, " ");
}

const menu = ["  KOPI   Susu ", "Es Kopi", "Susu Jahe"];
const kueri = kunci("kopi susu");
console.log(menu.filter(nama => kunci(nama).includes(kueri))); // ["  KOPI   Susu "]
```

</div>

`NFC` menyamakan representasi Unicode yang setara. Seperti di simulasi, kita ubah huruf menjadi huruf kecil. Python memisahkan kata dengan `split()` tanpa argumen, lalu `join` menyisipkan satu spasi di antaranya. Di JS/TS, `trim()` membuang spasi tepi dan `replace` merapatkan setiap deret spasi. Coba ganti kueri menjadi `susu kopi`: urutan tetap penting.

Untuk perbandingan yang lebih luas, `casefold()` di Python juga mengubah `ß` menjadi `ss`. `lower()` dan `toLowerCase()` tidak melakukannya. Definisi spasi Unicode pun bisa berbeda antarbahasa. Jika server dan browser berbagi indeks, uji aturan yang sama di keduanya.

String di ketiga bahasa tidak bisa diubah di tempat. Saat membangun teks panjang dari banyak bagian, kumpulkan lalu `join`, supaya tidak berulang kali menyalin awalan. Untuk katalog tetap, simpan kunci saat produk diperbarui. Jangan pakai aturan nama produk untuk ID yang membedakan huruf besar dan kecil.

### 3.2 Mengapa dua tulisan yang terlihat sama bisa berbeda?

Bayangkan kamu menempelkan stiker aksen di atas huruf e. Hasilnya mirip dengan satu stiker é yang sudah jadi. Tetapi ketika dihitung, yang satu memakai dua stiker.

<div data-code-group>

```python
from unicodedata import normalize

a = "café"
b = "cafe\u0301"
print(len(a), len(b), a == b)  # 4 5 False
print(normalize("NFC", b) == a)  # True
```

```javascript
const a = "café";
const b = "cafe\u0301";
console.log(a.length, b.length, a === b); // 4 5 false
console.log(b.normalize("NFC") === a); // true
```

```typescript
const a: string = "café";
const b: string = "cafe\u0301";
console.log(a.length, b.length, a === b); // 4 5 false
console.log(b.normalize("NFC") === a); // true
```

</div>

Python `len` menghitung *code point*, sedangkan `.length` di JS/TS menghitung unit UTF-16. Hitungannya sama untuk contoh ini, tetapi `🍵` dihitung satu di Python dan dua di JS/TS. Iterasi `for...of` di JS/TS membaca per *code point*. Satu simbol yang terlihat pun bisa terdiri dari beberapa *code point*.

Mengubah kapital dan menerapkan NFC tidak otomatis menghilangkan aksen, membetulkan salah ketik, atau menerjemahkan kata. Jika mencari `cafe` harus menemukan `café`, itu keputusan produk tersendiri. Terapkan aturan yang sama pada kueri dan katalog. Jika aturan berubah, bangun ulang kunci lama.

<details>
<summary>Coba: bolehkah kita menyorot teks asli memakai posisi dari hasil normalisasi?</summary>

Belum tentu. Merapatkan spasi atau menggabungkan huruf dan aksen dapat menggeser posisi. Simpan pemetaan ke posisi asli atau cocokkan kembali bagian yang mau disorot. Jangan sampai kecocokan benar, tetapi huruf yang diwarnai salah.

</details>

## Sesi 2: Pencarian pola

Saat memantau log, kamu perlu mencari kode produk tertentu di ribuan baris. Jika hampir semua huruf cocok lalu huruf terakhir salah, haruskah kamu kembali membaca dari awal?

### 3.3 Mencari potongan yang persis sama

Cari `ABABAC` di `ABABABAC`. Anggap ini potongan kode produk di log. `n` panjang teks, `m` panjang pola. Untuk sesi ini gunakan kode ASCII agar posisi di ketiga bahasa sama. Jika ada emoji sebelum pola, indeks UTF-16 dan indeks *code point* bisa berbeda.

```text
Teks      A B A B A B A C
Mulai 0   A B A B A C       gagal: B bukan C
Mulai 2       A B A B A C   cocok
```

### 3.4 Naive: geser satu per satu

Coba dari posisi 0. Begitu berbeda, mulai lagi dari posisi 1, lalu 2. Mudah ditulis, tetapi teks seperti `AAAAAA` dan pola `AAAB` membuat kita membaca ulang banyak huruf. Batas waktu O(n × m) untuk pola tak kosong. Untuk fitur biasa, gunakan `in` atau `str.find()` di Python, `includes()` atau `indexOf()` di JS/TS; tidak perlu mengasumsikan pustaka memakai cara naive.

<div data-code-group>

```python
def posisi(teks, pola):
    for awal in range(len(teks) - len(pola) + 1):
        if teks.startswith(pola, awal):
            return awal
    return -1

print(posisi("ABABABAC", "ABABAC"))  # 2
print(posisi("kopi", "pi"))  # 2
```

```javascript
function posisi(teks, pola) {
  for (let awal = 0; awal <= teks.length - pola.length; awal++) {
    if (teks.startsWith(pola, awal)) return awal;
  }
  return -1;
}

console.log(posisi("ABABABAC", "ABABAC")); // 2
console.log(posisi("kopi", "pi")); // 2
```

```typescript
function posisi(teks: string, pola: string): number {
  for (let awal = 0; awal <= teks.length - pola.length; awal++) {
    if (teks.startsWith(pola, awal)) return awal;
  }
  return -1;
}

console.log(posisi("ABABABAC", "ABABAC")); // 2
console.log(posisi("kopi", "pi")); // 2
```

</div>

`+ 1` pada batas `range` dan `<=` pada loop JS/TS membuat posisi terakhir yang masih muat ikut dicoba. `startswith` atau `startsWith` membandingkan mulai dari indeks itu tanpa perlu memotong teks sendiri. Saat memakai `find` atau `indexOf`, jangan langsung menguji hasilnya sebagai boolean: 0 berarti cocok di depan, sedangkan -1 justru berarti tidak ditemukan. Pola kosong cocok di posisi 0.

### 3.5 KMP: manfaatkan bagian yang sudah cocok

Saat huruf keenam gagal, kita sudah mencocokkan `ABABA`. Ujung `ABA` ternyata sama dengan awal `ABA`. Jadi tiga huruf itu tidak perlu diperiksa ulang. Lanjutkan dari huruf keempat pola, tetap pada `B` yang tadi membuat kita gagal.

KMP menyiapkan tabel **LPS**: panjang awalan terpanjang yang juga menjadi akhiran, tanpa mengambil seluruh potongan itu sendiri. Untuk `ABABAC`, tabelnya `0, 0, 1, 2, 3, 0`. Entri setelah `ABABA` adalah 3. Menyiapkan tabel O(m), memindai teks O(n), ruang tambahan O(m). Berguna saat memindai aliran teks panjang dengan pola tetap.

```text
Bagian cocok       A B A B A
Awalan             A B A
Akhiran                A B A
Pola yang digeser      A B A B A C
```

Kenapa bukan empat huruf? Awalan `ABAB` berbeda dengan akhiran `BABA`. Tiga adalah panjang terbesar yang masih bisa dipakai. Saat ketidakcocokan berikutnya terjadi, lihat lagi tabel untuk potongan lebih pendek; posisi baca teks tidak perlu mundur.

<details>
<summary>Pendalaman: buat tabel LPS dan coba KMP</summary>

`cocok` menyimpan berapa karakter awal pola yang sudah cocok. Ketika gagal, ambil panjang cadangan dari tabel untuk **karakter terakhir yang berhasil**. Saat membangun tabel, pola itu sendiri menjadi bahan pencarian.

<div data-code-group>

```python
def kmp(teks, pola):
    if not pola:
        return 0
    lps = [0] * len(pola)
    cocok = 0
    for i in range(1, len(pola)):
        while cocok and pola[i] != pola[cocok]:
            cocok = lps[cocok - 1]
        if pola[i] == pola[cocok]:
            cocok += 1
        lps[i] = cocok

    cocok = 0
    for i, huruf in enumerate(teks):
        while cocok and huruf != pola[cocok]:
            cocok = lps[cocok - 1]
        if huruf == pola[cocok]:
            cocok += 1
        if cocok == len(pola):
            return i - len(pola) + 1
    return -1

print(kmp("ABABABAC", "ABABAC"))  # 2
print(kmp("AAAAA", "AAAB"))  # -1
```

```javascript
function kmp(teks, pola) {
  if (!pola) return 0;
  const lps = Array(pola.length).fill(0);
  let cocok = 0;
  for (let i = 1; i < pola.length; i++) {
    while (cocok > 0 && pola[i] !== pola[cocok]) {
      cocok = lps[cocok - 1];
    }
    if (pola[i] === pola[cocok]) cocok++;
    lps[i] = cocok;
  }

  cocok = 0;
  for (let i = 0; i < teks.length; i++) {
    while (cocok > 0 && teks[i] !== pola[cocok]) {
      cocok = lps[cocok - 1];
    }
    if (teks[i] === pola[cocok]) cocok++;
    if (cocok === pola.length) return i - pola.length + 1;
  }
  return -1;
}

console.log(kmp("ABABABAC", "ABABAC")); // 2
console.log(kmp("AAAAA", "AAAB")); // -1
```

```typescript
function kmp(teks: string, pola: string): number {
  if (!pola) return 0;
  const lps = Array<number>(pola.length).fill(0);
  let cocok = 0;
  for (let i = 1; i < pola.length; i++) {
    while (cocok > 0 && pola[i] !== pola[cocok]) {
      cocok = lps[cocok - 1];
    }
    if (pola[i] === pola[cocok]) cocok++;
    lps[i] = cocok;
  }

  cocok = 0;
  for (let i = 0; i < teks.length; i++) {
    while (cocok > 0 && teks[i] !== pola[cocok]) {
      cocok = lps[cocok - 1];
    }
    if (teks[i] === pola[cocok]) cocok++;
    if (cocok === pola.length) return i - pola.length + 1;
  }
  return -1;
}

console.log(kmp("ABABABAC", "ABABAC")); // 2
console.log(kmp("AAAAA", "AAAB")); // -1
```

</div>

Tambahkan `print(lps)` atau `console.log(lps)` setelah loop pertama. Ganti pola dengan `AAAA` dan tebak mengapa hasilnya `[0, 1, 2, 3]`.

</details>

### 3.6 Rabin-Karp: bandingkan ringkasan

Bayangkan membandingkan berat dua kardus sebelum membuka isinya. Berat berbeda pasti bukan isi identik; berat sama **belum tentu** isi sama. Buat angka ringkas untuk setiap jendela sepanjang pola. Saat bergeser, buang kontribusi huruf lama dan tambahkan huruf baru. Ini disebut *rolling hash*.

Contoh sederhana: `123 → 234` lewat `(123 - 100) × 10 + 4`. Untuk teks, huruf diberi nilai lalu angkanya dibatasi dengan operasi sisa bagi. Saat ringkasan sama, bandingkan teks asli. Banyak kecocokan semu bisa membuat verifikasi kembali O(n × m).

<details>
<summary>Uji: apakah mencari “kopi” dengan KMP otomatis menemukan “KOPI”?</summary>

Tidak. Teknik pencarian mengubah cara menemukan pola, bukan arti kesamaan. [Normalisasikan keduanya](#bab-03) dahulu bila kapital tidak penting. Untuk satu pola, mulai dari fungsi bawaan dan ukur sebelum menggantinya.

</details>

## Sesi 3: Urutan & frekuensi

Dua ekspor daftar pesanan punya panjang sama. Apakah isinya juga pasti sama? Kita bisa meminjam ide dari dua teka-teki kata untuk mengecek hasil migrasi data.

### 3.7 Dua teka-teki, dua cara melihat teks

<div data-code-group>

```python
from collections import Counter

kata = "katak"
print(kata == kata[::-1])  # True
print(Counter("sapu") == Counter("puas"))  # True
```

```javascript
function frekuensi(kata) {
  const jumlah = new Map();
  for (const huruf of kata) {
    jumlah.set(huruf, (jumlah.get(huruf) ?? 0) + 1);
  }
  return jumlah;
}

const kata = "katak";
console.log(kata === [...kata].reverse().join("")); // true
const a = frekuensi("sapu");
const b = frekuensi("puas");
console.log(a.size === b.size && [...a].every(([huruf, n]) => b.get(huruf) === n)); // true
```

```typescript
function frekuensi(kata: string): Map<string, number> {
  const jumlah = new Map<string, number>();
  for (const huruf of kata) {
    jumlah.set(huruf, (jumlah.get(huruf) ?? 0) + 1);
  }
  return jumlah;
}

const kata = "katak";
console.log(kata === [...kata].reverse().join("")); // true
const a = frekuensi("sapu");
const b = frekuensi("puas");
console.log(a.size === b.size && [...a].every(([huruf, n]) => b.get(huruf) === n)); // true
```

</div>

**Palindrom** tetap sama saat dibalik. `[::-1]` dan `[...kata].reverse().join("")` membuat salinan terbalik, O(n) ruang. Untuk menghindari salinan pada kata ASCII, bandingkan dari dua ujung sambil bergerak ke tengah seperti di simulasi. **Anagram** mengabaikan urutan tetapi tidak jumlah huruf. `Counter` adalah tabel frekuensi. Di JS/TS kita isi `Map` lalu cek jumlah kunci dan frekuensi tiap huruf. `===` antara dua map hanya membandingkan identitas objek.

### 3.8 Set atau tabel frekuensi?

<div data-code-group>

```python
from collections import Counter

lama = ["P1", "P1", "P2"]
baru = ["P2", "P2", "P1"]
print(set(lama) == set(baru))          # True
print(Counter(lama) == Counter(baru))  # False
print(dict(Counter(lama) - Counter(baru)))  # {'P1': 1}
```

```javascript
function frekuensi(daftar) {
  const jumlah = new Map();
  for (const id of daftar) {
    jumlah.set(id, (jumlah.get(id) ?? 0) + 1);
  }
  return jumlah;
}

const lama = ["P1", "P1", "P2"];
const baru = ["P2", "P2", "P1"];
const idLama = new Set(lama);
const idBaru = new Set(baru);
console.log(idLama.size === idBaru.size && [...idLama].every(id => idBaru.has(id))); // true

const a = frekuensi(lama);
const b = frekuensi(baru);
console.log(a.size === b.size && [...a].every(([id, n]) => b.get(id) === n)); // false
const kurang = new Map();
for (const [id, n] of a) {
  const selisih = n - (b.get(id) ?? 0);
  if (selisih > 0) kurang.set(id, selisih);
}
console.log(Object.fromEntries(kurang)); // { P1: 1 }
```

```typescript
function frekuensi(daftar: string[]): Map<string, number> {
  const jumlah = new Map<string, number>();
  for (const id of daftar) {
    jumlah.set(id, (jumlah.get(id) ?? 0) + 1);
  }
  return jumlah;
}

const lama = ["P1", "P1", "P2"];
const baru = ["P2", "P2", "P1"];
const idLama = new Set(lama);
const idBaru = new Set(baru);
console.log(idLama.size === idBaru.size && [...idLama].every(id => idBaru.has(id))); // true

const a = frekuensi(lama);
const b = frekuensi(baru);
console.log(a.size === b.size && [...a].every(([id, n]) => b.get(id) === n)); // false
const kurang = new Map<string, number>();
for (const [id, n] of a) {
  const selisih = n - (b.get(id) ?? 0);
  if (selisih > 0) kurang.set(id, selisih);
}
console.log(Object.fromEntries(kurang)); // { P1: 1 }
```

</div>

Set hanya menjawab apakah suatu ID pernah muncul. [Penghitung](#bab-07/3) juga mencatat banyaknya kemunculan. Pengurangan `Counter` hanya menyisakan selisih positif, seperti `if (selisih > 0)`: di data baru, P1 kurang satu. Balik arah pengurangan untuk mendeteksi kelebihan P2.

Untuk ID berukuran tetap, menghitung frekuensi rata-rata linear terhadap jumlah baris dan membutuhkan ruang sebanding jumlah ID berbeda. Jika urutan transaksi juga wajib sama, bandingkan list dengan `==` di Python. Di JS/TS cek panjang lalu bandingkan ID pada tiap indeks, bukan `lama === baru`.

### 3.9 Coba sendiri

Pencarian kosong mengembalikan seluruh katalog. Apakah contoh di atas salah?

<details>
<summary>Lihat pembahasan</summary>

String kosong ada di setiap string. Hasilnya benar di ketiga bahasa. Untuk kotak pencarian yang seharusnya diam sebelum pengguna mengetik, periksa apakah kueri masih berisi karakter setelah normalisasi. Putuskan juga apakah “susu kopi” perlu cocok; itu pencarian per kata, bukan frasa persis.

</details>
