---
episode: "013"
series: DSA Made Simple
brand: CodeAMPP
title: "Heap Operations Part 1: Insert dan Bubble Up — Cara Menambahkan Data ke Heap"
level: Pemula
chapter: "10"
session: 2
section: "10.3 Jaga bentuk dahulu, lalu perbaiki urutan"
web_url: "https://data-structure-algorithm-jade.vercel.app/#bab-10/insert"
primary_language: Python
voice_over: id
subtitle: en
target_duration: "06:10"
---

# CodeAMPP — Episode 013: Insert dan Bubble Up

## Tujuan belajar

- Menentukan posisi awal elemen baru agar bentuk binary heap tetap lengkap.
- Menelusuri pertukaran saat `insert(5)` dan menerapkannya dalam Python.
- Menjelaskan kapan bubble up berhenti, biaya operasinya, dan perbedaannya pada Max Heap.

## Naskah per segmen

### 00:00–00:30 | Pendatang baru

**Visual:** Tampilkan Min Heap `[10, 20, 30, 40, 50]` dan kartu 5 di luar pohon. Tahan kartu di dekat akar tanpa menimpa 10.

**Narasi (ID):** Lima pekerjaan sedang mengantre. Yang paling mendesak punya angka prioritas sepuluh. Tiba-tiba datang pekerjaan baru dengan angka lima. Kita tahu lima harus berakhir di akar Min Heap. Tapi kalau langsung kita taruh di sana, ke mana perginya sepuluh? Mari kita ikuti perjalanan lima dari bawah.

**Subtitle (EN):** Five tasks are waiting. The most urgent one has priority ten. Suddenly a new task arrives with priority five. We know five has to end up at the root of the min-heap. But if we put it there right away, where does ten go? Let's follow five from the bottom.

### 00:30–01:25 | Cari tempat kosong berikutnya

**Visual:** Sorot simpul per tingkat dari kiri ke kanan. Perlihatkan `append(5)` di ujung list, lalu sorot garis `30 → 5` yang melanggar aturan.

```text
        10                   10
       /  \                 /  \
     20    30             20    30
    /  \                 /  \   /
   40  50               40  50 5

[10, 20, 30, 40, 50] → [10, 20, 30, 40, 50, 5]
```

**Narasi (ID):** Ingat dua aturan binary heap yang kita pakai. Pertama, semua tingkat sebelum tingkat terakhir penuh. Tingkat terakhir diisi dari kiri ke kanan. Kedua, untuk Min Heap, setiap parent harus lebih kecil atau sama dengan masing-masing anaknya.

Kita jaga bentuknya dulu. Empat puluh dan lima puluh sudah menempati kedua tempat di bawah dua puluh. Tempat kosong berikutnya ada di sebelah kiri bawah tiga puluh. Taruh lima di situ.

Kalau kita lihat array di bawah pohon, langkah ini hanya menambahkan satu elemen di ujung. Bentuknya benar, tapi ada satu masalah. Tiga puluh lebih besar dari lima.

**Subtitle (EN):** Remember the two rules for the binary heap we're using. First, every level before the last is full. We fill the last level from left to right. Second, in a min-heap, each parent must be less than or equal to each of its children.

Let's preserve the shape first. Forty and fifty already occupy both spots under twenty. The next open spot is the left child of thirty. Put five there.

Look at the array below the tree. All we've done is add one element at the end. The shape is right, but there's one problem. Thirty is greater than five.

### 01:25–02:40 | Dua pertukaran menuju akar

**Visual:** Ikuti simulasi 10.3. Pertahankan label indeks pada tempatnya. Gerakkan hanya nilai. Beri jeda sebelum tiap pertukaran, lalu perbarui pohon dan array bersamaan.

```text
indeks     0   1   2   3   4   5
append    [10, 20, 30, 40, 50, 5]
5 ↔ 30    [10, 20, 5, 40, 50, 30]
5 ↔ 10    [5, 20, 10, 40, 50, 30]
```

**Narasi (ID):** Kita perbaiki hubungan yang bermasalah dengan bubble up, atau sift up. Mulai dari lima di indeks lima. Kebetulan nilai dan indeksnya sama. Untuk mencari indeks parent, kurangi indeks sekarang dengan satu, lalu bagi dua dan bulatkan ke bawah. Hasilnya dua. Di indeks dua ada tiga puluh.

Lima lebih kecil dari tiga puluh, jadi tukar keduanya. Sekarang tiga puluh ada di bawah. Lima pindah ke indeks dua. Apakah kita sudah selesai?

Hitung lagi dari posisi baru. Dua dikurangi satu, dibagi dua, lalu dibulatkan ke bawah, hasilnya nol. Di indeks nol ada sepuluh. Karena lima lebih kecil, tukar sekali lagi.

Sekarang lima ada di akar. Sepuluh menggantikan lima sebagai parent dari tiga puluh. Lihat cabang kiri. Dua puluh, empat puluh, dan lima puluh sama sekali tidak berpindah.

**Subtitle (EN):** We fix the broken link with bubble up, also called sift up. Start with five at index five. The value and the index happen to be the same. To find the parent's index, subtract one from the current index, divide by two, and round down. That gives us two. Index two holds thirty.

Five is smaller than thirty, so swap them. Thirty is now at the bottom. Five moves to index two. Are we done yet?

Calculate again from the new position. Two minus one, divided by two and rounded down, gives us zero. Index zero holds ten. Since five is smaller, swap again.

Five is now at the root. Ten takes its place as the parent of thirty. Look at the left branch. Twenty, forty, and fifty haven't moved at all.

### 02:40–04:00 | Menulis insert dalam Python

**Visual:** Jalankan contoh lengkap. Sorot `append`, `while`, kondisi `break`, lalu `index = parent`. Bekukan hasil sebelum dan sesudah `insert(5)` untuk dicocokkan dengan simulasi.

```python
class MinHeap:
    def __init__(self):
        self.heap = []

    def peek(self):
        return self.heap[0] if self.heap else None

    def insert(self, value):
        self.heap.append(value)
        index = len(self.heap) - 1
        while index > 0:
            parent = (index - 1) // 2
            if self.heap[parent] <= self.heap[index]:
                break
            self.heap[parent], self.heap[index] = self.heap[index], self.heap[parent]
            index = parent


h = MinHeap()
print(h.peek())  # None
for value in [10, 20, 30, 40, 50]:
    h.insert(value)
print(h.heap)  # [10, 20, 30, 40, 50]
h.insert(5)
print(h.heap)  # [5, 20, 10, 40, 50, 30]
print(h.peek())  # 5
```

**Narasi (ID):** Kita tambahkan metode `insert` ke kelas MinHeap. List awalnya kosong, jadi `peek` mengembalikan `None`. Saat nilai pertama masuk, `append` menaruhnya di indeks nol. Karena sudah di akar, perulangan tidak berjalan.

Untuk setiap nilai berikutnya, mulai dari indeks terakhir, yaitu panjang list dikurangi satu. Selama indeksnya lebih besar dari nol, kita punya parent untuk dibandingkan. Kalau nilai parent lebih kecil atau sama, berhenti. Nilai yang sama tidak perlu ditukar.

Kalau tidak, Python bisa menukar isi dua posisi dalam satu baris. Jangan lupa memperbarui indeks setelahnya. Tanpa langkah itu, kita masih memeriksa tempat lama yang sudah ditinggalkan lima.

Coba jalankan. Lima angka pertama membentuk pohon awal kita. Setelah kita masukkan lima, hasil `peek` berubah dari sepuluh menjadi lima.

**Subtitle (EN):** Let's add an `insert` method to the MinHeap class. The list starts out empty, so `peek` returns `None`. When the first value comes in, `append` puts it at index zero. It's already at the root, so the loop doesn't run.

For each subsequent value, start at the last index, the length of the list minus one. As long as the index is greater than zero, we have a parent to compare against. If the parent is smaller or equal, stop. Equal values don't need to swap.

Otherwise, Python can swap the contents of two positions in one line. Remember to update the index afterward. Without that step, we'd still be checking the spot that five just left.

Give it a try. The first five numbers form our starting tree. After we insert five, the result of `peek` changes from ten to five.

### 04:00–04:55 | Seberapa jauh bisa naik?

**Visual:** Tandai satu jalur dari daun ke akar. Bandingkan `Min Heap: child < parent` dan `Max Heap: child > parent` sebagai syarat pertukaran. Tampilkan `append: O(1) amortized`.

**Narasi (ID):** Kalau nilai baru sudah cocok dengan parent, kita tidak perlu bertukar sama sekali. Kalau nilainya paling kecil, kita mungkin naik sampai akar. Setiap pertukaran membawa kita naik satu tingkat. Karena bentuk pohonnya lengkap, jumlah tingkat bertambah secara logaritmik terhadap banyaknya elemen.

Jadi bubble up membutuhkan paling banyak waktu O log n. Menambah ke ujung list Python memakan waktu O satu secara amortisasi. Artinya, biaya sesekali memperbesar list dibagi ke banyak penambahan.

Bagaimana dengan Max Heap? Jalurnya sama. Kita hanya menukar ketika anak lebih besar dari parent.

**Subtitle (EN):** If the new value already fits under its parent, we don't need any swaps. If it's the smallest, we might go all the way to the root. Each swap moves us up one level. Because the tree is complete, the number of levels grows logarithmically with the number of elements.

So bubble up takes at most O(log n) time. Appending to a Python list takes amortized O(1) time. That means the occasional cost of growing the list is spread over many insertions.

What about a max-heap? The path is the same. We just swap when the child is greater than its parent.

### 04:55–05:35 | Pekerjaan baru di antrean

**Visual:** Tampilkan enam kartu dari simulasi. Ubah label “Berikutnya: 10” menjadi “Berikutnya: 5”. Pisahkan pekerjaan yang sedang berjalan dari antrean tunggu.

**Narasi (ID):** Di antrean pekerjaan tadi, kita bisa menerima tugas baru tanpa mengurutkan ulang seluruh daftar. Dengan biaya insert O log n secara amortisasi, tugas berprioritas lima sudah siap dipilih berikutnya. Itu tidak berarti tugas yang sedang berjalan otomatis dihentikan.

Ini model sederhana sebuah priority queue. Penjadwal sungguhan juga perlu mengatur pekerjaan yang berjalan bersamaan, pembatalan tugas, dan kesempatan bagi pekerjaan yang sudah lama menunggu.

**Subtitle (EN):** In our task queue, we can accept a new task without sorting the entire list again. After an amortized O(log n) insertion, the task with priority five is ready to be selected next. That doesn't mean the task already running is automatically interrupted.

This is a simple priority queue model. A real scheduler also has to handle concurrent work, cancellations, and fairness for tasks that have been waiting a long time.

### 05:35–06:10 | Kuis dan penutup

**Visual:** Mulai dari hasil akhir. Tampilkan `insert(10)`, beri jeda lima detik, lalu tandai indeks 6 dan parent di indeks 2. Tampilkan tautan 10.3.

**Narasi (ID):** Sekarang coba masukkan sepuluh lagi. Di mana tempat awalnya? Berapa kali kita perlu menukar?

Masukkan di ujung untuk menjaga bentuk pohon. Angka baru ada di indeks enam. Nilai parent-nya juga sepuluh, jadi tidak ada pertukaran. Coba ulangi bubble up di bagian 10.3 Ruang DSA. Berikutnya, kita akan mengambil akar dan memperbaiki Min Heap dari atas ke bawah.

**Subtitle (EN):** Now try inserting another ten. Where does it start? How many swaps do we need?

Add it at the end to preserve the tree's shape. The new number is at index six. Its parent also holds ten, so there are no swaps. Try bubble up again in section 10.3 of Ruang DSA. Next time, we'll remove the root and repair the min-heap from the top down.

## Acuan dan referensi

Untuk `n` elemen setelah penambahan, bubble up melakukan paling banyak `⌊log₂ n⌋` pertukaran. Versi iteratif memakai ruang kerja O(1), di luar penyimpanan list. Batas waktu O(log n) untuk `insert` memperhitungkan `append` secara amortisasi.

- [Ruang DSA — Insert & Bubble Up, 10.3](https://data-structure-algorithm-jade.vercel.app/#bab-10/insert)
- [Cornell University — Priority Queues and Heaps](https://courses.cs.cornell.edu/cs2112/2022fa/lectures/heaps/)
- [University of Illinois — CS 225 Heaps](https://courses.physics.illinois.edu/cs225/sp2026/resources/heaps/)
