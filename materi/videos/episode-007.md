---
episode: "007"
series: DSA Made Simple
brand: CodeAMPP
title: "Array Operations: Insert, Delete & Search — Apa yang Terjadi Saat Data Berubah?"
level: Pemula
chapter: "02"
session: 2
section: "2.4 Mengganti isi berbeda dari menyisipkan"
web_url: "https://data-structure-algorithm-jade.vercel.app/#bab-02/2"
primary_language: Python
voice_over: id
subtitle: en
target_duration: "06:25"
---

# CodeAMPP — Episode 007: Sisip, hapus, dan cari

## Tujuan belajar

- Memprediksi elemen mana yang harus bergeser saat menyisipkan atau menghapus.
- Membandingkan biaya operasi di ujung, di tengah, dan di depan.
- Mencari produk berdasarkan ID untuk memperbarui keranjang.

## Naskah per segmen

### 00:00–00:30 | Satu angka baru

**Visual:** Empat kotak `[10, 20, 30, 40]`. Letakkan kartu 25 di atas indeks 2. Perlihatkan sebentar 30 tertimpa, lalu batalkan.

**Narasi (ID):** Kemarin kita bisa langsung membaca angka tiga puluh di indeks dua. Sekarang ada angka baru, dua puluh lima. Kita ingin menaruhnya di posisi itu tanpa kehilangan tiga puluh. Kalau kita langsung menulis di sana, apa yang terjadi? Tiga puluh hilang. Jadi bagaimana caranya membuka satu tempat lagi?

**Subtitle (EN):** Last time we could read thirty directly at index two. Now we have a new number, twenty-five. We want to put it there without losing thirty. What happens if we just write to that position? Thirty disappears. So how can we open up another spot?

### 00:30–01:35 | Sisipkan 25

**Visual:** Mulai dari `[10, 20, 30, 40]` dengan satu slot cadangan. Geser `40: 3 → 4`, lalu `30: 2 → 3`. Masukkan 25 di indeks 2. Jangan tampilkan 50.

```python
numbers = [10, 20, 30, 40]
numbers.insert(2, 25)
print(numbers)  # [10, 20, 25, 30, 40]
```

**Narasi (ID):** Anggap masih ada satu slot kosong di kanan. Angka mana yang harus pindah dulu? Kalau kita memindahkan tiga puluh ke kanan sekarang, kita menimpa empat puluh. Jadi mulai dari ujung. Geser angka empat puluh ke slot kosong. Baru geser tiga puluh ke bekas tempat empat puluh.

Sekarang indeks dua kosong. Masukkan dua puluh lima. Di Python kita memanggil insert dengan dua informasi: posisi tujuan dan nilai baru. Empat angka lama masih ada, urutannya tetap, dan panjang daftar menjadi lima.

Ada dua angka lama yang bergeser. Kalau kita menyisipkan di paling depan, keempatnya harus pindah. Untuk daftar sepanjang n, pekerjaan itu bisa mencapai O n.

**Subtitle (EN):** Suppose there's a spare slot on the right. Which number should move first? If we move thirty to the right now, we'll overwrite forty. So start at the end. Move forty one place to the right. Then move thirty into the spot forty just left.

Index two is now free. Insert twenty-five. In Python we call insert with two pieces of information: the destination index and the new value. All four original numbers are still there in the same order, and the list now has five elements.

Two original numbers shifted. If we inserted at the very front, all four would have to move. For a list of length n, that can take O(n) work.

### 01:35–02:30 | Hapus 20

**Visual:** Kembali ke empat angka awal, **tanpa 25**. Angkat 20 dari indeks 1. Geser 30 ke 1 lalu 40 ke 2. Tunjukkan `[10, 30, 40]` dan `keluar = 20`.

```python
numbers = [10, 20, 30, 40]
keluar = numbers.pop(1)
print(keluar, numbers)  # 20 [10, 30, 40]
```

**Narasi (ID):** Kita mulai lagi dari empat angka semula. Kali ini ambil dua puluh. Indeksnya satu. Di Python, pop dengan argumen satu mengeluarkan elemen di posisi itu dan mengembalikannya kepada kita. Yang kita berikan adalah indeks, bukan nilai yang dicari.

Perhatikan celahnya. Tiga puluh maju satu tempat, disusul empat puluh. Sepuluh tidak perlu bergerak. Jadi ada dua pergeseran, bukan tiga. Dua puluh diambil, tidak ikut bergeser.

Di JavaScript, gunakan splice untuk menghapus satu elemen di tengah. Metode pop di JavaScript hanya mengambil elemen terakhir. Jangan tertukar saat berganti bahasa.

**Subtitle (EN):** Let's start again with the original four numbers. This time take out twenty. Its index is one. In Python, pop with the argument one removes the element at that position and returns it to us. We pass the index, not the value we're looking for.

Watch the gap. Thirty moves one place to the left, followed by forty. Ten doesn't need to move. That's two shifts, not three. Twenty was removed, not shifted.

In JavaScript, use splice to remove one element in the middle. JavaScript's pop method only takes the last element. Keep that difference in mind when switching languages.

### 02:30–03:20 | Tambah dan ambil di ujung

**Visual:** Gunakan salinan baru empat angka awal. Tambahkan 50 di indeks 4, tahan hasil pertama, lalu angkat hanya 50. Tampilkan `append ↔ push` dan `pop() ↔ pop()`.

```python
numbers = [10, 20, 30, 40]
numbers.append(50)
print(numbers)  # [10, 20, 30, 40, 50]
keluar = numbers.pop()
print(keluar, numbers)  # 50 [10, 20, 30, 40]
```

**Narasi (ID):** Apa bedanya kalau kita bekerja di ujung? Dari empat angka awal, tambahkan lima puluh dengan append. Ini mirip push di JavaScript. Sekarang panggil pop tanpa argumen. Lima puluh keluar dan kita kembali ke empat angka awal.

Tidak satu pun angka lama berganti indeks. Pada array dinamis yang umum, kedua operasi ujung ini berbiaya O satu secara amortisasi. Artinya, biaya per operasi tetap konstan kalau kita membagi total pekerjaan sepanjang rangkaian operasi. Satu penambahan tertentu masih bisa mahal. Penyebabnya kita lihat di episode berikutnya.

**Subtitle (EN):** What's different when we work at the end? Starting with the original four numbers, add fifty with append. That's similar to push in JavaScript. Now call pop with no argument. Fifty comes out and we're back to the original four numbers.

None of the original numbers changed index. On typical dynamic arrays, both operations at the end cost amortized O(1). That means the cost per operation stays constant when we spread the total work over a sequence of operations. One particular addition can still be expensive. We'll see why next time.

### 03:20–04:20 | Bagaimana kalau hanya tahu nilainya?

**Visual:** Sorot indeks 0, 1, 2 untuk target 30. Untuk 99, mulai ulang dan sorot keempat indeks sebelum menampilkan `None`. Buka tabel biaya satu baris setiap kali operasi disebut.

```python
def cari_angka(numbers, target):
    for i, nilai in enumerate(numbers):
        if nilai == target:
            return i
    return None

numbers = [10, 20, 30, 40]
print(cari_angka(numbers, 30))  # 2
print(cari_angka(numbers, 99))  # None
```

```text
Baca indeks sah             O(1)
Cari linear, terburuk       O(n)
Tambah / ambil di ujung    O(1) amortisasi
Sisip / hapus di depan     O(n)
```

**Narasi (ID):** Tadi kita tahu dua puluh ada di mana. Bagaimana kalau hanya diberi nilainya? Anggap urutan data bisa berubah dan kita tidak punya catatan posisi. Pakai pencarian linear seperti di episode sebelumnya.

Cari tiga puluh. Sepuluh belum cocok, dua puluh belum cocok, tiga puluh cocok. Kita mengembalikan dua, bukan tiga, karena yang diminta indeksnya. Untuk sembilan puluh sembilan, kita memeriksa keempat angka sebelum mengembalikan None. Kasus terburuknya O n.

Jadi meskipun membaca sebuah indeks murah, menemukan indeksnya bisa mahal. Setelah ketemu pun, kalau kita ingin menghapus elemen pertama, semua elemen setelahnya masih harus maju.

**Subtitle (EN):** Earlier we knew where twenty was. What if we're only given the value? Assume the order could change and we have no record of positions. Use linear search as we did last time.

Look for thirty. Ten doesn't match, twenty doesn't match, thirty does. We return two, not three, because we want the index. For ninety-nine, we check all four numbers before returning None. The worst case is O(n).

So even though reading a known index is cheap, finding that index can be expensive. And even once we've found it, if we want to remove the first element, every element after it still has to move forward.

### 04:20–05:45 | Satu keranjang, dua jenis penambahan

**Visual:** Mulai dengan Keyboard ×1 dan Mouse ×2. Sorot pencocokan ID 2, naikkan jumlah Mouse menjadi 3. Cari ID 3, buat baris Monitor ×1. Keluarkan Keyboard; dua baris tersisa bergeser.

```python
def tambah(cart, product):
    for item in cart:
        if item["id"] == product["id"]:
            item["quantity"] += 1
            return
    cart.append({**product, "quantity": 1})

cart = [
    {"id": 1, "name": "Keyboard", "quantity": 1},
    {"id": 2, "name": "Mouse", "quantity": 2},
]
tambah(cart, {"id": 2, "name": "Mouse"})
tambah(cart, {"id": 3, "name": "Monitor"})
cart.pop(0)
for item in cart:
    print(item["name"], item["quantity"])  # Mouse 3 lalu Monitor 1
```

**Narasi (ID):** Buka keranjang belanja. Sudah ada satu Keyboard dan dua Mouse. Kita klik tambah Mouse sekali lagi. Apakah perlu membuat baris baru? Cari ID produknya dulu. Keyboard punya ID satu, jadi kita lanjut. Mouse punya ID dua. Cocok. Naikkan jumlahnya dari dua menjadi tiga, lalu langsung keluar dari fungsi.

Coba tambahkan Monitor. ID tiga tidak ditemukan. Baru setelah perulangan selesai kita membuat satu baris dengan jumlah satu. Kalau baris itu dibuat setiap kali sebuah ID tidak cocok, kita bisa membuat duplikat sebelum mencapai produk yang benar.

Terakhir, hapus Keyboard di posisi nol. Tersisa tiga Mouse dan satu Monitor. Contoh ini mengubah keranjang secara langsung. Untuk keranjang kecil, pencarian linear mungkin cukup. Kalau pencarian berdasarkan ID makin sering dan daftarnya panjang, pertimbangkan kamus Python atau Map di JavaScript.

**Subtitle (EN):** Open the shopping cart. It already holds one keyboard and two mice. We click to add one more mouse. Do we need another row? Look up the product ID first. The keyboard has ID one, so we move on. The mouse has ID two. A match. Increase the quantity from two to three and return from the function immediately.

Try adding a monitor. We don't find ID three. Only after the loop ends do we create a row with quantity one. If we created that row every time an ID didn't match, we could create duplicates before reaching the right product.

Finally, remove the keyboard at position zero. Three mice and one monitor remain. This example changes the cart directly. For a small cart, linear search might be enough. If ID lookups become frequent and the list is long, consider a Python dictionary or a JavaScript Map.

### 05:45–06:25 | Uji dengan empat tiket

**Visual:** Beri jeda sebelum memunculkan jawaban untuk `numbers[3]` dan hapus pertama. Di Ruang DSA, pilih **Sisip X**, indeks 0. Geser D, C, B, A. Akhiri dengan empat slot penuh.

**Narasi (ID):** Coba jawab untuk daftar awal. Berapa biaya membaca indeks tiga? O satu. Menghapus elemen pertama? O n, karena sisanya bergeser. Kenapa menyisipkan di depan juga begitu?

Coba simulasi tiket di Ruang DSA, Bab dua sesi kedua. Agar X masuk paling depan, semua tiket lama harus mundur satu posisi. Tapi bagaimana kalau tidak ada ruang kosong di belakang? Berikutnya, kita akan melihat cara array dinamis tumbuh.

**Subtitle (EN):** Try these questions about the original list. What does reading index three cost? O(1). Removing the first element? O(n), because the rest shift. Why does inserting at the front cost that much too?

Try the ticket simulation in Ruang DSA, chapter two, session two. For X to go first, every existing ticket has to move back one place. But what if there's no spare room at the end? Next, we'll see how a dynamic array grows.

## Acuan dan referensi

Untuk daftar padat sepanjang n sebelum operasi, sisip di i menggeser `n − i` elemen dan hapus di i menggeser `n − i − 1`. Hitung perubahan indeks, bukan salinan saat resize. Pencarian memakai O(1) ruang kerja dan mengembalikan kecocokan pertama atau `None`, termasuk untuk daftar kosong. Gunakan `null` di versi JS/TS web.

- [Ruang DSA — Sisip & hapus, 2.4](https://data-structure-algorithm-jade.vercel.app/#bab-02/2)
- [Python — More on lists](https://docs.python.org/3/tutorial/datastructures.html#more-on-lists)
- [Open Data Structures — ArrayStack](https://opendatastructures.org/ods-python/2_1_ArrayStack_Fast_Stack_O.html)
- [MDN — Array.prototype.splice()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice)
