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

`0b101` adalah cara menulis 5 di Python. `1 << 2` menggeser bit 1 ke kiri dua posisi, menghasilkan `0b100`. Dengan satu bit aktif per izin, kombinasi bisa diurai kembali tanpa ambigu. Pola untuk memilih posisi tertentu disebut **mask**.

### 15.2 Empat alat kecil

| Ekspresi | Hasil | Makna per posisi |
| --- | --- | --- |
| `101 & 011` | `001` | AND: keduanya aktif |
| `101 \| 011` | `111` | OR: sedikitnya satu aktif |
| `101 ^ 011` | `110` | XOR: tepat satu aktif |
| `~010` | `101` dalam tiga bit | NOT: balik semua sakelar |

Operasi bekerja per kolom, tidak seperti `and` atau `or` yang menguji kebenaran nilai secara utuh. Pada Python, `~2` bernilai -3 karena integer tidak dibatasi tiga bit. Untuk melihat hanya tiga bit terbawah, gunakan `(~2) & 0b111`.

```python
BACA = 1 << 0
EDIT = 1 << 1
BAGI = 1 << 2
izin = BACA | BAGI
print(izin, f"{izin:03b}")       # 5 101
print(bool(izin & EDIT))         # False
izin |= EDIT                     # 111
izin &= ~BAGI                    # 011
print(f"{izin:03b}")             # 011
izin ^= EDIT                     # 001
print(izin)                      # 1
```

**Set bit** dengan OR menyalakan tanpa mengganggu posisi lain. **Unset bit** dengan AND terhadap kebalikan mask mematikan posisi itu. XOR membalik, bukan menyalakan. Dua kali menekan tombol toggle akan kembali ke keadaan semula. Dua kali meminta “aktifkan” seharusnya tetap aktif, maka gunakan OR.

<details>
<summary>Coba: bagaimana mematikan EDIT pada 110 tanpa mengubah BAGI? Mengapa bukan dikurangi 2?</summary>

Gunakan `izin & ~EDIT`, hasilnya `100`. Jika EDIT sudah mati, cara itu tidak mengubah apa pun. Mengurangi 2 dari `100` justru menghasilkan `010` dan mengubah dua posisi. Mengulang permintaan mematikan izin seharusnya tidak mengubah izin lain.

</details>

## Sesi 2: Periksa izin

Tombol publikasi memerlukan BACA dan EDIT. Pengguna punya BACA dan BAGI. Ada satu izin yang cocok, tetapi apakah itu cukup?

### 15.3 Satu saja atau harus semua?

```python
izin = 0b101
wajib = 0b011
print(bool(izin & wajib))        # True: ada yang cocok
print((izin & wajib) == wajib)   # False: EDIT belum aktif
```

Pengguna yang boleh membaca belum tentu boleh mengubah. Untuk operasi yang mensyaratkan dua izin, jangan tertukar antara dua pemeriksaan ini. Menyembunyikan tombol di browser hanya membantu tampilan. Keputusan izin tetap dilakukan server berdasarkan data yang dipercaya.

```text
Pengguna     101   BAGI dan BACA
Syarat       011   EDIT dan BACA
AND          001   hanya BACA
```

### 15.4 Dari angka API ke tampilan

```javascript
const hak = { baca: 1, edit: 2, bagi: 4 };
const izin = 5;
const aktif = Object.keys(hak).filter(nama => (izin & hak[nama]) !== 0);
console.log(aktif);  // ['baca', 'bagi']
const wajib = hak.baca | hak.edit;
console.log((izin & wajib) === wajib);  // false
```

Gunakan tanda kurung di JavaScript. Ekspresi `izin & wajib === wajib` akan membandingkan `wajib === wajib` dahulu, lalu menjalankan AND terhadap hasil boolean. Itu bukan pertanyaan yang kita maksud.

<details>
<summary>Jika syarat kosong, apakah pemeriksaan “semua” dan “salah satu” memberi jawaban sama?</summary>

Untuk mask nol, hasil AND selalu nol. Pemeriksaan semua memberi benar karena tidak ada syarat yang belum dipenuhi, sementara salah satu memberi salah. Jangan menafsirkan konfigurasi izin yang gagal dimuat sebagai syarat kosong.

</details>

## Sesi 3: Pangkat dua

Tim menambah izin baru dan mengusulkan angka 3. Padahal 3 sudah berarti BACA ditambah EDIT. Bagaimana mengecek bahwa satu kode hanya mewakili satu sakelar?

### 15.5 Kenapa pangkat dua istimewa?

Pangkat dua positif hanya punya satu bit aktif: `1, 10, 100, 1000`. Saat dikurangi satu, bit aktif itu padam dan semua posisi di kanannya menyala. Karena itu AND dengan pendahulunya menghasilkan nol.

```python
def pangkat_dua(n):
    return n > 0 and (n & (n - 1)) == 0

print([pangkat_dua(x) for x in (0, 1, 8, 10)])  # [False, True, True, False]
```

Ini berguna untuk memeriksa apakah sebuah konstanta izin mewakili satu sakelar saja. Untuk ukuran tetap, operasi bit konstan; pada bilangan Python sangat besar, biaya ikut panjang bilangannya. Di JavaScript, operator bit untuk `Number` bekerja pada 32 bit. Jangan memindahkan mask besar begitu saja.

### 15.6 Uji kontrak, bukan hanya rumus

```text
8  = 1000      10 = 1010
7  = 0111       9 = 1001
AND  0000      AND  1000
```

Memastikan tiap konstanta hanya punya satu bit aktif belum memastikan tidak ada dua nama memakai bit yang sama. Periksa juga bahwa jumlah kode unik sama dengan jumlah nama. Jangan mengganti arti bit lama selama masih ada data tersimpan dengan pengertian itu. Untuk beberapa aturan bisnis yang sering berubah, kumpulan nama izin biasanya lebih mudah dibaca.

<details>
<summary>Untuk BACA=1, EDIT=2, BAGI=4, berapa nilai berikutnya yang tidak bertabrakan?</summary>

Nilai terkecil berikutnya adalah 8, yaitu `1 << 3`. Angka 0 harus ditolak sebagai kode izin tunggal karena tidak mengaktifkan bit apa pun, meski operasi AND dengan pendahulunya menghasilkan nol.

</details>
