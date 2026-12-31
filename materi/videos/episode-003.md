---
episode: "003"
series: DSA Made Simple
brand: CodeAMPP
title: "Best Case, Average Case, dan Worst Case: Seberapa Cepat Algoritma Kita?"
level: Pemula
chapter: "01"
session: 3
section: "1.7 Terbaik, rata-rata, dan terburuk"
web_url: "https://data-structure-algorithm-jade.vercel.app/#bab-01/3"
primary_language: Python
voice_over: id
subtitle: en
target_duration: "05:50"
---

# CodeAMPP — Episode 003: Best Case, Average Case, dan Worst Case

## Tujuan belajar

- Menelusuri pencarian linear dan membedakan indeks dari jumlah pemeriksaan.
- Menghitung rata-rata dengan asumsi yang jelas, termasuk saat target mungkin tidak ada.
- Membedakan skenario masukan dari notasi pertumbuhan biaya.

## Naskah per segmen

### 00:00–00:30 | Daftar sama, pekerjaan berbeda

**Visual:** Tampilkan enam paket sesuai simulasi web. Tiga kurir membawa kartu `108`, `102`, dan `999`. Jangan pindahkan paket di antara pencarian.

**Narasi (ID):** Ada enam paket di meja. Kurir pertama mencari nomor 108. Kurir kedua mencari 102. Kurir ketiga mencari 999. Mereka mulai dari kiri dan mengikuti aturan yang sama. Siapa yang selesai paling cepat? Dan kenapa dua orang bisa bekerja sama lama, padahal salah satunya pulang tanpa paket?

**Subtitle (EN):** Six parcels are on the table. The first courier wants 108, the second wants 102, and the third wants 999. They all start on the left and follow the same rule. Who finishes first? And why might two people do the same amount of work even if one leaves empty-handed?

### 00:30–01:30 | Hitung yang diperiksa

**Visual:** Sorot `enumerate`, penghitung, lalu dua jalur `return`. Jalankan target 105. Tunjukkan indeks di atas kartu dan hitungan di bawah. Berhenti sebelum paket 102.

```python
def cari(paket, target):
    diperiksa = 0
    for posisi, nomor in enumerate(paket):
        diperiksa += 1
        if nomor == target:
            return posisi, diperiksa
    return None, diperiksa

meja = [108, 103, 101, 110, 105, 102]
print(cari(meja, 105))  # (4, 5)
print(cari(meja, 999))  # (None, 6)
```

**Narasi (ID):** Di episode sebelumnya kita menghitung pekerjaan, bukan detik. Sekarang satu langkah berarti satu perbandingan nomor paket. Algoritmanya bernama linear search. Kita membaca dari kiri dan berhenti begitu nomor yang dicari ditemukan.

Di Python, `enumerate` memberi posisi sekaligus nomor paket. Sebelum membandingkan nomor, kita tambah penghitung satu kali. Coba cari 105. Baca 108, 103, 101, 110, lalu 105. Ketemu! Fungsi mengembalikan dua angka, empat dan lima.

Kenapa bukan lima dan lima? Posisi pertama bernomor nol, tapi membaca posisi itu sudah dihitung satu pemeriksaan. Kalau tidak ada yang cocok, kita mengembalikan `None` untuk posisi, bersama jumlah pemeriksaan yang sudah dilakukan.

**Subtitle (EN):** Last time we counted work, not seconds. Today one step means comparing one parcel number. This algorithm is called linear search. We read from the left and stop at the first match.

In Python, `enumerate` gives us both the position and the parcel number. Before each comparison we increment the counter. Try 105. Read 108, 103, 101, 110, then 105. Found it! The function returns two numbers: four and five.

Why not five and five? The first position is zero, but reading it already counts as one check. If nothing matches, we return `None` for the position along with the number of checks.

### 01:30–02:25 | Dua ujung kemungkinan

**Visual:** Ulangi dari keadaan awal. Tampilkan hasil `108 → (0, 1)`, `102 → (5, 6)`, `999 → (None, 6)`. Perpanjang meja hanya setelah ketiga hasil terlihat.

**Narasi (ID):** Sekarang kembali ke para kurir. Nomor 108 ada di posisi pertama. Satu pemeriksaan saja. Ini best case, kondisi paling ringan untuk daftar yang tidak kosong. Kalau kita tambahkan seribu paket di belakangnya, tetap satu pemeriksaan. Pertumbuhannya O satu.

Nomor 102 ada di ujung. Enam pemeriksaan. Bagaimana dengan 999? Kita belum bisa bilang tidak ada sebelum melihat paket terakhir. Jadi enam juga. Hasilnya berbeda, tetapi biayanya sama.

Keduanya contoh worst case untuk daftar ini. Pada daftar berisi n paket, paling banyak ada n pemeriksaan. Biaya terburuknya O n. Yang kita bandingkan tadi adalah kemungkinan berbeda pada ukuran input yang sama.

**Subtitle (EN):** Back to our couriers. Number 108 is first. Just one check. That's the best case for a nonempty list. Add a thousand parcels at the end and it's still one check. That's O(1).

Number 102 is last. Six checks. What about 999? We can't rule it out until we see the last parcel. Six checks again. Different results, same cost.

Both are worst cases for this list. With n parcels, we need at most n checks. Worst-case time is O(n). We compared different possibilities at the same input size.

### 02:25–03:45 | Rata-rata bukan paket tengah

**Visual:** Enam kartu permintaan berbeda, semuanya ada dan sama mungkin. Gambar enam batang dengan tinggi 1–6. Pasangkan ujung kiri dan kanan. Tampilkan rumus setelah penonton menebak.

```text
Nomor          108   103   101   110   105   102
Pemeriksaan      1     2     3     4     5     6
Jumlah         1 + 2 + 3 + 4 + 5 + 6 = 21
Rata-rata      21 / 6 = 3,5
```

**Narasi (ID):** Lalu bagaimana kalau kita diminta memperkirakan beban kerja rata-rata? Kita butuh informasi tambahan. Anggap nomor paket unik, paket yang diminta pasti ada, dan setiap posisi punya peluang yang sama untuk diminta. Setiap pencarian dimulai lagi dari kiri, dengan susunan meja yang sama.

Untuk posisi pertama, biayanya satu. Untuk posisi kedua, dua. Begitu seterusnya sampai enam. Kalau setiap nomor dicari sekali, totalnya dua puluh satu. Bagi enam, hasilnya tiga setengah pemeriksaan per pencarian. Tidak ada kurir yang membaca setengah label. Angka itu menggambarkan rata-rata banyak pencarian.

Coba pasangkan satu dengan enam, dua dengan lima, lalu tiga dengan empat. Setiap pasangan berjumlah tujuh. Untuk n posisi, rata-ratanya n tambah satu, dibagi dua. Ketika n membesar, setengah dari n tetap tumbuh secara linear. Jadi average case dengan asumsi tadi adalah O n, bukan O satu.

**Subtitle (EN):** How do we estimate average work? We need more information. Assume parcel numbers are unique, the requested parcel is always present, and each position is equally likely. Every search starts from the left with the same arrangement.

The first position costs one check, the second costs two, and so on up to six. Searching for each number once takes twenty-one checks. Divide by six and we get three and a half checks per search. Nobody reads half a label. That number describes the average over many searches.

Pair one with six, two with five, and three with four. Each pair adds up to seven. For n positions, the mean is n plus one, divided by two. As n grows, half of n still grows linearly. Under these assumptions, the average case is O(n), not O(1).

### 03:45–04:50 | Ketika produk tidak ditemukan

**Visual:** Ubah paket menjadi produk dengan ID yang sama. Dari 12 pencarian, enam gagal dan enam berhasil, masing-masing satu per posisi. Tampilkan `(6 × 6 + 21) / 12 = 4,75`.

**Narasi (ID):** Bayangkan sekarang kita mencari produk berdasarkan ID di katalog kecil. Separuh pengunjung memakai tautan lama ke produk yang sudah dihapus. Separuh lainnya mencari produk yang masih ada, dengan peluang merata di setiap posisi. Apakah angka tiga setengah tadi masih cocok?

Coba hitung dua belas pencarian. Enam kali gagal, masing-masing membaca enam kartu. Itu tiga puluh enam pemeriksaan. Enam kali berhasil, dengan total dua puluh satu seperti tadi. Jadi lima puluh tujuh dibagi dua belas, atau empat koma tujuh lima pemeriksaan.

Kodenya tidak berubah. Yang berubah adalah permintaannya. Di toko sungguhan, pencarian ID mungkin memakai indeks database. Angka ini hanya berlaku untuk model pencarian linear kita. Sebelum menyebut rata-rata, tanyakan dulu masukan mana yang sering muncul.

**Subtitle (EN):** Imagine looking up product IDs in a small catalog. Half the visitors follow old links to deleted products. The rest look for existing products, equally likely at each position. Does three and a half still fit?

Consider twelve searches. Six misses read six cards each. That's thirty-six checks. Six successful searches add twenty-one checks as before. Fifty-seven divided by twelve is 4.75 checks.

The code hasn't changed. The requests have. A real store might use a database index for ID lookups. These numbers describe our linear search model only. Before quoting an average, ask which inputs are common.

### 04:50–05:50 | Tantangan

**Visual:** Tampilkan kartu `#103`, daftar kosong, lalu tiga label kompleksitas. Jeda empat detik sebelum setiap jawaban. Akhiri pada simulasi sesi 3.

**Narasi (ID):** Sekarang giliranmu. Apa dua angka yang dikembalikan kalau targetnya 103? Posisinya satu, jumlah pemeriksaannya dua. Kalau daftarnya kosong? Tidak ada posisi dan tidak ada pemeriksaan. Hasilnya `None` dan nol.

Satu pertanyaan lagi. Kalau setiap permintaan selalu mencari paket pertama, apakah rata-ratanya masih tiga setengah? Tidak. Sekarang rata-ratanya satu. Asumsinya sudah berubah.

Jadi best, average, dan worst case menjelaskan skenario yang kita ukur. Big O menjelaskan batas pertumbuhan biayanya. Big O tidak otomatis berarti worst case. Coba ganti target di sesi Waktu dan Memori di Ruang DSA. Episode berikutnya, kita akan menghitung berapa banyak data yang harus disimpan selama program bekerja.

**Subtitle (EN):** Your turn. Which two numbers do we get for 103? Position one and two checks. What if the list is empty? No position and no checks. The result is `None` and zero.

One more question. If every request is for the first parcel, is the average still three and a half? No. Now it's one. The assumptions changed.

Best, average, and worst case describe the scenarios we measure. Big O bounds the growth of their costs. It doesn't automatically mean worst case. Try changing the target in the Time and Memory session on Ruang DSA. Next, we'll count how much data a program needs to keep while it works.

## Acuan dan referensi

Ruang kerja pencarian O(1), tanpa membuat salinan daftar. Saat memperagakan rata-rata, kembalikan setiap paket ke posisi awal. Pada data berulang, fungsi berhenti di kecocokan pertama.

- [Ruang DSA — Waktu & memori](https://data-structure-algorithm-jade.vercel.app/#bab-01/3)
- [Ruang DSA — Kode pencarian di 1.3](https://data-structure-algorithm-jade.vercel.app/#bab-01)
- [NIST — Linear search](https://xlinux.nist.gov/dads/HTML/linearSearch.html)
- [Python — Looping techniques](https://docs.python.org/3/tutorial/datastructures.html#looping-techniques)
