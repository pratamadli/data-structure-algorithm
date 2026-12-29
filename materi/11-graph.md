# Graph & pencarian rute

## Sesi 1: BFS & DFS

Dari halte A ke D ada bus langsung 9 menit. Lewat B dan C perlu tiga perjalanan pendek, total 5 menit. Rute “terpendek” ternyata tergantung apa yang ingin kamu hemat.

### 11.1 Titik, hubungan, dan harga perjalanan

**Graph** adalah kumpulan simpul (*vertex*) dan hubungan (*edge*). Hubungan bisa berarah seperti mengikuti akun atau dua arah seperti pertemanan. Angka pada hubungan disebut bobot. Di sini semua jalan searah, bobotnya menit.

```text
A ───────── 9 ────────→ D
│                       ↑
2                       1
↓                       │
B ───────── 2 ────────→ C
```

**Adjacency list** mencatat tetangga per simpul: `A: [(B,2), (D,9)]`. Ruang O(V + E) untuk V simpul dan E hubungan. Cocok jika tiap titik hanya terhubung ke sedikit titik lain.

**Adjacency matrix** menyediakan tabel V × V. Baris A dengan kolom A,B,C,D berisi `[-, 2, -, 9]`. Membaca hubungan langsung O(1), tetapi memori O(V²). Gunakan penanda khusus untuk tidak terhubung karena bobot nol bisa sah.

### 11.2 BFS dan DFS: menyebar atau menyelam?

**Breadth First Search** seperti riak air: lihat semua tetangga satu langkah, lalu dua langkah. Gunakan [queue](06-queue.md). Dari A, B dan D sama-sama satu langkah. BFS memilih bus langsung bila tujuan kita meminimalkan jumlah perjalanan.

```python
from collections import deque

jalan = {"A": [("B", 2), ("D", 9)], "B": [("C", 2)],
         "C": [("D", 1)], "D": []}
jarak = {"A": 0}
antrean = deque(["A"])
while antrean:
    asal = antrean.popleft()
    for tujuan, menit in jalan[asal]:
        if tujuan not in jarak:
            jarak[tujuan] = jarak[asal] + 1
            antrean.append(tujuan)
print(jarak["D"])  # 1 perjalanan
```

Tandai saat masuk antrean supaya dua teman tidak mendaftarkan orang yang sama. **Depth First Search** mengikuti satu jalur sampai buntu lalu mundur, seperti menjelajah labirin. Gunakan rekursi atau stack. Jika memilih B dulu, DFS mengunjungi A, B, C, D. Ia tidak menjamin jalur terpendek. Keduanya O(V + E) untuk adjacency list saat menjelajahi seluruh graph.

```python
tetangga = {"A": ["B", "D"], "B": ["C"], "C": ["D"], "D": []}
dikunjungi = set()

def telusuri(titik):
    if titik in dikunjungi:
        return
    dikunjungi.add(titik)
    print(titik)
    for tujuan in tetangga[titik]:
        telusuri(tujuan)

telusuri("A")  # A, B, C, D
```

<details>
<summary>Jika ditambahkan jalan D → A, apakah DFS berjalan selamanya?</summary>

Tidak. A sudah ditandai sebelum DFS mengejar cabang B. Ketika kembali ke A, fungsi langsung berhenti. Namun daftar kunjungan saja tidak bisa membedakan jalur yang berputar dan dua jalur yang sekadar bertemu di D.

</details>

## Sesi 2: Rute tercepat

Bus langsung butuh 9 menit. Jalur lewat dua halte lain hanya butuh 5 menit. Kita perlu memprioritaskan **total biaya sejak titik awal**, bukan hanya memilih jalan berikutnya yang paling pendek.

### 11.3 Dijkstra: hitung menit, bukan ruas

```text
A ── 9 ────────────→ D
A ── 2 → B ── 2 → C ── 1 → D
```

Catat waktu terbaik sementara. Dari A, B butuh 2 dan D butuh 9. Ambil kandidat termurah, B. Melalui B, C bisa dicapai dalam 4. Melalui C, waktu ke D membaik dari 9 menjadi 5. Proses memperbaiki perkiraan ini disebut **relaksasi**.

```python
from heapq import heappush, heappop

def tercepat(jalan, awal):
    waktu = {awal: 0}
    lewat = {}
    antrean = [(0, awal)]
    while antrean:
        total, titik = heappop(antrean)
        if total != waktu[titik]:
            continue
        for tujuan, biaya in jalan[titik]:
            baru = total + biaya
            if baru < waktu.get(tujuan, float("inf")):
                waktu[tujuan] = baru
                lewat[tujuan] = titik
                heappush(antrean, (baru, tujuan))
    return waktu, lewat

jalan = {"A": [("B", 2), ("D", 9)], "B": [("C", 2)],
         "C": [("D", 1)], "D": []}
waktu, lewat = tercepat(jalan, "A")
tujuan = "D"
if tujuan in waktu:
    print(waktu[tujuan])  # 5
    rute = [tujuan]
    while rute[-1] != "A":
        rute.append(lewat[rute[-1]])
    print(" → ".join(reversed(rute)))  # A → B → C → D
else:
    print("Rute tidak tersedia")
```

Ikuti `lewat` dari D ke C ke B ke A, lalu balik untuk menampilkan rute. Entri 9 menit masih di heap tapi dilewati karena sudah usang. Pada graph sederhana dengan heap, biayanya O((V + E) log V). Dijkstra mensyaratkan bobot **tidak negatif**: rute yang sudah termurah tidak akan dikalahkan lewat jalan yang tiba-tiba mengurangi biaya.

### 11.4 Saat ada biaya negatif

**Bellman-Ford** mencoba memperbaiki jarak lewat semua sisi berulang kali, paling banyak V − 1 putaran untuk jalur sederhana. Jika pada putaran tambahan masih bisa membaik dari titik yang terjangkau, ada siklus berbobot total negatif yang bisa dicapai. Untuk tujuan yang dapat dijangkau dari siklus itu, tidak ada biaya minimum terbatas. Biaya algoritma O(VE); waktu perjalanan biasa tidak membutuhkannya.

<details>
<summary>Berapa waktu terbaik jika jalan B ke C ditutup? Bagaimana jika jalan langsung juga ditutup?</summary>

Tinggal 9 menit lewat jalan langsung. Jika keduanya tutup, D tidak terjangkau. Jangan membaca `waktu["D"]` sebelum memastikan D ada. Nol berarti tujuan sudah tercapai tanpa biaya.

</details>

## Sesi 3: Dependensi AI

Pekerja pertama sudah memecah dokumen. Pekerja kedua belum selesai membuat metadata. Kapan aman menyimpan hasil pencarian? Kita perlu melihat **semua prasyarat**, bukan sekadar pekerjaan pertama yang selesai.

### 11.5 Urutkan pekerjaan

`Unduh → Pecah teks → Buat embedding → Simpan indeks`. Jika “Simpan indeks” juga perlu metadata dari langkah terpisah, tunggu kedua prasyaratnya. **Topological sort** menghasilkan urutan yang menghormati semua panah.

1. Hitung jumlah prasyarat tiap tugas. Masukkan yang nol ke antrean.
2. Ambil satu, catat ke urutan, kurangi hitungan semua penerusnya. Masukkan penerus yang kini nol.
3. Jika antrean kosong sebelum semua tercatat, ada siklus. Contoh: Unduh menunggu Simpan, padahal Simpan menunggu Unduh.

Ini cara mendeteksi siklus **berarah**. Pada DFS berarah, tanda siklus adalah panah kembali ke simpul yang masih aktif di jalur saat ini, bukan sembarang simpul yang pernah dikunjungi.

### 11.6 Jalankan pemeriksaan sebelum memulai

```python
from graphlib import TopologicalSorter, CycleError

butuh = {
    "Unduh": [],
    "Pecah": ["Unduh"],
    "Metadata": ["Unduh"],
    "Embedding": ["Pecah"],
    "Simpan": ["Metadata", "Embedding"],
}
try:
    print(list(TopologicalSorter(butuh).static_order()))
except CycleError as error:
    print("Prasyarat melingkar:", error.args[1])
```

Berbeda dari daftar jalan, di sini setiap kunci mencantumkan **pendahulu**, bukan penerus. Urutan yang sah tidak selalu tunggal. Setelah Unduh selesai, Metadata dan Pecah boleh berjalan bersama. Membuat urutan saja belum menjalankan tugas; penjadwal tetap perlu memeriksa keberhasilan aktual.

Ubah prasyarat Unduh menjadi `["Simpan"]`. Sebelum menjalankan ulang, prediksi ada berapa tugas yang bisa dimulai.

<details>
<summary>Lihat pembahasan</summary>

Nol. Semua tugas menunggu sesuatu. Menambah pekerja tidak bisa memperbaiki siklus seperti ini. Putuskan ketergantungan yang salah, misalnya bedakan indeks lama yang sudah tersedia dan indeks baru yang akan dibuat.

</details>
