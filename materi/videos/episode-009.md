---
episode: "009"
series: DSA Made Simple
brand: CodeAMPP
title: "Binary Search: Cari Data Tanpa Memeriksa Satu per Satu"
level: Pemula
chapter: "09"
session: 1
section: "9.2 Versi klasik: cari nomor persis"
web_url: "https://data-structure-algorithm-jade.vercel.app/#bab-09"
primary_language: Python
voice_over: id
subtitle: en
target_duration: "06:10"
---

# CodeAMPP — Episode 009: Binary Search

## Tujuan belajar

- Menjelaskan mengapa urutan data menentukan bagian yang aman dicoret.
- Menelusuri `low`, `mid`, dan `high` pada pencarian yang berhasil dan gagal.
- Mengenali kesalahan satu indeks dan membandingkan biaya pencarian dengan pemindaian linear.

## Naskah per segmen

### 00:00–00:35 | Ada kejadian di detik 40?

**Visual:** Tampilkan log `[5, 12, 18, 31, 40, 55, 70]`. Nyalakan lima kartu dari kiri hingga 40. Atur ulang, lalu tutupi semua angka kecuali 31. Tahan tiga detik.

**Narasi (ID):** Seorang pengguna melaporkan bahwa videonya macet tepat di detik empat puluh. Kamu membuka catatan pemutar video. Ada tujuh waktu kejadian. Kalau membaca dari kiri, kamu baru menemukan empat puluh setelah memeriksa lima angka. Bagaimana kalau kita mulai dari tengah? Hanya dengan melihat angka tiga puluh satu, ada empat posisi yang bisa langsung kita coret. Kenapa?

**Subtitle (EN):** A user reports that their video froze exactly forty seconds in. You open the video player's log. There are seven timestamps. Reading from the left, you find forty only after checking five numbers. What if we start in the middle? Just by looking at thirty-one, we can rule out four positions. Why?

### 00:35–01:20 | Kapan boleh mencoret satu sisi?

**Visual:** Buka sisi kiri. Sorot `5, 12, 18, 31` bersama-sama. Tukar sementara kartu 12 dan 40 tanpa memindahkan indeks. Tunjukkan 40 ikut tercoret, lalu pulihkan urutan semula.

**Narasi (ID):** Lihat urutannya. Waktu kejadian disusun dari kecil ke besar. Kalau angka di tengah saja masih terlalu kecil, semua angka di kirinya pasti juga terlalu kecil. Kita tahu itu tanpa harus membaca setiap angka. Cara mencari dengan membelah daerah pencarian seperti ini disebut binary search.

Coba tukar posisi dua belas dan empat puluh. Angka tengah tetap sama. Kalau kita mengambil keputusan tadi, justru empat puluh yang terbuang. Jadi, sebelum memakai cara ini, pastikan datanya sudah terurut berdasarkan nilai yang kamu cari.

**Subtitle (EN):** Look at the order. The timestamps are sorted from smallest to largest. If even the middle number is too small, every number to its left must be too small as well. We know that without reading each number. This way of splitting the search area is called binary search.

Try swapping twelve and forty. The middle number stays the same. If we make the same decision, we'll throw out forty itself. So before using this method, make sure the data is sorted by the value you're searching for.

### 01:20–02:20 | Tiga indeks, tiga pemeriksaan

**Visual:** Letakkan nomor indeks di atas kartu. Gambar garis `high` di luar kartu terakhir. Persempit sorotan setelah setiap keputusan. Bekukan layar pada `[4, 5)` sebelum membuka kartu 40.

```text
[low, high)    mid    waktu[mid]
[0, 7)          3         31
[4, 7)          5         55
[4, 5)          4         40
```

**Narasi (ID):** Kita beri nomor posisi mulai dari nol. Low menandai posisi pertama yang masih perlu diperiksa. High menandai batas yang tidak ikut diperiksa. Jadi low mulai di nol dan high di tujuh, satu langkah setelah indeks terakhir. Ini disebut rentang setengah terbuka.

Untuk mendapatkan mid, ambil rata-rata kedua batas dan bulatkan ke bawah. Tengahnya indeks tiga, berisi tiga puluh satu. Kita sudah tahu empat posisi pertama gugur. Geser low ke empat.

Sekarang tengahnya indeks lima. Isinya lima puluh lima, terlalu besar. Geser high ke lima. Tinggal indeks empat. Buka kartunya. Empat puluh! Tiga pemeriksaan, dan jawaban yang kita kirim adalah indeks empat.

**Subtitle (EN):** Let's number the positions starting at zero. Low marks the first position we still need to check. High marks the boundary we leave out. So low starts at zero and high at seven, one position past the last index. This is called a half-open interval.

To get mid, average the two boundaries and round down. The middle is index three, which holds thirty-one. We already know the first four positions are out. Move low to four.

Now the middle is index five. It holds fifty-five, which is too large. Move high to five. Only index four remains. Turn over the card. Forty! Three checks, and the answer we return is index four.

### 02:20–03:25 | Dari kartu ke Python

**Visual:** Sorot satu cabang setiap kali kartu bergerak. Jalankan target 40, lalu 42. Untuk 42, tahan tampilan saat `low` dan `high` bertemu di 5. Sisakan dua contoh terakhir untuk segmen berikutnya.

```python
def cari(data, target):
    low, high = 0, len(data)
    while low < high:
        mid = (low + high) // 2
        if data[mid] == target:
            return mid
        if data[mid] < target:
            low = mid + 1
        else:
            high = mid
    return None

waktu = [5, 12, 18, 31, 40, 55, 70]
print(cari(waktu, 40))  # 4
print(cari(waktu, 42))  # None
print(cari([], 40), cari([40], 41))  # None None
```

**Narasi (ID):** Di Python, panjang daftar menjadi batas kanan awal. Selama low masih lebih kecil dari high, ada kartu yang bisa dibuka. Dua garis miring membantu kita membagi jumlah kedua batas dengan dua dan membulatkan hasilnya ke bawah.

Kalau cocok, langsung kembalikan mid. Kalau terlalu kecil, lewati posisi tengah dengan menambahkan satu ke mid. Kalau terlalu besar, cukup jadikan mid batas kanan karena batas itu tidak ikut.

Sekarang cari detik empat puluh dua. Jalurnya sama sampai kita membuka empat puluh. Kali ini nilainya terlalu kecil. Low maju ke lima, sama dengan high. Tidak ada kandidat tersisa. Fungsi mengembalikan None, tanda bahwa tidak ada kejadian tepat pada detik itu.

**Subtitle (EN):** In Python, the length of the list is our initial right boundary. As long as low is less than high, there's a card to turn over. The double slash lets us divide the sum of the boundaries by two and round down.

If we have a match, return mid immediately. If the value is too small, skip the middle position by adding one to mid. If it's too large, just make mid the right boundary, since that boundary is excluded.

Now search for second forty-two. We follow the same path until we reveal forty. This time it's too small. Low advances to five, the same as high. No candidates remain. The function returns None, meaning nothing happened at that exact second.

### 03:25–04:35 | Satu langkah yang hilang

**Visual:** Jalankan dua kasus terakhir. Untuk `[40]`, tampilkan kesalahan `low = mid` dua putaran saja, lalu koreksi. Bandingkan dua baris aturan di bawah. Kembali ke baris pertama dan tunjukkan mengapa `[4, 4)` kehilangan 40.

```text
Rentang       high awal    Syarat loop     Jika terlalu besar
[low, high)       n        low < high      high = mid
[low, high]       n - 1    low <= high     high = mid - 1
```

**Narasi (ID):** Daftar kosong langsung menghasilkan None. Sekarang sisakan satu kartu, empat puluh, lalu cari empat puluh satu. Low nol, high satu, mid nol. Kalau kita lupa menambah satu saat menggeser low, nilainya kembali nol. Kita akan membuka kartu yang sama selamanya. Pastikan jarak kedua batas berkurang setiap kali pencarian berlanjut.

Mungkin kamu pernah melihat versi yang menyertakan batas kanan. Di sana, high mulai di indeks terakhir. Saat kedua batas sama, masih ada satu kartu. Kalau nilai tengah terlalu besar, high mundur ke satu posisi sebelum mid.

Jangan campur kedua aturan. Dalam versi kita, mundur satu lagi dari indeks lima tadi justru melewatkan empat puluh. Kesalahan satu posisi ini disebut off-by-one.

**Subtitle (EN):** An empty list returns None immediately. Now leave just one card, forty, and search for forty-one. Low is zero, high is one, and mid is zero. If we forget to add one when moving low, it goes back to zero. We'll keep turning over the same card forever. Make sure the distance between the boundaries shrinks each time the search continues.

You may have seen a version that includes the right boundary. There, high starts at the last index. When the boundaries meet, there's still one card left. If the middle value is too large, high moves to the position just before mid.

Don't mix the two rules. In our version, moving back one more position from index five would skip forty. This one-position mistake is called an off-by-one error.

### 04:35–05:25 | Sejuta waktu kejadian

**Visual:** Susutkan satu juta kandidat menjadi paling banyak 500.000, lalu 250.000. Percepat sampai habis. Tampilkan penghitung pemeriksaan tengah, bukan waktu dalam milidetik. Bandingkan dengan pencarian linear.

**Narasi (ID):** Bayangkan sekarang ada sejuta waktu kejadian. Setelah satu tebakan yang meleset, tersisa paling banyak setengah juta kandidat. Setelah dua tebakan, paling banyak seperempat juta. Sekitar dua puluh pemeriksaan tengah sudah cukup. Pencarian linear bisa membaca sejuta angka.

Untuk array berisi n angka, waktu terburuk pencarian biner tumbuh seperti logaritma n. Ruang kerjanya konstan karena kita hanya memindahkan batas, tanpa menyalin array. Tapi kalau catatannya masih acak dan kamu cuma mencari sekali, membaca dari awal biasanya lebih masuk akal daripada mengurutkan semuanya dulu.

**Subtitle (EN):** Now imagine a million timestamps. After one wrong guess, at most half a million candidates remain. After two, at most a quarter of a million. About twenty midpoint checks are enough. A linear search might read a million numbers.

For an array of n numbers, worst-case binary search time grows like the logarithm of n. Working space is constant because we only move the boundaries, without copying the array. But if the entries are unsorted and you only need one search, reading from the start usually makes more sense than sorting everything first.

### 05:25–06:10 | Tantangan dan penutup

**Visual:** Minta penonton mencari 5 pada log semula. Jeda lima detik. Buka kartu `31 → 12 → 5`. Tampilkan `0` di samping `None`, lalu tautan ke bagian 9.2.

**Narasi (ID):** Giliranmu. Kembali ke tujuh waktu tadi dan cari detik lima. Angka apa saja yang kamu buka? Dan apa hasil fungsinya?

Kita membaca tiga puluh satu, lalu dua belas, lalu lima. Hasilnya nol, indeks pertama. Nol berarti ketemu, bukan gagal. Coba ulangi di bagian 9.2 Ruang DSA.

Kalau beberapa kejadian punya waktu yang sama, fungsi kita berhenti begitu menemukan salah satunya. Di episode berikutnya, kita akan mencari kemunculan pertama, terakhir, dan jumlahnya tanpa membaca semua duplikat.

**Subtitle (EN):** Your turn. Go back to our seven timestamps and search for second five. Which numbers do you reveal? And what does the function return?

We read thirty-one, then twelve, then five. The result is zero, the first index. Zero means we found it, not that we failed. Try it again in section 9.2 of Ruang DSA.

If several events share a timestamp, our function stops as soon as it finds one of them. Next time we'll find the first occurrence, the last one, and the count without reading every duplicate.

## Acuan dan referensi

Python 3.10+. Array sudah terurut naik, nilai boleh berulang. Dengan akses indeks dan perbandingan O(1), waktu terburuk O(log n), ruang kerja O(1) di luar masukan. Hasil satu indeks atau `None` (`null` di JS/TS). Yang dihitung di layar adalah jumlah posisi tengah yang dibaca, bukan jumlah operator pembanding.

- [Ruang DSA — Bagi dua, 9.2](https://data-structure-algorithm-jade.vercel.app/#bab-09)
- [NIST — Binary search](https://xlinux.nist.gov/dads/HTML/binarySearch.html)
- [Python — Ekspresi aritmetika dan pembagian bulat](https://docs.python.org/3/reference/expressions.html#binary-arithmetic-operations)
