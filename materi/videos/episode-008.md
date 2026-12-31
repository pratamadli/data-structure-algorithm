---
episode: "008"
series: DSA Made Simple
brand: CodeAMPP
title: "Static Array vs Dynamic Array — How Does an Array Grow?"
level: Pemula
chapter: "02"
session: 2
section: "2.5 Array statis dan dinamis: ke mana angka kelima masuk?"
web_url: "https://data-structure-algorithm-jade.vercel.app/#bab-02/2"
primary_language: Python
voice_over: id
subtitle: en
target_duration: "06:35"
---

# CodeAMPP — Episode 008: Bagaimana array tumbuh?

## Tujuan belajar

- Membedakan ukuran tetap, panjang data, dan kapasitas penyimpanan.
- Menelusuri alokasi, penyalinan, dan penambahan dengan atau tanpa resize.
- Menjelaskan amortisasi serta batas model saat memuat produk tambahan.

## Naskah per segmen

### 00:00–00:30 | Barang kelima

**Visual:** Empat kotak berisi 10, 20, 30, 40. Kartu 50 berhenti di sampingnya. Sorot ujung rak yang sudah tertutup.

**Narasi (ID):** Di episode sebelumnya, kita menambahkan lima puluh di ujung daftar. Tidak ada angka lama yang berganti indeks. Tapi lihat rak ini. Empat tempatnya sudah terisi. Kalau tidak ada tempat kelima, di mana kita menaruh lima puluh? Apakah empat angka lama benar-benar tidak perlu dipindahkan?

**Subtitle (EN):** Last time we added fifty at the end of a list. None of the original numbers changed index. But look at this shelf. All four spaces are taken. If there's no fifth space, where do we put fifty? Can the four original numbers really stay where they are?

### 00:30–01:25 | Ukuran tetap, isi bisa berubah

**Visual:** Tampilkan blok empat slot dengan batas tegas dan blok lain di sebelahnya. Ganti 20 dengan 25 lalu kembalikan ke 20. Jangan perpanjang blok pertama.

**Narasi (ID):** Saat membuat array, kita perlu menyediakan ruang di memori. Proses ini disebut alokasi. Bayangkan kita memesan empat loker yang berjajar. Loker di sebelahnya mungkin sudah dipakai orang lain.

Pada model array statis, jumlah slot ditentukan ketika array dibuat. Kita tetap bisa mengganti dua puluh dengan dua puluh lima. Yang tetap adalah jumlah tempatnya, bukan nilai di dalamnya.

Sekarang kembalikan dua puluh. Kita ingin menyimpan semua angka lama sekaligus satu angka baru. Empat tempat tidak cukup. Kita bisa memesan deretan loker lain yang lebih panjang. Array dinamis bisa mengurus pekerjaan itu untuk kita.

**Subtitle (EN):** When creating an array, we need to reserve space in memory. This is called allocation. Imagine reserving four lockers in a row. The next locker may already belong to someone else.

In the static array model, the number of slots is set when we create the array. We can still replace twenty with twenty-five. What's fixed is the number of spaces, not the values inside them.

Now put twenty back. We want to keep all the original numbers plus one more. Four spaces aren't enough. We could reserve a longer row of lockers elsewhere. A dynamic array can handle that work for us.

### 01:25–02:40 | Dua angka yang berbeda

**Visual:** Jalankan simulasi resize di bagian 2.5. Ikuti penghitung panjang dan kapasitas rak aktif. Salin 10, 20, 30, 40 satu per satu, lalu tahan di langkah 6 pada `4 / 8` sebelum memasukkan 50. Tampilkan baris `6 / 8` hanya saat membahas 60 di segmen berikutnya.

```text
                          panjang  kapasitas
[10 20 30 40]                4         4
[10 20 30 40  ·  ·  ·  ·]    4         8
[10 20 30 40 50  ·  ·  ·]    5         8
[10 20 30 40 50 60  ·  ·]    6         8
```

**Narasi (ID):** Perhatikan dua penghitung. Length, atau panjang, menghitung elemen yang kita simpan. Capacity, atau kapasitas, menghitung seluruh slot yang tersedia sebelum kita perlu memperbesar ruang. Pada awalnya, keduanya empat.

Untuk contoh ini, saat penuh kita pesan ruang dua kali lebih besar. Ada delapan slot baru. Salin sepuluh ke indeks nol, dua puluh ke indeks satu, tiga puluh ke indeks dua, dan empat puluh ke indeks tiga. Lokasinya di memori berubah, tetapi indeksnya tetap.

Sekarang kita gunakan rak baru. Berapa panjangnya sebelum lima puluh masuk? Masih empat, meskipun kapasitasnya delapan. Masukkan lima puluh di indeks empat. Panjangnya lima, tersisa tiga slot kosong. Seluruh proses memperbesar ruang tadi disebut resize. Ruang lama bisa dilepas setelah tidak dipakai lagi.

**Subtitle (EN):** Watch the two counters. Length counts the elements we're storing. Capacity counts all the slots available before we need to grow. Initially both are four.

In this example, when we run out of room, we reserve twice as much space. We have eight new slots. Copy ten to index zero, twenty to index one, thirty to index two, and forty to index three. Their locations in memory change, but their indices stay the same.

Now we use the new shelf. What's the length before fifty goes in? Still four, even though the capacity is eight. Put fifty at index four. The length is five, leaving three spare slots. That process of growing the storage is called resizing. The old space can be released once it's no longer in use.

### 02:40–03:40 | Ikuti angka 60 di Python

**Visual:** Jalankan program sekali. Tunjukkan dua iterasi `for` yang masing-masing memeriksa `if`. Sorot alokasi dan loop salin hanya untuk 50. Untuk 60, lompat ke penulisan di indeks 5. Cetak `5 8`, lalu `6 8`.

```python
slot = [10, 20, 30, 40]
panjang = 4
for nilai in [50, 60]:
    if panjang == len(slot):
        baru = [None] * (2 * len(slot))
        for i in range(panjang):
            baru[i] = slot[i]
        slot = baru
    slot[panjang] = nilai
    panjang += 1
    print(panjang, len(slot))  # 5 8 lalu 6 8
```

**Narasi (ID):** Kita peragakan dengan Python. Di sini kita sengaja membuat daftar untuk menggambar semua slot. None menandai tempat kosong. Variabel panjang memberi tahu kita berapa tempat yang benar-benar kita gunakan.

Saat lima puluh datang, panjang sama dengan jumlah slot. Kita masuk ke bagian yang membuat daftar baru dan menyalin isi lama. Sesudah penambahan pertama, program mencetak lima dan delapan.

Sekarang enam puluh datang. Apakah lima sama dengan delapan? Tidak. Lewati seluruh bagian penyalinan. Langsung tulis enam puluh di indeks lima, lalu naikkan panjang menjadi enam. Kapasitas tetap delapan. Kali ini kita tidak perlu memesan ruang tambahan.

**Subtitle (EN):** Let's model this in Python. We're deliberately using a list to draw every slot. None marks an empty space. The length variable tells us how many spaces we're actually using.

When fifty arrives, the length equals the number of slots. We enter the block that creates a new list and copies the old contents. After the first addition, the program prints five and eight.

Now sixty arrives. Does five equal eight? No. Skip the entire copying block. Write sixty directly at index five and increase the length to six. Capacity stays at eight. This time we don't need to reserve more space.

### 03:40–04:55 | Siapa yang membayar biaya salin?

**Visual:** Mulai ulang dari panjang 0, kapasitas 4. Beri tanda pada penambahan ke-5, 9, dan 17. Pisahkan 17 penulisan data baru dari `4 + 8 + 16 = 28` salinan lama. Jangan labeli jumlahnya sebagai waktu nyata.

**Narasi (ID):** Kalau satu kali resize bisa menyalin semua elemen, kenapa kita bilang append murah? Coba mulai dari rak kosong berkapasitas empat. Tambahkan tujuh belas barang satu demi satu.

Barang kelima membuat kita menyalin empat barang lama. Barang kesembilan membuat kita menyalin delapan. Barang ketujuh belas membuat kita menyalin enam belas. Jadi selain menulis tujuh belas barang baru, kita membuat dua puluh delapan salinan.

Kapasitas yang bertambah dengan faktor tetap seperti ini disebut pertumbuhan geometris. Dengan penggandaan, total salinan masih kurang dari dua kali jumlah penambahan. Total pekerjaan untuk n penambahan dari kosong tumbuh secara linear. Bagi dengan n, kita mendapatkan O satu secara amortisasi. Satu operasi saat penuh tetap bisa membutuhkan waktu O n.

**Subtitle (EN):** If one resize can copy every element, why call append cheap? Start with an empty shelf that holds four items. Add seventeen items one at a time.

The fifth item makes us copy four old items. The ninth makes us copy eight. The seventeenth makes us copy sixteen. So in addition to writing seventeen new items, we make twenty-eight copies.

Increasing capacity by a fixed factor like this is called geometric growth. With doubling, the total number of copies stays below twice the number of additions. Total work for n additions starting from empty grows linearly. Divide by n and we get amortized O(1). A single operation when full can still take O(n) time.

### 04:55–06:00 | Dari append ke Load More

**Visual:** Ganti rak buatan dengan daftar biasa. Tampilkan `len(numbers) ↔ numbers.length` dan `append ↔ push`. Gunakan 10, 20, 30 sebagai ID produk. Tekan **Load More**, lalu bedakan produk yang tersimpan dari kartu yang terlihat.

```python
numbers = []
numbers.append(10)
numbers.append(20)
numbers.append(30)
print(len(numbers))  # 3
```

**Narasi (ID):** Di aplikasi biasa, kita cukup memanggil append. Masukkan tiga ID produk. Python melaporkan panjang tiga. Untuk array JavaScript yang sama, kita pakai push dan membaca properti length. Hasilnya juga tiga. Kita tidak sedang mengukur kapasitas internal. Penggandaan tadi hanya contoh, bukan aturan semua mesin JavaScript atau list Python.

Di katalog, tombol Load More bisa membawa satu halaman produk tambahan. Kita tetap perlu memproses setiap produk. Kalau kita membuat daftar baru agar versi lama tidak berubah, referensi produk lama juga ikut disalin.

Pagination membatasi data per permintaan. Daftar virtual membatasi kartu yang dirender di layar. Keduanya tidak otomatis menghapus data lama yang masih kita simpan.

**Subtitle (EN):** In a regular app, we just call append. Add three product IDs. Python reports a length of three. For the equivalent JavaScript array, we use push and read the length property. We also get three. We're not measuring internal capacity. Doubling was just an example, not a rule for all JavaScript engines or Python lists.

In a catalog, the Load More button can bring in another page of products. We still need to process each product. If we create a new list to keep the old version unchanged, we also copy references to the old products.

Pagination limits data per request. A virtualized list limits the cards rendered on screen. Neither automatically removes old data we're still holding.

### 06:00–06:35 | Kapan harus pindah lagi?

**Visual:** Tahan pada `6 / 8`. Isikan dua tempat tersisa sebelum menunjukkan penambahan ke-9. Tampilkan tautan sesi 2, lalu deretan angka terurut untuk episode 009.

**Narasi (ID):** Kembali ke enam elemen dan delapan slot. Berapa penambahan lagi tanpa resize? Dua. Yang kesembilan baru memicu penyalinan. Jadi panjang menghitung isi, kapasitas menghitung seluruh tempat, dan biaya salin terbagi pada banyak penambahan.

Coba ulangi simulasi di Ruang DSA, Bab dua sesi kedua. Berikutnya, kalau angkanya sudah terurut, bisakah kita mencari tanpa memeriksa satu per satu? Kita akan mencoba binary search.

**Subtitle (EN):** Back to six elements and eight slots. How many more additions can we make without resizing? Two. The ninth element triggers copying. So length counts the contents, capacity counts all the spaces, and the copying cost is spread over many additions.

Replay the simulation in Ruang DSA, chapter two, session two. Next, if the numbers are sorted, can we search without checking them one by one? We'll try binary search.

## Acuan dan referensi

Gunakan kapasitas awal positif. Contoh `slot` menggambar kapasitas model, bukan kapasitas tersembunyi CPython. Dalam model alokasi dan salin, blok lama dan baru sementara membutuhkan O(n) ruang saat penuh. Inisialisasi blok baru juga mengikuti deret geometris. Analisis amortisasi berlaku untuk rangkaian append, bukan biaya render atau salinan immutable.

- [Ruang DSA — Sisip & hapus, 2.5](https://data-structure-algorithm-jade.vercel.app/#bab-02/2)
- [Open Data Structures — ArrayStack, resizing and amortized analysis](https://opendatastructures.org/ods-python/2_1_ArrayStack_Fast_Stack_O.html)
- [Python FAQ — How are lists implemented in CPython?](https://docs.python.org/3/faq/design.html#how-are-lists-implemented-in-cpython)
- [MDN — Array: length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length)
- [React — Updating arrays in state](https://react.dev/learn/updating-arrays-in-state)
