---
episode: "006"
series: DSA Made Simple
brand: CodeAMPP
title: "Arrays: Introduction & Traversal — Cara Menyimpan Banyak Data dalam Satu Variabel"
level: Pemula
chapter: "02"
session: 1
section: "2.2 Traversal: waktu kita harus membuka loker"
web_url: "https://data-structure-algorithm-jade.vercel.app/#bab-02"
primary_language: Python
voice_over: id
subtitle: en
target_duration: "06:10"
---

# CodeAMPP — Episode 006: Indeks dan traversal array

## Tujuan belajar

- Membaca indeks mulai dari nol dan menentukan batas terakhir.
- Membedakan akses langsung, pencarian linear, dan traversal penuh.
- Menampilkan nama serta harga setiap produk dalam katalog.

## Naskah per segmen

### 00:00–00:30 | Satu variabel per pengguna?

**Visual:** Tampilkan `user1`, `user2`, `user3`, `user4`. Gulir sampai `user1000`, lalu kembalikan empat nama pertama ke satu baris berlabel `users`.

**Narasi (ID):** Bayangkan aplikasi yang kamu buat baru punya empat pengguna. Kamu memberi setiap nama satu variabel. Besok ada seribu pengguna. Apa kamu mau menulis seribu nama variabel, lalu mengingat semuanya saat membuat halaman daftar pengguna? Kita bisa menyimpan semua nama itu dalam satu daftar dan mengunjunginya secara berurutan.

**Subtitle (EN):** Imagine your app has just four users. You give each name its own variable. Tomorrow you have a thousand users. Would you write a thousand variable names and remember them all when building the user list page? We can store all those names in one list and visit them in order.

### 00:30–01:30 | Empat nama, empat loker

**Visual:** Isi empat kotak dari kiri. Pasang angka 0 sampai 3 di luar kotak. Gerakkan penunjuk dua langkah dari Adli ke Budi. Sorot tiga posisi yang dibaca pada baris `print`.

```python
users = ["Adli", "Farah", "Budi", "Siti"]
print(users[0], users[1], users[3])  # Adli Farah Siti
```

**Narasi (ID):** Array menyimpan elemen dalam urutan tertentu. Di Python kita pakai list. Bayangkan empat loker berjajar. Isinya Adli, Farah, Budi, dan Siti. Angka di pintu menunjukkan posisi, atau indeks. Nama di dalamnya adalah nilai.

Kenapa pintu pertama bernomor nol? Coba berdiri tepat di depan loker Adli. Untuk mencapai Adli, kamu tidak perlu melangkah. Untuk mencapai Budi, kamu bergeser dua tempat. Jadi Budi adalah pengguna ketiga, tetapi indeksnya dua.

Sekarang baca indeks nol, satu, dan tiga. Kita mendapatkan Adli, Farah, dan Siti. Kita bisa langsung membaca Siti tanpa harus membuka loker Budi lebih dulu.

**Subtitle (EN):** An array stores elements in a particular order. In Python we'll use a list. Picture four lockers in a row. They hold Adli, Farah, Budi, and Siti. The number on each door tells us its position, or index. The name inside is the value.

Why is the first door numbered zero? Stand right in front of Adli's locker. To reach Adli, you take no steps. To reach Budi, you move two places. So Budi is the third user, but his index is two.

Now read indices zero, one, and three. We get Adli, Farah, and Siti. We can read Siti's name directly without opening Budi's locker first.

### 01:30–02:25 | Pintu yang tidak ada

**Visual:** Bedakan `len(users) = 4` dan `indeks terakhir = 3`. Tampilkan `IndexError` di samping kotak semu ke-5. Bandingkan `users[-1]` di Python dengan `users.at(-1)` di JS/TS.

**Narasi (ID):** Ada empat nama. Jadi apakah kita bisa membaca indeks empat? Coba hitung lagi nomor pintunya. Nol, satu, dua, tiga. Indeks empat berarti kita meminta nama kelima. Di Python, program akan melaporkan IndexError. Di JavaScript, pada daftar ini kita mendapatkan undefined.

Untuk daftar yang tidak kosong, indeks terakhir sama dengan panjang dikurangi satu. Python juga mengizinkan kita menghitung dari belakang. Indeks negatif satu menunjuk Siti. Kalau kamu terbiasa memakai JavaScript, gunakan metode at dengan negatif satu untuk hasil yang sama. Bagaimana kalau daftarnya kosong? Tidak ada nama terakhir yang bisa dibaca.

**Subtitle (EN):** There are four names. Can we read index four? Count the door numbers again. Zero, one, two, three. Index four would ask for a fifth name. Python raises an IndexError. In JavaScript, this list gives us undefined.

For a nonempty list, the last index is the length minus one. Python also lets us count from the end. Negative one points to Siti. If you're used to JavaScript, call the at method with negative one for the same result. What if the list is empty? There's no last name to read.

### 02:25–03:30 | Dua cara mengunjungi semua nama

**Visual:** Jalankan loop pertama sampai `3 Siti`. Tahan saat indeks berikutnya akan menjadi 4. Bersihkan panel keluaran, lalu jalankan loop kedua tanpa kolom indeks.

```python
users = ["Adli", "Farah", "Budi", "Siti"]
for i in range(len(users)):
    print(i, users[i])  # 0 Adli sampai 3 Siti
for user in users:
    print(user)  # Adli, Farah, Budi, Siti (satu per baris)
```

**Narasi (ID):** Sekarang kita ingin menampilkan semua pengguna. Proses mengunjungi elemen satu demi satu disebut traversal. Di loop pertama, kita meminta Python menghasilkan indeks dengan range. Batasnya panjang daftar, yaitu empat. Angka empat sendiri tidak ikut. Itu sebabnya kita berhenti tepat setelah mencetak tiga dan Siti.

Apakah kita selalu perlu nomor pintu? Lihat loop kedua. Kalau yang diminta hanya nama, langsung ambil satu nama di setiap putaran. Adli, Farah, Budi, lalu Siti. Di JavaScript pola ini mirip dengan for of.

Kedua loop itu pilihan alternatif. Kalau kamu menjalankan keduanya, setiap nama muncul dua kali. Kalau daftar kosong, tidak ada satu baris pun yang tercetak.

**Subtitle (EN):** Now we want to display every user. Visiting elements one by one is called traversal. In the first loop we ask Python to generate indices with range. The limit is the length of the list, four. Four itself is excluded. That's why we stop right after printing three and Siti.

Do we always need the door number? Look at the second loop. If all we need is the name, take one name directly on each iteration. Adli, Farah, Budi, then Siti. In JavaScript this is similar to for of.

These loops are alternatives. Run both and each name appears twice. If the list is empty, neither loop prints a single line.

### 03:30–04:35 | Baca Rabu atau cari tujuh?

**Visual:** Di Ruang DSA, pilih **Baca Rabu**, **Cari nilai 7**, lalu **Cari nilai 9**. Tampilkan penghitung 1, 3, 5 untuk ketiga tugas. Terakhir, pilih **Jumlahkan semua**: 4, 6, 13, 14, 19.

```python
def cari_hari(data, target):
    for i, nilai in enumerate(data):
        if nilai == target:
            return i
    return None

jual = [4, 2, 7, 1, 5]
print(cari_hari(jual, 7))  # 2
print(cari_hari(jual, 9))  # None
print(cari_hari(jual, 4))  # 0
```

**Narasi (ID):** Pindah ke toko kopi. Data penjualan dimulai dari Senin. Berapa gelas terjual hari Rabu? Langsung baca indeks dua. Hasilnya tujuh. Biayanya O satu karena kita sudah tahu posisi tujuan.

Sekarang balik pertanyaannya. Hari apa kita menjual tujuh gelas? Kita belum tahu posisinya. Dengan enumerate kita mendapat indeks sekaligus nilai. Empat, dua, tujuh. Ketemu pada pemeriksaan ketiga, di indeks dua. Kalau mencari sembilan, semua lima hari harus diperiksa sebelum kita mengembalikan None.

Mencari empat langsung menghasilkan nol. Itu jawaban yang sah. Untuk menjumlah semua penjualan, kita tidak boleh berhenti di sana. Kita perlu kelima hari untuk mendapatkan sembilan belas gelas. Traversal penuh membutuhkan waktu O n.

**Subtitle (EN):** Let's visit a coffee shop. Sales records start on Monday. How many cups did we sell on Wednesday? Read index two directly. The answer is seven. This costs O(1) because we already know where to look.

Now reverse the question. On which day did we sell seven cups? We don't know the position yet. With enumerate we get both the index and the value. Four, two, seven. We find it on the third check, at index two. To look for nine, we must check all five days before returning None.

Searching for four immediately gives us zero. That's a valid answer. To add up all sales, we can't stop there. We need all five days to get nineteen cups. A full traversal takes O(n) time.

### 04:35–05:35 | Dari data API ke katalog

**Visual:** Ubah setiap kamus menjadi satu kartu. Tampilkan `Keyboard 300000`, `Mouse 150000`, `Monitor 2500000`. Urutkan ulang berdasarkan harga dan biarkan label ID ikut berpindah.

```python
products = [
    {"id": 1, "name": "Keyboard", "price": 300000},
    {"id": 2, "name": "Mouse", "price": 150000},
    {"id": 3, "name": "Monitor", "price": 2500000},
]
for product in products:
    print(product["name"], product["price"])
# Keyboard 300000
# Mouse 150000
# Monitor 2500000
```

**Narasi (ID):** Di halaman belanja, satu loker bisa mewakili satu produk. Kali ini isinya kamus Python dengan tiga informasi: ID, nama, dan harga. Anggap daftar ini sudah kita terima dari API.

Kita ambil nama dan harga dari setiap produk. Keyboard tiga ratus ribu rupiah, Mouse seratus lima puluh ribu, lalu Monitor dua setengah juta. Di sini kita mencetak teks. Di aplikasi React, pekerjaan serupa bisa menghasilkan satu kartu untuk setiap produk.

Coba urutkan dari yang termurah. Mouse sekarang ada di depan. Posisinya berubah, tetapi ID produknya tetap dua. Itulah alasan kita menyimpan ID selain indeks.

**Subtitle (EN):** On a shopping page, one locker can represent one product. This time it holds a Python dictionary with three fields: ID, name, and price. Assume we've already received this list from an API.

We take each product's name and price. A keyboard for three hundred thousand rupiah, a mouse for one hundred and fifty thousand, then a monitor for two and a half million. Here we print text. In a React app, similar work could produce one card per product.

Try sorting by lowest price first. The mouse is now at the front. Its position has changed, but its product ID is still two. That's why we store an ID in addition to the index.

### 05:35–06:10 | Tiga pertanyaan cepat

**Visual:** Tampilkan `numbers = [10, 20, 30, 40]`. Beri jeda sebelum membuka tiap jawaban: `numbers[2] = 30`, `O(n)`, `5 − 1 = 4`. Akhiri dengan tautan Bab 02 sesi 1.

**Narasi (ID):** Lihat empat angka ini. Apa isi indeks dua? Tiga puluh. Berapa biaya mengunjungi semua elemen sekali? O n. Kalau ada lima elemen, berapa indeks terakhirnya? Empat.

Coba ganti tugas di simulasi penjualan Ruang DSA, Bab dua sesi pertama. Perhatikan kapan kita bisa berhenti. Berikutnya, kita akan menyisipkan angka di tengah daftar. Siapa saja yang harus pindah?

**Subtitle (EN):** Look at these four numbers. What's at index two? Thirty. What does it cost to visit every element once? O(n). If there are five elements, what's the last index? Four.

Try switching tasks in the sales simulation in Ruang DSA, chapter two, session one. Notice when we can stop. Next, we'll insert a number in the middle of the list. Which elements will have to move?

## Acuan dan referensi

Asumsikan daftar padat dan waktu tetap per kunjungan. Pencarian pertama O(1) jika langsung cocok, O(n) terburuk. Traversal memakai O(1) ruang kerja di luar input dan keluaran. Menyimpan n kartu membutuhkan O(n) ruang keluaran.

- [Ruang DSA — Indeks & traversal, 2.1–2.3](https://data-structure-algorithm-jade.vercel.app/#bab-02)
- [Python — Common sequence operations](https://docs.python.org/3/library/stdtypes.html#common-sequence-operations)
- [Python — Looping techniques](https://docs.python.org/3/tutorial/datastructures.html#looping-techniques)
- [MDN — Array.prototype.at()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/at)
