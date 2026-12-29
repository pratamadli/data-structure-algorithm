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

Tuntut semua kata kueri ada: irisan `{A,B,D}` dan `{A,C,D}` menghasilkan `{A,D}`. Menggabungkan dengan union justru meloloskan B dan C. Berikut fitur mini yang bisa langsung dicoba.

```python
from collections import defaultdict
from heapq import nlargest
from unicodedata import normalize

menu = {"A": "Kopi Susu Gula Aren", "B": "Kopi Hitam",
        "C": "Susu Jahe", "D": "Es Kopi Susu"}
terjual = {"A": 30, "B": 80, "C": 20, "D": 45}

def kata(teks):
    return set(normalize("NFC", teks).casefold().split())

indeks = defaultdict(set)
for kode, nama in menu.items():
    for token in kata(nama):
        indeks[token].add(kode)

def cari(kueri, buka, k=3):
    token = kata(kueri)
    if not token:
        return []
    kandidat = buka.intersection(*(indeks.get(t, set()) for t in token))
    urut = nlargest(k, kandidat, key=lambda i: (terjual[i], i))
    return [menu[i] for i in urut]

print(cari(" KOPI susu ", set(menu)))  # ['Es Kopi Susu', 'Kopi Susu Gula Aren']
assert cari("kopi susu", {"A", "B", "C"}) == ["Kopi Susu Gula Aren"]
assert cari("matcha", set(menu)) == []
assert cari("   ", set(menu)) == []
```

`*` di depan kumpulan hasil meneruskan setiap set sebagai argumen terpisah. `buka` membatasi ke toko yang melayani pesanan. Kita memfilter **sebelum** mengambil Top K agar slot tidak habis oleh toko tutup. Skor seri dipecahkan dengan ID lebih besar. Indeks dibuat sekali, bukan di dalam `cari`. Ketika menu berubah, hapus kata lama dan tambahkan yang baru.

**Batasnya:** “susu kopi” juga cocok karena urutan hilang. “kopi,” dengan koma bisa gagal. Untuk frasa persis, simpan posisi kata atau periksa lagi frasa pada kandidat. Untuk salah ketik, perlu strategi pencocokan lain.

### 18.3 Proyek mini: ubah satu aturan

Lanjutkan kode pencarian. Beri waktu antar `A=5, B=4, C=8, D=9`. Untuk hasil “kopi susu”, tampilkan yang tercepat lebih dulu, lalu penjualan tertinggi jika waktu sama. Uji juga toko A tutup dan dua waktu sama.

<details>
<summary>Lihat pembahasan</summary>

Tambahkan `menit = {"A": 5, "B": 4, "C": 8, "D": 9}`. Pertahankan `nlargest`, tetapi ubah kunci menjadi `lambda i: (-menit[i], terjual[i], i)`. Nilai -5 lebih besar daripada -9, jadi A menang. Bila A tutup, D satu-satunya hasil. Bila waktunya sama, D menang karena 45 lebih besar dari 30.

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

```python
favorit = {"Ayu": {"A", "B"}, "Bima": {"A", "B", "D"}, "Citra": {"C", "D"}}
asal = favorit["Ayu"]
skor = {}
for nama, lain in favorit.items():
    if nama == "Ayu" or not (asal & lain):
        continue
    bobot = len(asal & lain) / len(asal | lain)
    for menu in lain - asal:
        skor[menu] = skor.get(menu, 0) + bobot
print(skor)  # D mendapat 2/3
```

`&` pada set adalah irisan, `|` gabungan dan `-` selisih. Melewati pengguna tanpa irisan mencegah rekomendasi berskor nol. Pada data besar, gunakan indeks balik menu ke pengguna untuk mempersempit tetangga. Hindari membandingkan setiap pengguna dengan seluruh pengguna lain setiap kali halaman dibuka.

### 18.5 Hubungannya dengan aplikasi AI

Untuk asisten tanya jawab dokumen, ganti menu dengan potongan teks. **Embedding** mengubah teks menjadi deretan angka yang mewakili makna. Ambil kandidat dari kemiripan angka atau indeks kata, batasi pada dokumen yang boleh dibaca pengguna, urutkan, hapus duplikat, dan pilih yang muat di anggaran konteks. Kirim teks beserta ID sumber ke model. Ini gambaran *retrieval-augmented generation* (RAG).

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

Kalau kurir menuju toko sambil makanan dimasak, kedua durasi itu **tumpang tindih**. Waktu berangkat adalah yang lebih lambat dari dua pekerjaan, bukan jumlah keduanya.

```python
def estimasi(siap, kurir_tiba, langsung, lewat_halte):
    rute = [t for t in (langsung, lewat_halte) if t is not None]
    if not rute:
        return None
    return max(siap, kurir_tiba) + min(rute)

print(estimasi(8, 5, 9, 5))     # 13
print(estimasi(8, 12, 9, 5))    # 17
print(estimasi(8, 5, 9, None))  # 17
```

Kode ini menggabungkan durasi dari dua rute yang sudah dihitung. Ia bukan pengganti algoritma pencarian jalan. Waktu dianggap tetap setelah kurir berangkat.

<details>
<summary>Jika keduanya ditutup, mengapa tidak mengembalikan waktu memasak saja?</summary>

Pelanggan menunggu sampai pesanan tiba di rumah. Waktu memasak hanya satu bagian. Kembalikan “rute tidak tersedia” dan jangan menjanjikan jam kedatangan yang tidak mungkin dipenuhi.

</details>

## Sesi 4: Jejaring sosial

Nama Deni muncul dari dua jalur pertemanan. Kita ingin satu kartu profil dengan dua teman bersama, bukan dua kartu yang sama.

### 18.8 Teman dari teman

Ayu berteman dengan Bima dan Citra. Keduanya berteman dengan Deni. Jelajahi dua lapis dengan BFS; keluarkan Ayu dan teman langsung. Deni ditemui dua kali, tapi seharusnya muncul satu kali dengan label “2 teman bersama”. Gunakan map kandidat ke set teman penghubung. Terapkan blokir dan aturan privasi sebelum menampilkan hasil.

Pola ini juga bisa dipakai untuk melihat dependensi tidak langsung suatu paket kode. Bedanya, hubungan “membutuhkan” punya arah, sementara contoh pertemanan tadi dua arah.

```python
teman = {
    "Ayu": {"Bima", "Citra"}, "Bima": {"Ayu", "Deni"},
    "Citra": {"Ayu", "Deni", "Eka"}, "Deni": {"Bima", "Citra"},
    "Eka": {"Citra"},
}

def saran(orang, dikecualikan):
    abaikan = teman[orang] | {orang} | dikecualikan
    lewat = {}
    for penghubung in teman[orang] - dikecualikan:
        for kandidat in teman[penghubung] - abaikan:
            lewat.setdefault(kandidat, set()).add(penghubung)
    return sorted(lewat, key=lambda nama: (-len(lewat[nama]), nama))

print(saran("Ayu", set()))       # ['Deni', 'Eka']
print(saran("Ayu", {"Deni"}))    # ['Eka']
```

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

Tutup petak tengah dengan mengganti baris kedua menjadi `"###"`. Hasil `None` berarti jalan terputus. Saat pemain berpindah atau tembok berubah, peta jarak lama perlu diperbarui.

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
