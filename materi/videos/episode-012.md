---
episode: "012"
series: DSA Made Simple
brand: CodeAMPP
title: "Max Heap: Cara Menaruh Nilai Terbesar di Paling Atas"
level: Pemula
chapter: "10"
session: 1
section: "10.2 Max heap: membalik prioritas"
web_url: "https://data-structure-algorithm-jade.vercel.app/#bab-10"
primary_language: Python
voice_over: id
subtitle: en
target_duration: "06:00"
---

# CodeAMPP — Episode 012: Max Heap

## Tujuan belajar

- Memeriksa aturan Max Heap dan membandingkannya dengan Min Heap.
- Melihat skor maksimum dalam waktu konstan tanpa menghapusnya.
- Membedakan kebutuhan melihat pemimpin, menyimpan K skor terbesar, dan menampilkan seluruh peringkat.

## Naskah per segmen

### 00:00–00:30 | Siapa yang memimpin?

**Visual:** Tampilkan dua panel dalam sebuah game: “Skor tertinggi” dan “Peringkat semua pemain”. Tutup panel kedua, lalu tampilkan satu tempat kosong di podium.

**Narasi (ID):** Di layar utama sebuah game ada satu tempat untuk nama pemain dengan skor tertinggi. Di layar lain, ada daftar peringkat semua pemain. Apakah kita harus menyusun seluruh daftar itu setiap kali ingin mengisi satu tempat tadi? Hari ini kita coba menjawabnya dengan Max Heap.

**Subtitle (EN):** A game's home screen has room for the name of just one player: the one with the highest score. Another screen shows every player's rank. Do we have to put the whole list in order every time we want to fill that one spot? Let's find out with a max-heap.

### 00:30–01:25 | Balik arah perbandingannya

**Visual:** Gambar dua pohon berdampingan dengan angka yang sama. Tampilkan `parent <= child` di kiri dan `parent >= child` di kanan. Sorot akar masing-masing.

```text
   Min Heap        Max Heap
      10              30
     /  \            /  \
   20    30        10    20
```

**Narasi (ID):** Di episode sebelumnya, kita menaruh angka terkecil di akar. Pada Min Heap di kiri, sepuluh lebih kecil dari kedua anaknya, dua puluh dan tiga puluh. Kalau angka itu menyatakan skor, kita justru ingin melihat tiga puluh dulu.

Di kanan, kita gunakan tiga angka yang sama dengan aturan terbalik. Pada Max Heap, nilai setiap parent harus lebih besar atau sama dengan masing-masing anaknya. Tiga puluh menjadi akar, sepuluh dan dua puluh menjadi anaknya.

Bentuknya tetap complete binary tree. Kita tetap mengisi tiap tingkat dari kiri ke kanan. Yang berubah hanya cara membandingkan nilai.

**Subtitle (EN):** Last time, we put the smallest number at the root. In the min-heap on the left, ten is smaller than both its children, twenty and thirty. If those numbers are scores, we'd rather see thirty first.

On the right, we use the same three numbers and reverse the rule. In a max-heap, each parent must be greater than or equal to each of its children. Thirty becomes the root, with ten and twenty as its children.

The shape is still a complete binary tree. We still fill each level from left to right. Only the comparison changes.

### 01:25–02:25 | Uji setiap hubungan

**Visual:** Ikuti contoh 10.2. Nyalakan empat garis satu per satu. Sorot 70 dan 80, lalu 40 dan 60. Jangan beri nomor peringkat pada simpul.

```text
          90
        /    \
      70      80
     /  \
   40    60

[90, 70, 80, 40, 60]
```

**Narasi (ID):** Sekarang ada lima skor. Coba periksa dari atas. Sembilan puluh lebih besar dari tujuh puluh dan delapan puluh. Lanjut ke kiri. Tujuh puluh lebih besar dari empat puluh dan enam puluh. Di kanan, delapan puluh tidak punya anak. Semua hubungan sudah kita periksa.

Kalau kita mulai dari skor mana pun dan berjalan ke atas, nilainya tidak pernah berkurang. Jadi tidak ada skor yang bisa mengalahkan akar.

Perhatikan urutan di tingkat kedua. Tujuh puluh ada di kiri delapan puluh. Boleh begitu? Boleh. Keduanya harus tunduk pada aturan yang sama terhadap sembilan puluh, tapi tidak ada aturan tentang siapa yang harus di kiri.

**Subtitle (EN):** Now we have five scores. Check them from the top. Ninety is greater than seventy and eighty. Move to the left. Seventy is greater than forty and sixty. On the right, eighty has no children. We've checked every link.

Start at any score and walk up the tree. The value never decreases, so no score can beat the root.

Look at the order on the second level. Seventy is to the left of eighty. Is that allowed? Yes. Both scores have to satisfy the same rule with ninety, but there's no rule about which one goes on the left.

### 02:25–03:15 | Baca skor maksimum

**Visual:** Hubungkan akar dengan indeks nol. Jalankan `peek_max`, sorot hasil `90`, lalu perlihatkan array yang tidak berubah. Ulangi dengan list kosong.

```python
def peek_max(heap):
    return heap[0] if heap else None


scores = [90, 70, 80, 40, 60]
print(peek_max(scores))  # 90
print(scores)  # [90, 70, 80, 40, 60]
print(peek_max([]))  # None
```

**Narasi (ID):** Kita simpan pohon tadi dalam list Python. Fungsi `peek_max` menerima Max Heap yang sudah valid. Kalau ada isinya, cukup baca indeks nol. Hasilnya sembilan puluh. Tidak ada skor yang dihapus. Kalau belum ada pemain, hasilnya `None`.

Waktu dan ruang tambahannya sama-sama O satu. Tapi coba bayangkan kita memberikan daftar skor acak ke fungsi ini. Fungsi tetap membaca posisi pertama. Ia tidak mencari nilai terbesar atau memperbaiki susunannya. Kita yang harus memastikan aturan Max Heap tetap berlaku setiap kali data berubah.

**Subtitle (EN):** Let's store the tree in a Python list. The `peek_max` function takes a valid max-heap. If it's not empty, just read index zero. We get ninety. No scores are removed. If there are no players yet, we get `None`.

Time and extra space are both O(1). But imagine passing in a random list of scores. The function still reads the first position. It doesn't search for the largest value or rearrange the scores. It's up to us to maintain the max-heap rule whenever the data changes.

### 03:15–04:15 | Pemimpin dan daftar peringkat

**Visual:** Tampilkan `A: 1200`, `B: 2500`, `C: 1800`, `D: 3000`. Susun pohon dengan urutan array `D, C, B, A`. Bandingkan dengan papan peringkat `D, B, C, A`.

**Narasi (ID):** Kembali ke game. Pemain A punya seribu dua ratus poin, B dua ribu lima ratus, C seribu delapan ratus, dan D tiga ribu. Kita simpan skor bersama nama pemainnya. Di akar ada D. Di bawahnya C dan B. A ada di bawah C.

Untuk layar utama, selesai. D memimpin. Tapi kalau kita langsung menyalin isi array ke papan peringkat, C akan tampil di atas B, padahal skor B lebih tinggi.

Untuk menampilkan peringkat lengkap, kita bisa mengurutkan salinan data berdasarkan skor. Pilihan lain, ambil maksimum berulang kali dari salinan Max Heap sampai kosong. Kenapa salinan? Supaya data asli tetap tersedia.

**Subtitle (EN):** Back to our game. Player A has twelve hundred points, B has twenty-five hundred, C has eighteen hundred, and D has three thousand. We store each score with the player's name. D is at the root, with C and B below. A is under C.

That's all we need for the home screen. D is in the lead. But if we copy the array straight to the leaderboard, C appears above B, even though B scored higher.

For a full ranking, we could sort a copy of the data by score. Another option is to repeatedly remove the maximum from a copy of the max-heap until it's empty. Why a copy? So we still have the original data.

### 04:15–05:20 | Kalau hanya butuh dua skor terbaik?

**Visual:** Ulangi kedatangan A, B, C, D dengan dua tempat saja. Tampilkan Min Heap `[1200, 2500] → [1800, 2500] → [2500, 3000]`. Beri label “ambang” pada akar, bukan “juara”.

**Narasi (ID):** Ada pertanyaan lain. Kalau skor datang satu per satu dan kita hanya ingin menyimpan dua skor terbesar, skor mana yang perlu kita lihat setiap kali ada penantang baru?

Setelah A dan B masuk, yang paling mudah tersingkir adalah A. Jadi kali ini kita gunakan Min Heap berisi dua skor. Akar menunjukkan skor terendah di antara dua kandidat terbaik.

C mengalahkan A, jadi C menggantikannya. Berikutnya D mengalahkan C. Sekarang tersisa B dan D. Di akar justru B, bukan juaranya.

Inilah contoh Top K dengan K sama dengan dua. Untuk melihat juara dari semua skor, Max Heap cocok. Untuk menjaga batas masuk kelompok terbaik, Min Heap kecil tadi berguna.

**Subtitle (EN):** Here's another question. If scores arrive one at a time and we only want to keep the two highest, which score should we check whenever a new challenger appears?

Once A and B are in, A is the one at risk of dropping out. So this time we use a min-heap holding two scores. The root shows the lower score among our two best candidates.

C beats A and takes A's place. Next, D beats C. We're left with B and D. Now B is at the root, not the winner.

That's an example of Top K with K equal to two. A max-heap works well for seeing the leader among all scores. That small min-heap is useful for tracking the cutoff for the top group.

### 05:20–06:00 | Kuis dan penutup

**Visual:** Kembali ke `[90, 70, 80, 40, 60]`. Tutup jawaban selama lima detik. Buka `90`, lalu bandingkan `70 < 80`. Tampilkan tautan 10.2.

**Narasi (ID):** Kuis singkat. Di Max Heap berisi lima skor tadi, berapa skor tertinggi? Apakah elemen kedua pasti memegang peringkat kedua?

Skor tertinggi sembilan puluh, di akar. Elemen kedua hanya tujuh puluh, kalah dari delapan puluh. Ingat, nilai setiap parent harus lebih besar atau sama dengan nilai setiap anaknya. Itu cukup untuk menentukan siapa yang mendapat giliran pertama dalam antrean prioritas ini.

Coba bagian 10.2 Ruang DSA. Di episode berikutnya, kita akan memasukkan nilai baru dan melihatnya naik lewat bubble up.

**Subtitle (EN):** Quick quiz. In our max-heap of five scores, what's the highest score? Does the second element necessarily rank second?

The highest score is ninety, at the root. The second element is only seventy, behind eighty. Remember, each parent must be at least as large as its children. That's enough to tell us who's first in this priority queue.

Try section 10.2 of Ruang DSA. Next time, we'll insert a new value and watch it move up the tree with bubble up.

## Acuan dan referensi

Contoh memakai satu skor per pemain, tanpa seri. Max Heap menyimpan `n` skor, sedangkan model Top K menyimpan paling banyak `K` skor dan mengganti minimum hanya jika skor baru lebih tinggi. Keduanya tidak otomatis menghasilkan daftar peringkat terurut.

- [Ruang DSA — Aturan heap, 10.2 Max Heap](https://data-structure-algorithm-jade.vercel.app/#bab-10)
- [Cornell University — Priority Queues and Heaps](https://courses.cs.cornell.edu/cs2112/2022fa/lectures/heaps/)
- [Princeton University — Priority Queues, TopM](https://algs4.cs.princeton.edu/24pq/)
