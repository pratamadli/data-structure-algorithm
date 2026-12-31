---
episode: "011"
series: DSA Made Simple
brand: CodeAMPP
title: "Min Heap: Kenapa Nilai Terkecil Selalu Ada di Paling Atas?"
level: Pemula
chapter: "10"
session: 1
section: "10.1 Min heap: dua aturan yang berbeda"
web_url: "https://data-structure-algorithm-jade.vercel.app/#bab-10"
primary_language: Python
voice_over: id
subtitle: en
target_duration: "06:00"
---

# CodeAMPP — Episode 011: Min Heap

## Tujuan belajar

- Membedakan aturan bentuk binary heap dari aturan nilai Min Heap.
- Menemukan indeks parent dan anak pada array yang dimulai dari nol.
- Menggunakan `peek()` untuk melihat prioritas terkecil tanpa mengubah antrean.

## Naskah per segmen

### 00:00–00:30 | Pekerjaan mana dulu?

**Visual:** Tampilkan sepuluh kartu pekerjaan. Satu tempat tersedia di meja kerja. Sorot label “Angka lebih kecil = lebih mendesak”, lalu tutup sebagian kartu.

**Narasi (ID):** Ada sepuluh pekerjaan menunggu, tapi kamu hanya bisa mengerjakan satu dalam satu waktu. Makin kecil angka di kartunya, makin mendesak pekerjaannya. Kalau cuma ingin tahu pekerjaan mana yang harus didahulukan, apa kita perlu mengurutkan kesepuluh kartu itu? Coba kita atur kartunya seperti sebuah pohon.

**Subtitle (EN):** Ten tasks are waiting, but you can only work on one at a time. The smaller the number on a card, the more urgent the task. If we just want to know which task comes first, do we need to sort all ten cards? Let's arrange them in a tree.

### 00:30–01:25 | Bentuk binary heap

**Visual:** Susun `[10, 20, 30, 40, 50]` per tingkat. Geser 50 ke bawah 30, tandai celah di kanan 40, lalu kembalikan 50.

**Narasi (ID):** Ada beberapa jenis heap. Kali ini kita memakai binary heap. Ada dua hal yang perlu kita periksa: bentuk pohonnya dan hubungan nilai di dalamnya. Mulai dari bentuk dulu. Pada pohon biner, setiap simpul punya paling banyak dua anak.

Lihat angka sepuluh di puncak. Itulah akar, atau root. Di bawahnya ada dua puluh dan tiga puluh. Tingkat berikutnya baru berisi empat puluh dan lima puluh, keduanya di bawah dua puluh.

Semua tingkat sebelum tingkat terakhir harus penuh. Tingkat terakhir diisi dari kiri ke kanan tanpa celah. Bentuk ini disebut complete binary tree.

**Subtitle (EN):** There are several kinds of heaps. We're using a binary heap. We need to check two things: the shape of the tree and how its values relate to one another. Let's start with the shape. In a binary tree, each node has at most two children.

See the ten at the top? That's the root. Below it are twenty and thirty. The next level has just forty and fifty, both under twenty.

Every level before the last must be full. We fill the last level from left to right without gaps. This shape is called a complete binary tree.

### 01:25–02:30 | Kenapa minimum ada di akar?

**Visual:** Ganti nilai sesuai simulasi 10.1. Tampilkan pohon dan array bersamaan. Sorot jalur `15 → 10 → 5`, lalu beri bingkai pada 10 dan 8 tanpa garis penghubung.

```text
         5
       /   \
     10     8
    /  \
   20  15

[5, 10, 8, 20, 15]
```

**Narasi (ID):** Sekarang kita pakai angka dari simulasi Min Heap. Aturannya begini. Setiap induk, atau parent, harus lebih kecil atau sama dengan masing-masing anaknya. Lima memenuhi aturan itu terhadap sepuluh dan delapan. Sepuluh juga memenuhi aturan terhadap dua puluh dan lima belas.

Coba mulai dari lima belas, lalu naik ke akar. Kita melewati sepuluh, kemudian lima. Setiap kali naik, nilainya tidak mungkin bertambah. Dari simpul mana pun kita mulai, jalurnya pasti berakhir di akar. Itu sebabnya akar menyimpan nilai minimum.

Tapi kenapa sepuluh boleh muncul sebelum delapan? Mereka bersaudara. Aturan tadi tidak membandingkan dua saudara. Jadi, membaca pohon per tingkat belum tentu menghasilkan urutan dari kecil ke besar.

**Subtitle (EN):** Now let's use the numbers from the min-heap simulation. Here's the rule. Each parent must be less than or equal to each of its children. Five satisfies that rule with ten and eight. Ten does too with twenty and fifteen.

Start at fifteen and walk up to the root. We pass ten, then five. Each time we move up, the value can't increase. No matter which node we start from, the path ends at the root. That's why the root holds the minimum.

But why can ten come before eight? They're siblings. Our rule doesn't compare siblings. So reading the tree level by level won't necessarily give us the values in ascending order.

### 02:30–03:40 | Dari pohon ke indeks

**Visual:** Beri label indeks 0 sampai 4 di bawah array. Hubungkan setiap sel ke simpul yang sesuai. Saat `i = 1`, tandai indeks dan nilai dengan warna berbeda. Saat `i = 2`, tampilkan indeks 5 dan 6 di luar array.

```python
heap = [5, 10, 8, 20, 15]
i = 1
parent = (i - 1) // 2 if i > 0 else None
left = 2 * i + 1
right = 2 * i + 2
print(parent, left, right)  # 0 3 4
left_value = heap[left] if left < len(heap) else None
right_value = heap[right] if right < len(heap) else None
print(heap[i], left_value, right_value)  # 10 20 15
```

**Narasi (ID):** Karena tidak ada celah, kita bisa menyimpan pohon tadi dalam satu array. Di Python kita pakai list. Baca setiap tingkat dari kiri ke kanan, mulai dari akar di indeks nol.

Ambil angka sepuluh. Nilainya sepuluh, tapi indeksnya satu. Untuk mencari indeks anak kiri, kalikan indeks sekarang dengan dua, lalu tambah satu. Hasilnya tiga. Untuk anak kanan, kalikan dengan dua, lalu tambah dua. Hasilnya empat. Di dua posisi itu kita menemukan dua puluh dan lima belas.

Untuk naik, kurangi indeks dengan satu, lalu bagi dua dengan pembagian bulat ke bawah. Akar tidak punya parent. Dan sebelum membaca anak, pastikan indeksnya masih lebih kecil dari panjang list. Delapan, misalnya, tidak punya anak.

**Subtitle (EN):** Since there are no gaps, we can store this tree in a single array. In Python we'll use a list. Read each level from left to right, starting with the root at index zero.

Take the number ten. Its value is ten, but its index is one. To find the left child's index, double the current index and add one. That gives us three. For the right child, double the index and add two. That gives us four. Those two positions hold twenty and fifteen.

To move up, subtract one from the index, then divide by two and round down. The root has no parent. And before reading a child, make sure its index is less than the length of the list. Eight, for instance, has no children.

### 03:40–04:30 | Melihat tanpa menghapus

**Visual:** Jalankan `peek()` pada heap kosong. Muat susunan yang sudah diperiksa, lalu jalankan dua kali lagi. Pertahankan kelima sel di layar.

```python
class MinHeap:
    def __init__(self):
        self.heap = []

    def peek(self):
        return self.heap[0] if self.heap else None


h = MinHeap()
print(h.peek())  # None
h.heap = [5, 10, 8, 20, 15]
print(h.peek(), h.peek())  # 5 5
print(h.heap)  # [5, 10, 8, 20, 15]
```

**Narasi (ID):** Sekarang kita buat kelas MinHeap. Awalnya list kosong. Kalau kita panggil `peek` sekarang, hasilnya `None`, tanda bahwa belum ada nilai yang bisa dilihat.

Kita isi dengan susunan yang sudah kita periksa tadi. Panggil `peek` dua kali. Hasilnya lima dan lima. Jumlah elemennya tetap lima, karena `peek` hanya melihat akar tanpa menghapusnya.

Kalau ada sejuta elemen, apakah kita perlu memeriksa semuanya lagi? Selama aturan Min Heap terjaga, cukup baca indeks nol. Waktunya konstan, O satu.

**Subtitle (EN):** Let's create a MinHeap class. The list starts out empty. If we call `peek` now, we get `None`, which tells us there's no value to look at yet.

Load the arrangement we checked earlier. Call `peek` twice. We get five both times. There are still five elements because `peek` only looks at the root. It doesn't remove it.

With a million elements, would we need to check them all again? As long as the min-heap rule holds, we just read index zero. That takes constant time, O(1).

### 04:30–05:20 | Antrean prioritas

**Visual:** Kembalikan tiga kartu pekerjaan: `A: 5`, `B: 1`, `C: 3`. Susun B di akar, A dan C di bawahnya. Tampilkan “Berikutnya: B” tanpa mengeluarkan B.

**Narasi (ID):** Kembali ke meja kerja. Misalnya, tinggal tiga pekerjaan. A punya angka prioritas lima, B satu, dan C tiga. A datang duluan, tapi kita sepakat bahwa angka yang lebih kecil berarti lebih mendesak. Jadi kartu B ada di akar.

Antrean yang memilih pekerjaan berdasarkan prioritas seperti ini disebut priority queue. Min Heap adalah salah satu cara membuatnya. Di sini kita baru melihat siapa yang mendapat giliran berikutnya. Kalau dua pekerjaan sama mendesaknya, penjadwal masih perlu aturan tambahan, misalnya mendahulukan yang datang lebih awal.

**Subtitle (EN):** Back at our desk, suppose there are three tasks left. A has priority five, B has one, and C has three. A arrived first, but we agreed that smaller numbers mean greater urgency. So card B goes at the root.

A queue that selects tasks by priority like this is called a priority queue. A min-heap is one way to build one. So far we've only checked whose turn is next. If two tasks are equally urgent, the scheduler still needs a tie-breaking rule, such as taking the earlier arrival first.

### 05:20–06:00 | Kuis dan penutup

**Visual:** Tampilkan `[5, 10, 8, 20, 15]`. Beri jeda lima detik. Buka jawaban `5`, `O(1)`, lalu tandai pasangan `10, 8`. Akhiri dengan tautan 10.1.

**Narasi (ID):** Kuis singkat. Di array tadi, nilai apa yang dilihat `peek`, berapa lama mencarinya, dan apakah seluruh array sudah terurut?

Jawabannya lima, di indeks nol. Waktunya O satu. Array belum terurut, dan itu tidak masalah selama setiap parent memenuhi aturan terhadap anaknya.

Coba telusuri sendiri di bagian 10.1 Ruang DSA. Di episode berikutnya, bagaimana kalau yang kita cari justru skor terbesar? Kita akan membalik aturan perbandingannya pada Max Heap.

**Subtitle (EN):** Quick quiz. In our array, what value does `peek` see, how long does it take to find it, and is the entire array sorted?

The answer is five, at index zero. It takes O(1) time. The array isn't sorted, and that's fine as long as each parent satisfies the rule with its children.

Try tracing it yourself in section 10.1 of Ruang DSA. Next time, what if we want the highest score instead? We'll reverse the comparison in a max-heap.

## Acuan dan referensi

Untuk `n` elemen, penyimpanan heap O(n). `peek()` memakai waktu dan ruang tambahan O(1). Contoh memuat Min Heap yang sudah valid; menyalin list sembarang ke `h.heap` tidak otomatis membentuk heap.

- [Ruang DSA — Aturan heap, 10.1 Min Heap](https://data-structure-algorithm-jade.vercel.app/#bab-10)
- [Cornell University — Priority Queues and Binary Heaps](https://www.cs.cornell.edu/courses/cs312/2007sp/lectures/lec25.html)
- [Python — Heap queue algorithm](https://docs.python.org/3/library/heapq.html)
