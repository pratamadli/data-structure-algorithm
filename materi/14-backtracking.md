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

`yield from` meneruskan hasil dari cabang lebih dalam. `copy()` memotret jadwal sebelum dibongkar. Tanpa salinan, semua hasil bisa menunjuk objek yang nantinya kosong. Dua baris terakhir membatalkan perubahan. Jika lupa menghapus Ayu dari `dipakai`, cabang Bima tidak pernah bisa memasangkan Ayu di malam hari.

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

Untuk A, B, C ada 8 subset termasuk kosong. `{A,B}` sama dengan `{B,A}`. Untuk permutasi penuh ada `3 × 2 × 1 = 6` urutan, dan ABC berbeda dari BAC. Sepuluh tugas sudah punya 3.628.800 urutan. Menyalin setiap hasil juga memerlukan waktu. Jika hanya ingin satu jadwal, berhenti pada jawaban pertama dengan `next(generator, None)`.

### 14.4 Bangun cabang tanpa menggandakan hasil

```text
Mulai         []
Pilihan A     []                 [A]
Pilihan B     []    [B]          [A]    [A,B]
```

```python
from itertools import combinations, permutations

fitur = ["A", "B", "C"]
for banyak in range(len(fitur) + 1):
    print(list(combinations(fitur, banyak)))
print(list(permutations(fitur, 2)))
```

Untuk memilih dua fitur, `combinations` menghasilkan AB, AC, BC. `permutations` juga menghasilkan BA, CA, CB. Keduanya menganggap posisi input berbeda. Bila nama yang sama muncul dua kali, validasi dulu apakah itu sengaja. Panggilan `list` untuk menampilkan semua jawaban hanya cocok pada contoh kecil.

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

```python
def kandidat(baris, kolom, kotak):
    semua = set(range(1, 10))
    return semua.difference(baris, kolom, kotak)

print(kandidat([1, 2, 3], [4, 5, 6], [7, 8]))     # {9}
print(kandidat([1, 2, 3], [4, 5, 6], [7, 8, 9]))  # set()
```

Ini fungsi penyaring, belum pemecah seluruh papan. Isi kandidat sementara, perbarui pilihan petak lain, lalu panggil kembali proses pemilihan. Jika tidak ada petak kosong, periksa aturan dan simpan solusi. Jika ada petak tanpa kandidat, kembalikan keadaan **semua** bagian yang tadi berubah. Proses yang sama terjadi saat memesan ruang rapat dan kemudian membatalkannya.

Pada penjadwalan, ganti angka 1–9 dengan jam yang tersedia. Baris adalah jadwal orang pertama, kolom jadwal orang kedua, dan kotak adalah jadwal ruangan. Selisih himpunan menghasilkan slot yang belum terpakai oleh siapa pun.

<details>
<summary>Pendalaman: selesaikan Sudoku mini 4 × 4 dengan pilih, coba, batalkan</summary>

Aturannya sama, tetapi kita hanya memakai angka 1 sampai 4 dan kotak 2 × 2. Angka 0 menandakan petak kosong. Contoh ini mengasumsikan petunjuk awal sudah sah dan mencari satu solusi, bukan memeriksa keunikan solusi.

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

Baris `papan[r][c] = 0` sama perannya dengan menghapus nama dari jadwal sementara di sesi 1. Saat cabang berhasil, fungsi langsung kembali agar solusi tetap ada di papan.

</details>

<details>
<summary>Satu cabang gagal. Apakah seluruh jadwal pasti mustahil?</summary>

Jika satu cabang buntu, batalkan pilihan terakhir dan coba kandidat berikutnya. Seluruh masalah baru dinyatakan tidak punya solusi setelah semua cabang yang mungkin habis dicoba. Berhenti karena batas waktu bukan bukti tidak ada solusi.

</details>
