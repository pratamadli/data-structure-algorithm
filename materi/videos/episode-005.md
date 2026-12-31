---
episode: "005"
series: DSA Made Simple
brand: CodeAMPP
title: "Recursion: Ketika Sebuah Function Memanggil Dirinya Sendiri"
level: Pemula
chapter: "01"
session: 4
section: "1.9 Rekursi: siapa yang menunggu siapa?"
web_url: "https://data-structure-algorithm-jade.vercel.app/#bab-01/4"
primary_language: Python
voice_over: id
subtitle: en
target_duration: "06:25"
---

# CodeAMPP — Episode 005: Rekursi

## Tujuan belajar

- Menentukan kondisi berhenti dan langkah yang mendekatinya.
- Menelusuri urutan panggilan dan pengembalian pada countdown dan faktorial.
- Membandingkan memori rekursi dengan loop serta menerapkan rekursi pada folder.

## Naskah per segmen

### 00:00–00:30 | Siapa yang masih menunggu?

**Visual:** Dua cermin saling berhadapan. Ganti bayangan dengan kartu panggilan bernomor 3, 2, 1, 0. Jangan hilangkan kartu 3 ketika kartu 2 muncul.

**Narasi (ID):** Pernah melihat dua cermin yang saling berhadapan? Bayangannya seperti berulang tanpa akhir. Sekarang bayangkan sebuah fungsi memanggil dirinya sendiri. Kapan ia berhenti? Dan waktu panggilan kedua mulai bekerja, apa yang terjadi pada panggilan pertama? Di sinilah memori yang kita bahas kemarin ikut berperan.

**Subtitle (EN):** Have you seen two mirrors facing each other? The reflections seem to go on forever. Now imagine a function calling itself. When does it stop? And when the second call starts working, what happens to the first? That's where the memory we discussed last time comes in.

### 00:30–01:35 | Dua bagian rekursi

**Visual:** Sorot kondisi `n <= 0`, lalu `n - 1`. Cetak setiap angka sebelum menambah kartu berikutnya. Pada nol, tampilkan hanya `Selesai!`.

```python
def hitung_mundur(n):
    if n <= 0:
        print("Selesai!")
        return
    print(n)
    hitung_mundur(n - 1)

hitung_mundur(3)
```

**Narasi (ID):** Rekursi adalah cara menyelesaikan masalah dengan meminta fungsi yang sama menangani bagian yang lebih kecil. Kita mulai dengan hitung mundur dari tiga. Fungsi mencetak tiga, lalu menyerahkan sisa pekerjaan ke panggilan dengan angka dua. Dua mencetak dua dan memanggil satu. Satu mencetak satu dan memanggil nol.

Kenapa angka nol tidak tercetak? Karena kita memeriksa kondisinya lebih dulu. Begitu n kurang dari atau sama dengan nol, cetak “Selesai!” lalu kembali. Itulah base case, kondisi yang tidak membuat panggilan baru.

Bagian yang memanggil fungsi lagi disebut recursive case. Perhatikan pengurangan satu. Kalau kita malah menambah satu, mulai dari tiga kita tidak akan pernah mencapai nol. Punya kondisi berhenti saja belum cukup.

**Subtitle (EN):** Recursion solves a problem by asking the same function to handle a smaller part. Start a countdown at three. The function prints three and passes the remaining work to a call with two. Two prints two and calls one. One prints one and calls zero.

Why isn't zero printed? We check the condition first. When n is less than or equal to zero, print “Done!” and return. That's the base case, where no new call is made.

The part that calls the function again is the recursive case. Notice we subtract one. If we added one instead, starting at three we'd never reach zero. Having a stopping condition isn't enough.

### 01:35–02:40 | Panggilan masuk dan kembali

**Visual:** Ikuti delapan langkah simulasi 1.9. Panel kiri untuk tumpukan, kanan untuk hasil cetak. Tahan langkah keempat sebelum melepas kartu satu demi satu.

```text
Masuk     3 → 2 → 1 → 0
Cetak     3   2   1   Selesai!
Kembali   0 → 1 → 2 → 3
```

**Narasi (ID):** Sekarang lihat sisi kiri layar. Setiap panggilan punya catatan sendiri. Di dalamnya ada nilai n untuk panggilan itu dan tempat program harus melanjutkan pekerjaan. Catatan yang belum selesai membentuk call stack. Bayangkan tumpukan piring. Piring yang terakhir ditaruh di atas akan diangkat lebih dulu.

Saat kita sampai di nol, berapa kartu yang masih ada? Empat, bukan tiga. Panggilan nol juga butuh tempat. Nol selesai dulu, lalu program kembali ke satu. Setelah baris pemanggilan tidak ada perintah lain. Jadi satu selesai, disusul dua, lalu tiga.

Perhatikan panel kanan. Tidak ada angka baru yang tercetak saat kembali. Kalau panggilan terlalu dalam, Python bisa menghentikan program dengan `RecursionError`, bahkan jika langkahnya benar.

**Subtitle (EN):** Look at the left side of the screen. Each call has its own record. It stores that call's value of n and where execution should resume. These unfinished records form the call stack. Think of a stack of plates. The last plate on top comes off first.

How many cards are still there when we reach zero? Four, not three. The call with zero needs space too. Zero finishes first and execution returns to one. There's nothing left after the call, so one finishes, followed by two and three.

Watch the right panel. No new numbers appear on the way back. If the calls go too deep, Python can stop with a `RecursionError` even when each step is correct.

### 02:40–03:50 | Faktorial: pekerjaan saat kembali

**Visual:** Gambar lima perkalian yang menunggu. Pada `0!`, munculkan `1`. Tampilkan nilai saat kembali: `0! = 1`, `1! = 1`, `2! = 2`, `3! = 6`, `4! = 24`, `5! = 120`.

```python
def faktorial(n):
    if n < 0:
        raise ValueError("n harus nonnegatif")
    if n == 0:
        return 1
    return n * faktorial(n - 1)

print(faktorial(0))  # 1
print(faktorial(5))  # 120
```

**Narasi (ID):** Bagaimana kalau setiap panggilan masih punya tugas setelah panggilan berikutnya selesai? Coba hitung lima faktorial. Lima dikali empat, dikali tiga, dikali dua, dikali satu. Kita bisa menulisnya lebih pendek: lima dikali empat faktorial.

Untuk contoh ini gunakan bilangan bulat nonnegatif. Angka negatif ditolak. Nol faktorial didefinisikan sebagai satu. Itu base case kita. Sekarang ikuti angka lima turun sampai nol. Di tiap tingkat, perkaliannya menunggu jawaban dari tingkat di bawahnya.

Nol mengembalikan satu. Satu kali satu menghasilkan satu. Dua kali satu menjadi dua. Tiga kali dua menjadi enam. Empat kali enam menjadi dua puluh empat. Terakhir, lima kali dua puluh empat adalah seratus dua puluh. `return` mengirim hasil ke pemanggil. `print` menampilkannya ke layar.

**Subtitle (EN):** What if each call still has work to do when the next call finishes? Take five factorial: five times four times three times two times one. We can write that more briefly as five times four factorial.

Use nonnegative integers for this example. Negative numbers are rejected. Zero factorial is defined as one. That's our base case. Follow five down to zero. At each level, multiplication waits for the answer from the next level.

Zero returns one. One times one is one. Two times one is two. Three times two is six. Four times six is twenty-four. Finally, five times twenty-four is one hundred and twenty. `return` sends the result to the caller. `print` displays it.

### 03:50–04:55 | Menjelajahi folder

**Visual:** Satu file, satu subfolder berisi dua file, satu folder kosong. Sorot setiap cabang saat dikunjungi. Tampilkan `1 + 2 + 0 = 3` setelah semuanya kembali.

```python
def hitung_file(item):
    if isinstance(item, str):
        return 1
    total = 0
    for anak in item:
        total += hitung_file(anak)
    return total

proyek = ["main.js", ["logo.svg", "ikon.svg"], []]
print(hitung_file(proyek))  # 3
```

**Narasi (ID):** Di file manager, sebuah folder bisa berisi file dan folder lain. Kita ingin menghitung seluruh file tanpa tahu dulu berapa tingkat folder yang ada. Di sini teks mewakili nama file dan list mewakili folder.

Ketemu nama file? Kembalikan satu. Ketemu folder? Hitung setiap anaknya dengan aturan yang sama, lalu jumlahkan hasilnya. File pertama menyumbang satu. Subfolder gambar punya dua file. Folder terakhir kosong, jadi perulangannya tidak berjalan dan hasilnya nol. Totalnya tiga file.

Kita mengunjungi setiap item sekali. Banyaknya panggilan yang menunggu bersamaan mengikuti kedalaman cabang yang sedang dibuka. Seribu file dalam satu folder tidak sama dengan seribu folder yang masing-masing berada di dalam folder sebelumnya.

**Subtitle (EN):** In a file manager, a folder can contain files and other folders. We want to count all the files without knowing the depth in advance. Here a string represents a file name and a list represents a folder.

Found a file name? Return one. Found a folder? Apply the same rule to each child and add the results. The first file contributes one. The image folder has two files. The last folder is empty, so the loop never runs and the result is zero. That's three files in total.

We visit each item once. The number of calls waiting at the same time depends on the depth of the current branch. A thousand files in one folder are different from a thousand nested folders.

### 04:55–05:45 | Kapan memilih loop?

**Visual:** Putar countdown berdampingan. Panel rekursi menumpuk kartu; panel loop memperbarui satu nilai. Tampilkan `Waktu: O(n)` pada keduanya dan `Ruang kerja: O(n) vs O(1)`.

```python
def hitung_iteratif(n):
    while n > 0:
        print(n)
        n -= 1
    print("Selesai!")

hitung_iteratif(3)
```

**Narasi (ID):** Untuk hitung mundur, kita bisa mengganti panggilan berikutnya dengan perulangan. Hasil cetaknya sama. Kalau satu cetakan dihitung satu langkah, keduanya membutuhkan waktu O n untuk n positif. Namun, versi rekursif menyimpan tumpukan panggilan O n. Versi loop cukup mengganti satu nilai, jadi ruang kerjanya O satu.

Untuk hitung mundur biasa, aku pilih loop. Untuk struktur bercabang seperti folder atau pohon, rekursi sering lebih mudah dibaca. Kalau cabangnya bisa sangat dalam, pertimbangkan mengelola tumpukan sendiri.

**Subtitle (EN):** For a countdown, we can replace the next call with a loop. The printed result is the same. Counting each print as one step, both take O(n) time for positive n. But recursion uses O(n) stack space. The loop updates one value, so it needs O(1) working space.

I'd choose a loop for a simple countdown. For branching structures such as folders or trees, recursion is often easier to read. If branches can go very deep, consider managing an explicit stack.

### 05:45–06:25 | Tantangan dan penutup

**Visual:** Pindahkan hanya `print(n)` ke bawah panggilan rekursif. Jangan pindahkan cetakan pada base case. Beri jeda lima detik, lalu buka hasil dari atas tumpukan.

**Narasi (ID):** Coba pindahkan perintah mencetak angka ke bawah pemanggilan rekursif. Mulai dari tiga. Apa yang muncul dulu? “Selesai!” di angka nol. Saat kembali, baru tercetak satu, dua, lalu tiga.

Ingat dua pertanyaan ini. Apa yang menghentikan fungsi? Dan apakah setiap langkah mendekati kondisi itu? Coba telusuri sendiri di bagian 1.9 Ruang DSA. Di episode berikutnya, kita akan menyimpan banyak data dalam satu array dan mengunjunginya satu per satu.

**Subtitle (EN):** Move the line that prints the number below the recursive call. Start at three. What appears first? “Done!” at zero. On the way back, we print one, two, then three.

Remember two questions. What stops the function? And does each step get closer to that condition? Trace it yourself in section 1.9 of Ruang DSA. Next time, we'll store multiple items in an array and visit them one by one.

## Acuan dan referensi

Model folder berupa pohon tanpa siklus. Untuk `N` item dan kedalaman maksimum `h`, waktu O(N), ruang panggilan O(h). Jangan menyamakan biaya perkalian bilangan Python yang sangat besar dengan satu operasi konstan; tabel kompleksitas di layar khusus countdown.

- [Ruang DSA — Praktik kerja, 1.9](https://data-structure-algorithm-jade.vercel.app/#bab-01/4)
- [NIST — Recursion](https://xlinux.nist.gov/dads/HTML/recursion.html)
- [Python — Recursion limit](https://docs.python.org/3/library/sys.html#sys.getrecursionlimit)
