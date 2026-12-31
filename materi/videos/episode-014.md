---
episode: "014"
series: DSA Made Simple
brand: CodeAMPP
title: "Heap Operations Part 2: Extract Root and Bubble Down"
level: "Pemula – Menengah"
chapter: "10"
session: 3
section: "10.4 Pindahkan elemen terakhir, lalu turunkan"
web_url: "https://data-structure-algorithm-jade.vercel.app/#bab-10/extract"
primary_language: Python
voice_over: id
subtitle: en
target_duration: "06:50"
---

# CodeAMPP — Episode 014: Extract Root dan Bubble Down

## Tujuan belajar

- Membedakan `peek()` dari `extract_min()` dan menjaga bentuk pohon saat akar dihapus.
- Memilih anak yang tepat saat bubble down dan menangani kasus batas.
- Menjelaskan biaya ekstraksi dan menerapkannya pada model antrean pekerjaan backend.

## Naskah per segmen

### 00:00–00:30 | Siapa yang menggantikan akar?

**Visual:** Tampilkan Min Heap dengan akar 1. Sorot kartu 1 saat dilihat, lalu pindahkan ke tangan pekerja. Tahan gambar pada tempat kosong di akar.

**Narasi (ID):** Kemarin kita menambahkan pekerjaan ke antrean dan melihatnya naik sampai ke akar. Sekarang ada pekerja yang siap mengambil tugas paling mendesak. Kalau kita hanya melihat akar, tugas yang sama akan muncul lagi. Bagaimana cara mengeluarkannya dari antrean? Dan siapa yang akan mengisi tempat kosong di puncak?

**Subtitle (EN):** Last time we added a task to the queue and watched it rise to the root. Now a worker is ready to take the most urgent task. If we only look at the root, the same task will show up again. How do we take it out of the queue? And who fills the empty spot at the top?

### 00:30–01:30 | Simpan minimum, pindahkan elemen terakhir

**Visual:** Ikuti simulasi 10.4. Pisahkan kotak `minimum = 1` dari pohon. Animasikan 6 berpindah dari indeks 6 ke indeks 0, lalu hilangkan sel terakhir.

```text
           1                 6
         /   \             /   \
        3     2           3     2
       / \   / \         / \   /
      7   5 4   6       7   5 4

[1, 3, 2, 7, 5, 4, 6] → [6, 3, 2, 7, 5, 4]
```

**Narasi (ID):** Kita mulai dengan tujuh angka. Setiap parent lebih kecil atau sama dengan anak-anaknya. Angka terkecil, satu, ada di akar. Kalau kita panggil `peek`, hasilnya satu dan ketujuh angka tetap di tempatnya. Kalau kita panggil `extract_min`, kita juga mendapat satu, tapi hanya enam angka yang tersisa.

Simpan dulu angka satu untuk dikembalikan nanti. Lalu pindahkan angka terakhir, enam, ke akar. Kenapa yang terakhir? Karena kita bisa melepasnya tanpa meninggalkan celah di tengah tingkat terbawah.

Bentuk pohonnya sudah benar. Namun lihat kedua anak enam. Tiga dan dua sama-sama lebih kecil. Mana yang harus naik?

**Subtitle (EN):** We start with seven numbers. Each parent is less than or equal to its children. The smallest number, one, is at the root. If we call `peek`, we get one and all seven numbers stay in place. If we call `extract_min`, we also get one, but only six numbers remain.

Save one so we can return it later. Then move the last number, six, to the root. Why the last one? Because we can remove it without leaving a gap in the middle of the bottom level.

The tree's shape is right. But look at the two children of six. Three and two are both smaller. Which one should move up?

### 01:30–02:45 | Pilih anak yang lebih kecil

**Visual:** Coba pertukaran yang salah `6 ↔ 3`, tandai `3 > 2`, lalu batalkan. Jalankan dua pertukaran yang benar. Ikuti angka 6 di indeks `0 → 2 → 5`.

```text
awal    [6, 3, 2, 7, 5, 4]
6 ↔ 2   [2, 3, 6, 7, 5, 4]
6 ↔ 4   [2, 3, 4, 7, 5, 6]
```

**Narasi (ID):** Coba pilih anak kiri dulu. Kalau tiga naik ke akar, di kanannya masih ada dua. Tiga lebih besar dari dua, jadi kita belum memperbaiki akar. Batalkan pertukaran tadi.

Dalam Min Heap kita pilih anak yang lebih kecil. Di sini pilih dua. Tukar enam dengan dua. Sekarang dua ada di atas tiga dan enam. Hubungan di akar sudah benar. Kita cukup mengikuti enam ke posisi barunya.

Di sana enam hanya punya satu anak, yaitu empat di sebelah kiri. Empat lebih kecil dari enam, jadi tukar lagi. Sekarang enam tidak punya anak. Selesai.

Proses ini disebut bubble down, atau heapify down. Kita juga bisa berhenti sebelum mencapai daun kalau nilai sekarang sudah lebih kecil atau sama dengan semua anaknya.

**Subtitle (EN):** Try the left child first. If three moves up to the root, two is still on its right. Three is greater than two, so we haven't fixed the root. Undo that swap.

In a min-heap, we choose the smaller child. Here that's two. Swap six with two. Now two sits above three and six. The root is in order. All we need to do is follow six to its new position.

There, six has only one child, four on the left. Four is smaller than six, so swap again. Now six has no children. We're done.

This process is called bubble down, or heapify down. We can also stop before reaching a leaf if the current value is already less than or equal to all its children.

### 02:45–04:15 | Dari simulasi ke Python

**Visual:** Tampilkan kelas lengkap untuk disalin. Saat narasi berjalan, perbesar hanya `extract_min` dan `bubble_down`. Sorot pemeriksaan batas sebelum akses list, lalu tampilkan hasil contoh utama dan kasus batas.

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

    def extract_min(self):
        if not self.heap:
            return None
        if len(self.heap) == 1:
            return self.heap.pop()
        minimum = self.heap[0]
        self.heap[0] = self.heap.pop()
        self.bubble_down(0)
        return minimum

    def bubble_down(self, index):
        size = len(self.heap)
        while True:
            left = 2 * index + 1
            right = 2 * index + 2
            smallest = index
            if left < size and self.heap[left] < self.heap[smallest]:
                smallest = left
            if right < size and self.heap[right] < self.heap[smallest]:
                smallest = right
            if smallest == index:
                break
            self.heap[index], self.heap[smallest] = self.heap[smallest], self.heap[index]
            index = smallest


h = MinHeap()
for value in [1, 3, 2, 7, 5, 4, 6]:
    h.insert(value)
print(h.heap)  # [1, 3, 2, 7, 5, 4, 6]
print(h.extract_min())  # 1
print(h.heap)  # [2, 3, 4, 7, 5, 6]
print(h.peek())  # 2

single = MinHeap()
print(single.extract_min())  # None
single.insert(8)
print(single.extract_min(), single.peek())  # 8 None
```

**Narasi (ID):** Kita lanjutkan kelas MinHeap dari episode sebelumnya. Di awal `extract_min`, periksa dua kasus khusus. Kalau heap kosong, kembalikan `None`. Kalau hanya ada satu elemen, langsung keluarkan dengan `pop`. Tidak perlu mencari pengganti.

Untuk sisanya, simpan nilai akar. Panggil `pop` untuk melepas elemen terakhir dan taruh hasilnya di indeks nol. Jalankan `bubble_down` dari situ sebelum mengembalikan minimum yang tadi kita simpan.

Perhatikan variabel `smallest`. Isinya indeks, bukan nilai. Awalnya kita anggap posisi sekarang yang terkecil. Hitung indeks kedua anak. Periksa dulu apakah indeks kiri masih dalam batas list. Kalau ada nilai yang lebih kecil di sana, catat indeksnya. Lalu bandingkan anak kanan, kalau ada, dengan kandidat terkecil sejauh ini.

Kalau indeks pilihan tidak berubah, berhenti. Nilai yang sama tidak perlu ditukar. Kalau berubah, tukar kedua nilai dan lanjutkan dari indeks baru. Sekarang `peek` menunjukkan dua.

**Subtitle (EN):** Let's extend the MinHeap class from the previous episode. At the start of `extract_min`, check two special cases. If the heap is empty, return `None`. If there's just one element, remove and return it with `pop`. There's no need to find a replacement.

Otherwise, save the root value. Call `pop` to remove the last element and put the result at index zero. Run `bubble_down` from there before returning the minimum we saved.

Notice the variable `smallest`. It holds an index, not a value. We start by assuming the current position holds the smallest value. Calculate both child indices. First check that the left index is within the list. If there's a smaller value there, record its index. Then compare the right child, if there is one, with the smallest candidate so far.

If the selected index hasn't changed, stop. Equal values don't need to swap. Otherwise, swap the two values and continue from the new index. Now `peek` shows two.

### 04:15–04:55 | Biaya satu jalur

**Visual:** Sorot jalur `0 → 2 → 5` tanpa mewarnai cabang lain. Tampilkan `peek: O(1)`, `bubble_down, extract_min: O(log n)`, `ruang kerja: O(1)`.

**Narasi (ID):** Untuk melihat akar, waktunya O satu. Untuk mengeluarkannya, kita mungkin perlu turun sampai tingkat terakhir. Walaupun kita membandingkan dua anak, setiap kali bertukar kita hanya mengikuti satu cabang.

Untuk n elemen, tinggi binary heap bertambah secara logaritmik. Jadi bubble down dan ekstraksi membutuhkan waktu paling banyak O log n dalam model heap ini. Versi perulangan tadi hanya menyimpan beberapa variabel, jadi ruang kerja tambahannya O satu.

**Subtitle (EN):** Looking at the root takes O(1) time. Removing it may require going all the way down to the last level. Even though we compare two children, we follow just one branch after each swap.

For n elements, the height of a binary heap grows logarithmically. So bubble down and extraction take at most O(log n) time in this heap model. Our loop stores just a few variables, so it uses O(1) extra space.

### 04:55–06:05 | Model antrean pekerjaan backend

**Visual:** Jalankan contoh terpisah dengan `heapq`. Tampilkan alur `pekerjaan masuk → prioritas → Min Heap → worker → proses`. Keluarkan satu kartu per panggilan `heappop`, lalu perbarui akar sebelum kartu berikutnya.

```python
from heapq import heappop, heappush

jobs = [(3, "email-1"), (1, "invoice-1"), (2, "report-1")]
queue = []
for job in jobs:
    heappush(queue, job)

while queue:
    priority, job_id = heappop(queue)
    print(job_id)
# invoice-1
# report-1
# email-1
```

**Narasi (ID):** Bayangkan sebuah layanan backend menerima tiga pekerjaan. Kirim email dengan prioritas tiga, buat tagihan dengan prioritas satu, dan siapkan laporan dengan prioritas dua. Angka lebih kecil berarti lebih mendesak.

Untuk contoh terpisah ini, kita pakai modul `heapq` bawaan Python. Tiap pekerjaan berupa pasangan angka prioritas dan identitas pekerjaan. Setelah semuanya masuk, pekerja, atau worker, meminta tugas pertama. `heappop` berperan seperti `extract_min` tadi. Tagihan keluar dulu, disusul laporan, lalu email.

Ini model sederhana antrean prioritas. Menambah dan mengambil tugas bisa dilakukan dalam waktu O log n. Tapi mencari tugas berdasarkan identitas saja bisa memerlukan pemeriksaan seluruh antrean. Sistem nyata juga perlu menyimpan pekerjaan saat layanan berhenti, menangani percobaan ulang, mencegah pemrosesan ganda, dan membagi giliran secara adil di antara banyak pekerjaan.

**Subtitle (EN):** Imagine a backend service receiving three jobs. Send an email with priority three, create an invoice with priority one, and prepare a report with priority two. Smaller numbers mean greater urgency.

For this separate example, we'll use Python's built-in `heapq` module. Each job is a pair consisting of a priority number and a job ID. Once all the jobs are in, a worker requests the first one. `heappop` plays the same role as our `extract_min`. The invoice comes out first, followed by the report, then the email.

This is a simple priority queue model. Adding and removing jobs can take O(log n) time. But searching by ID alone may require checking the entire queue. A real system also needs to preserve jobs when the service stops, handle retries, prevent duplicate processing, and give jobs a fair turn.

### 06:05–06:50 | Kuis dan penutup

**Visual:** Tampilkan `[2, 5, 3, 8, 7, 4]`. Beri jeda lima detik. Buka `keluar: 2`, `[4, 5, 3, 8, 7]`, lalu `[3, 5, 4, 8, 7]`. Akhiri dengan tautan 10.4 dan pohon Max Heap `[9, 7, 8]`.

**Narasi (ID):** Giliran kamu. Dari Min Heap di layar, angka mana yang keluar, dan siapa yang akhirnya menempati akar?

Dua keluar. Empat pindah ke akar supaya bentuk pohon tetap lengkap. Dari kedua anaknya, pilih yang lebih kecil, yaitu tiga. Tukar dengan empat. Sekarang tiga ada di akar.

Coba ulangi di bagian 10.4 Ruang DSA. Di episode berikutnya kita akan mengambil nilai terbesar dari Max Heap. Menurutmu, anak mana yang harus naik kali ini?

**Subtitle (EN):** Your turn. In the min-heap on screen, which number comes out, and which one ends up at the root?

Two comes out. Four moves to the root to keep the tree complete. Of its two children, choose the smaller one, three. Swap it with four. Three is now at the root.

Try it again in section 10.4 of Ruang DSA. Next time we'll remove the largest value from a max-heap. Which child do you think should move up this time?

## Acuan dan referensi

Biaya operasi heap mengasumsikan perbandingan konstan dan akses ujung list O(1) secara amortisasi, di luar penyimpanan O(n). Tanpa indeks tambahan, mencari ID bisa memakan waktu O(n). Bila prioritas sama, Python membandingkan ID pada pasangan contoh, bukan waktu kedatangan. Contoh satu worker ini tidak memodelkan koordinasi antarpekerja atau implementasi internal perusahaan tertentu.

- [Ruang DSA — Extract & Bubble Down, 10.4](https://data-structure-algorithm-jade.vercel.app/#bab-10/extract)
- [Cornell University — Priority Queues and Binary Heaps](https://www.cs.cornell.edu/courses/cs312/2007sp/lectures/lec25.html)
- [Cornell University — Priority Queues and Heaps: ExtractMin dan Bubble Down](https://courses.cs.cornell.edu/cs2112/2022fa/lectures/heaps/)
- [University of Illinois — CS 225 Heaps](https://courses.physics.illinois.edu/cs225/sp2026/resources/heaps/)
- [Python — Priority Queue Implementation Notes](https://docs.python.org/3/library/heapq.html#priority-queue-implementation-notes)
