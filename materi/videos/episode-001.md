---
episode: "001"
series: DSA Made Simple
brand: CodeAMPP
title: "What Is DSA, and Why Should You Care?"
level: Pemula
chapter: "01"
session: 1
section: "1.1–1.3 Fondasi"
web_url: "https://data-structure-algorithm-jade.vercel.app/#bab-01"
primary_language: Python
voice_over: id
subtitle: en
target_duration: "07:40"
---

# CodeAMPP — Episode 001: What Is DSA, and Why Should You Care?

**Format:** Animated educational explainer

**Audience:** Pemula, mahasiswa IT, career switcher, dan software engineer junior

---

## Tujuan belajar

Setelah menonton, penonton diharapkan bisa:

1. Menjelaskan arti Data Structures dan Algorithms dengan bahasa sederhana.
2. Membedakan fungsi data structure dan algorithm.
3. Memahami bahwa DSA bukan sekadar materi interview, tetapi fondasi untuk membangun software.
4. Mengenali contoh sederhana DSA dalam aplikasi sehari-hari.

### Core message

**Data Structure adalah cara kita menyimpan dan mengatur data. Algorithm adalah langkah-langkah untuk mengolah data tersebut.** Keduanya membantu software bekerja dengan benar dan efisien.

### Tone and visual direction

- Santai, conversational, sedikit humor, tidak terasa seperti kuliah.
- Gunakan animasi 2D original: kotak data, kartu, rak, peta, dan karakter sederhana.
- Hindari layar penuh teks. Tampilkan satu ide utama pada satu waktu.
- Saat kode muncul, sorot baris yang sedang dijelaskan.
- Gunakan contoh yang dekat dengan kehidupan: mencari kamar hotel yang tersedia.

---

## Naskah per segmen

### 00:00–00:35 | Pembuka

**Visual:**

Animasi seseorang membuka aplikasi booking hotel. Ia melihat ratusan pilihan kamar, lalu mengetik tanggal dan menekan tombol Search. Hasil muncul dalam sekejap.

Potong ke layar imajiner di balik aplikasi: banyak data kamar, tanggal, harga, dan status ketersediaan yang sedang diproses.

**Narasi (ID):**

“Pernah nggak kamu buka aplikasi booking hotel, pilih tanggal, tekan Search, lalu dalam beberapa detik muncul daftar kamar yang tersedia?

Kelihatannya simpel, kan? Tapi di balik satu tombol itu, software harus mengelola banyak data dan menjalankan serangkaian instruksi.

Nah, bagaimana komputer menyimpan data sebanyak itu? Bagaimana komputer mencari informasi yang kita butuhkan?

Di sinilah dua konsep penting bekerja: **Data Structures dan Algorithms**. Atau yang sering kita singkat menjadi DSA.”

**Subtitle (EN):**

“Have you ever opened a hotel booking app, selected your dates, tapped Search, and seen available rooms appear in seconds?

It looks simple, right? But behind that one button, software has to manage lots of data and execute a series of instructions.

How does a computer organize all that data? And how does it find exactly what we need?

That’s where two important concepts come in: **Data Structures and Algorithms**, commonly known as DSA.”

---

### 00:35–01:45 | Apa itu DSA?

**Visual:**

Layar terbagi dua:

- Kiri: rak penyimpanan dengan kotak-kotak berlabel “Data Structure”.
- Kanan: peta langkah dengan panah “Algorithm”.

Lalu muncul tulisan besar: DSA = Data Structures + Algorithms.

**Narasi (ID):**

“DSA adalah singkatan dari Data Structures and Algorithms.

Kita mulai dari Data Structure.

Bayangkan kamu punya banyak buku. Kalau semua buku ditumpuk begitu saja di lantai, mencari satu buku tertentu bakal merepotkan.

Tapi kalau buku-buku itu disusun di rak, dikelompokkan berdasarkan kategori, dan diberi label, semuanya jadi lebih mudah ditemukan.

Itulah gambaran sederhana Data Structure: cara kita menyimpan dan mengatur data supaya bisa digunakan dengan efektif.

Sekarang, bagaimana dengan Algorithm?

Algorithm adalah urutan langkah untuk menyelesaikan suatu masalah.

Misalnya, kamu ingin mencari buku berjudul Clean Code. Kamu bisa memeriksa buku satu per satu, atau langsung menuju rak kategori programming lalu mencari judulnya.

Langkah-langkah yang kamu pilih untuk menemukan buku itu adalah algorithm.

Jadi gampangnya:
**Data Structure mengatur tempat dan bentuk penyimpanan data. Algorithm menentukan langkah untuk mengolah atau mencari data tersebut.**”

**Subtitle (EN):**

“DSA stands for Data Structures and Algorithms.

Let’s start with Data Structures.

Imagine you own lots of books. If you simply pile them all on the floor, finding one specific book becomes difficult.

But if you organize them on shelves, group them by category, and add labels, they become much easier to find.

That’s the basic idea of a Data Structure: a way to store and organize data so it can be used effectively.

Now, what about an Algorithm?

An Algorithm is a sequence of steps used to solve a problem.

For example, if you want to find a book called Clean Code, you could check every book one by one, or go straight to the programming shelf and look for its title.

The steps you choose to find that book are your algorithm.

In simple terms: **Data Structures organize how data is stored. Algorithms define the steps used to process that data.**”

---

### 01:45–02:35 | Analogi dapur

**Visual:**

Animasi dapur restoran:

- Bahan makanan disimpan dalam wadah dan rak berlabel.
- Koki mengikuti resep langkah demi langkah.
- Tampilkan label: “Data Structure = organized ingredients” dan “Algorithm = recipe”.

**Narasi (ID):**

“Contoh lain: dapur restoran.

Bahan makanan disimpan di kulkas, rak, dan wadah yang sudah diatur. Itu mirip Data Structure.

Lalu koki mengikuti resep: potong bawang, panaskan minyak, masukkan bumbu, dan seterusnya. Itu mirip Algorithm.

Resep yang bagus akan sulit dijalankan kalau bahan-bahannya berantakan. Sebaliknya, bahan yang tersusun rapi juga belum tentu menghasilkan makanan kalau kita tidak tahu langkah memasaknya.

Software juga begitu. Kita butuh cara menyimpan data yang tepat dan langkah yang tepat untuk memprosesnya.”

**Subtitle (EN):**

“Here’s another example: a restaurant kitchen.

Ingredients are stored in organized fridges, shelves, and containers. That’s similar to a Data Structure.

Then the chef follows a recipe: chop the onions, heat the oil, add the spices, and so on. That’s similar to an Algorithm.

A good recipe is hard to follow if the ingredients are a mess. And neatly organized ingredients won’t become a meal without the right steps.

Software works the same way. We need the right way to store data and the right steps to process it.”

---

### 02:35–04:15 | Pencarian kamar hotel

**Catatan untuk editor:**

This is a **conceptual teaching model** showing how an application could organize and search room data. It is not a claim about the internal architecture of any specific hotel or booking company.

**Visual:**

Tampilkan ilustrasi aplikasi booking dengan data kamar sederhana:

- Room 101 — available
- Room 102 — booked
- Room 103 — available
- Room 104 — available

Animasi data masuk ke sebuah daftar. Pengguna memilih tanggal dan menekan Search. Sistem memeriksa kamar satu per satu untuk contoh paling sederhana.

**Narasi (ID):**

“Sekarang kita bawa konsep ini ke contoh aplikasi nyata: pencarian kamar hotel.

Bayangkan aplikasi punya daftar kamar seperti ini: Room 101 tersedia, Room 102 sudah dipesan, Room 103 tersedia, dan Room 104 tersedia.

Untuk contoh sederhana, kita simpan data kamar dalam sebuah list Python, yaitu daftar yang punya urutan. Kalau kamu biasa pakai JavaScript, bayangkan sebuah array.

Anggap statusnya sudah sesuai tanggal yang dipilih. Kita periksa kamar 101. Tersedia, jadi simpan nomornya. Kamar 102 sudah dipesan, jadi lewati. Nomor 103 dan 104 juga masuk hasil.

List adalah contoh Data Structure. Langkah memeriksa dan menyaring itu Algorithm. Kalau cuma mencari satu kamar, kita bisa berhenti setelah menemukan yang pertama. Tapi di sini kita ingin semua pilihan. Jadi, setiap kamar harus diperiksa.

Coba tebak, apa hasilnya kalau semua kamar sudah dipesan? Daftar kosong. Kita tetap memeriksa keempat kamar.

Tentu saja, sistem booking sungguhan biasanya jauh lebih kompleks. Ada tanggal check-in dan check-out, jumlah tamu, tipe kamar, harga, aturan inventori, dan data yang bisa berubah. Tetapi contoh sederhana ini membantu kita melihat peran DSA di balik fitur yang sering kita gunakan.”

**Subtitle (EN):**

“Now let’s connect these ideas to a real-world example: hotel room search.

Imagine an app has a list of rooms: Room 101 is available, Room 102 is booked, Room 103 is available, and Room 104 is available.

We’ll store the rooms in a Python list, an ordered collection. If you know JavaScript, think of an array.

Assume the status already reflects the selected dates. Room 101 is available, so we keep its number. Room 102 is booked, so we skip it. We keep rooms 103 and 104 as well.

The list is a data structure. The filtering steps are an algorithm. If we needed just one room, we could stop at the first match. But we want every option, so we check every room.

What if all the rooms were booked? We’d get an empty list. We’d still check all four rooms.

Of course, a real booking system is much more complex. It may involve check-in and check-out dates, guest counts, room types, pricing, inventory rules, and changing data. But this simple example helps us see the role DSA plays in features we use every day.”

**Teks layar:**

- **Data Structure:** List of room records
- **Algorithm:** Check each room and keep the available ones
- **Input:** Room list
- **Output:** `[101, 103, 104]`

---

### 04:15–05:25 | Telusuri kode Python

**Visual:**

Tampilkan kode Python berikut. Sorot daftar kamar, lalu panggilan fungsi dan kondisi `if`. Tahan tampilan hasil saat kamar 102 dilewati.

```python
def kamar_tersedia(daftar):
    hasil = []
    for kamar in daftar:
        if kamar["tersedia"]:
            hasil.append(kamar["nomor"])
    return hasil

kamar = [
    {"nomor": 101, "tersedia": True},
    {"nomor": 102, "tersedia": False},
    {"nomor": 103, "tersedia": True},
    {"nomor": 104, "tersedia": True},
]
print(kamar_tersedia(kamar))  # [101, 103, 104]
```

**Narasi (ID):**

“Lihat contoh kode ini.

Pertama, kita punya list bernama `kamar`. Setiap kamar punya nomor dan status tersedia atau tidak.

Kemudian ada fungsi `kamar_tersedia`. Kita serahkan daftar tadi ke fungsi ini.

Fungsi ini membuat list kosong bernama `hasil`. Setelah itu, perulangan `for` mengambil satu kamar pada setiap langkah.

Kalau statusnya `True`, kita tambahkan nomor kamar menggunakan `append`. Di JavaScript, kamu mungkin biasa menggunakan `push` untuk menambahkan satu item.

Terakhir, fungsi mengembalikan daftar nomor kamar yang tersedia. Nomor mana yang tidak ikut tercetak? Betul, 102.

Perhatikan: list adalah Data Structure yang kita gunakan untuk menyimpan data kamar. Sedangkan proses perulangan dan pengecekan kondisi adalah bagian dari Algorithm.

Belum perlu khawatir kalau kodenya terasa baru. Tujuan kita hari ini bukan menghafal syntax, tetapi mengenali dua peran penting tersebut.”

**Subtitle (EN):**

“Take a look at this code.

First, we have a list called `kamar`. Each room has a number and an availability status.

We pass that list to the `kamar_tersedia` function.

It creates an empty list called `hasil`. The `for` loop takes one room at a time.

If the status is `True`, we use `append` to add the room number. In JavaScript, you might use `push` to add an item.

Finally, the function returns the available room numbers. Which one is missing from the printed result? That’s right, 102.

The list is our data structure. The loop and condition checks are part of the algorithm.

Don’t worry if the syntax feels unfamiliar. Today’s goal isn’t to memorize code. It’s to recognize the two important roles.”

---

### 05:25–05:55 | Asal istilah algoritma

**Visual:**

Animasi komputer awal dengan kartu-kartu data, lalu transisi ke aplikasi modern.

**Narasi (ID):**

“Fun fact: ide tentang algorithm jauh lebih tua daripada komputer modern. Kata ‘algorithm’ berasal dari nama ilmuwan matematika Persia, Muhammad ibn Musa al-Khwarizmi, yang karya-karyanya membantu membentuk perkembangan matematika dan metode perhitungan.

Jadi, algorithm bukan istilah yang lahir karena coding. Komputer modern hanya membuat algorithm bisa dijalankan dalam skala dan kecepatan yang luar biasa.”

**Subtitle (EN):**

“Fun fact: the idea of algorithms is much older than modern computers. The word ‘algorithm’ comes from the name of the Persian mathematician Muhammad ibn Musa al-Khwarizmi, whose work helped shape the development of mathematics and calculation methods.

So, algorithms weren’t invented for coding. Modern computers simply allow algorithms to run at incredible speed and scale.”

---

### 05:55–06:40 | Kenapa engineer perlu DSA?

**Visual:**

Tiga panel:

1. Aplikasi terasa lambat saat data bertambah.
2. Developer mencari penyebab performa.
3. Developer memilih cara penyimpanan dan pencarian data yang lebih tepat.

**Narasi (ID):**

“Terus, kenapa kita sebagai orang yang belajar programming perlu memahami DSA?

Karena saat aplikasi masih punya sepuluh data, hampir semua cara mungkin terasa cepat.

Tapi bagaimana kalau datanya menjadi sepuluh ribu, satu juta, atau lebih?

Pilihan cara menyimpan dan memproses data bisa membuat perbedaan besar.

Saat fitur terasa lambat, kita bisa mencari pekerjaan yang berulang lalu memilih struktur data yang lebih cocok.

Jadi, DSA bukan cuma untuk lulus interview. DSA membantu kita memahami apa yang terjadi di balik kode yang kita tulis.”

**Subtitle (EN):**

“So why should we learn DSA as people who write software?

Because when an app only has ten records, almost any approach may feel fast.

But what happens when the data grows to ten thousand, one million, or more?

The way we store and process data can make a huge difference.

When a feature feels slow, we can look for repeated work and choose a more suitable data structure.

DSA isn’t just about passing interviews. It helps us understand what happens behind the code we write.”

---

### 06:40–07:20 | Tantangan

**Visual:**

Munculkan dua kartu:

- Data Structure = How data is organized
- Algorithm = Steps to solve a problem

Lalu tampilkan pertanyaan satu per satu, dengan jeda tiga detik sebelum jawaban.

**Narasi (ID):**

“Oke, kita rangkum.

Data Structure adalah cara menyimpan dan mengatur data.

Algorithm adalah urutan langkah untuk menyelesaikan masalah atau memproses data.

Daftar nama pengguna dalam sebuah list, itu Data Structure atau Algorithm?

Bagaimana dengan langkah memeriksa nama satu per satu sampai menemukan nama yang dicari?

Jawabannya: yang pertama Data Structure, yang kedua Algorithm.

Kalau kamu bisa membedakan keduanya, berarti fondasi pertama kita sudah terbentuk.”

**Subtitle (EN):**

“Alright, let’s recap.

A Data Structure is a way to store and organize data.

An Algorithm is a sequence of steps used to solve a problem or process data.

Is a list of usernames a data structure or an algorithm?

What about checking each name until we find the one we want?

The answers: the first is a Data Structure, and the second is an Algorithm.

If you can tell the difference, we’ve built our first foundation.”

---

### 07:20–07:40 | Penutup

**Visual:**

Animasi dua kartu “Data Structure” dan “Algorithm” bergabung menjadi logo DSA Made Simple. Tampilkan “Ruang DSA · Bab 01 · Fondasi · 1.3” sebelum teaser “Next: Time Complexity & Big O”.

**Narasi (ID):**

“Coba contoh hotel di bagian 1.3 Ruang DSA. Kenapa kode bisa melambat saat data bertambah? Di episode berikutnya, kita akan membahas Time Complexity dan Big O. Sampai jumpa di CodeAMPP!”

**Subtitle (EN):**

“Try the hotel example in section 1.3 of Ruang DSA. Why can code slow down as data grows? Next time, we'll explore time complexity and Big O. See you on CodeAMPP!”

---

## Editing and production notes

- **Pacing:** Keep the narration lively and conversational. Leave short pauses after key definitions.
- **Visual metaphor consistency:** Use shelves/containers for Data Structures and paths/steps for Algorithms throughout the episode.
- **Code readability:** Show only the relevant lines while explaining them. Avoid shrinking the full code too much.
- **Accessibility:** English subtitles should be concise and synchronized with the Indonesian narration. Use clear contrast and avoid covering important visuals.
- **Sound:** Light, upbeat background music under narration; subtle sound effects for search, data movement, and correct quiz answers.
- **Transitions:** Use simple 2D motion graphics; avoid excessive effects.
- **Accuracy:** Present the hotel booking example as a simplified conceptual model, not a description of any specific company's actual backend.

## Practice exercises

### Exercise 1

Kamu punya daftar harga produk di sebuah Array. Apakah Array termasuk Data Structure atau Algorithm?

**Answer:** Data Structure. Array adalah cara menyimpan dan mengatur sekumpulan nilai.

### Exercise 2

Kamu membuat langkah-langkah untuk mencari harga produk termurah dengan memeriksa semua produk satu per satu. Apakah langkah tersebut Data Structure atau Algorithm?

**Answer:** Algorithm. Itu adalah urutan langkah untuk menyelesaikan masalah pencarian nilai termurah.

### Exercise 3

Dalam aplikasi chat, pesan disimpan dalam sebuah daftar. Program kemudian memeriksa pesan untuk menemukan pesan yang mengandung kata tertentu. Sebutkan contoh Data Structure dan Algorithm-nya.

**Answer:** Daftar pesan dapat disimpan dalam Array (Data Structure). Proses memeriksa pesan dan mencocokkan kata adalah Algorithm. Implementasi nyata bisa memakai pendekatan yang lebih kompleks sesuai kebutuhan.

---

## Key terms glossary

| Term           | Simple explanation                                                        |
| -------------- | ------------------------------------------------------------------------- |
| Data           | Informasi yang diproses komputer, seperti nama, harga, atau status kamar. |
| Data Structure | Cara mengatur dan menyimpan data.                                         |
| Algorithm      | Langkah-langkah untuk menyelesaikan masalah.                              |
| Array          | Kumpulan nilai yang tersusun dalam urutan.                                |
| Loop           | Instruksi untuk mengulang proses.                                         |
| Condition      | Pemeriksaan untuk menentukan tindakan berdasarkan suatu keadaan.          |

## Suggested YouTube metadata

**Title:** What Is DSA? Data Structures & Algorithms Explained Simply | DSA #01

**Description:**
What exactly are Data Structures and Algorithms (DSA), and why do software engineers need them? In this first CodeAMPP episode, we explain DSA using simple everyday analogies, a hotel room search example, and a short Python walkthrough.

Learn how data structures organize information and how algorithms process it — one concept at a time.

**Keywords:** DSA, Data Structures, Algorithms, Learn DSA, Computer Science, Programming for Beginners, Python, Software Engineering

**Thumbnail text:** DSA IS EVERYWHERE!

**Pinned comment idea:**
Can you think of another app feature that uses data structures and algorithms? Share your example below!

---

## Acuan implementasi dan referensi

Untuk `n` kamar dan `k` hasil, waktu O(n), ruang kerja O(1) di luar daftar keluaran O(k). Daftar kosong atau semua kamar penuh menghasilkan `[]`. Simpan analisis ini untuk editor; notasi Big O baru diperkenalkan di episode 002.

- [Ruang DSA — Fondasi, contoh hotel di 1.3](https://data-structure-algorithm-jade.vercel.app/#bab-01)
- [NIST — Data structure](https://xlinux.nist.gov/dads/HTML/dataStructure.html) dan [Algorithm](https://xlinux.nist.gov/dads/HTML/algorithm.html)
- [Python — Data Structures](https://docs.python.org/3/tutorial/datastructures.html)
- [University of St Andrews — Al-Khwarizmi](https://mathshistory.st-andrews.ac.uk/Biographies/Al-Khwarizmi/)
