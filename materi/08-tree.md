# Tree & hierarki

## Sesi 1: Traversal

Saat menggambar menu, tampilkan nama folder sebelum isinya. Saat menghitung ukuran folder, hitung isi dahulu. Pohonnya sama, tetapi urutan kunjungannya berbeda.

### 8.1 Silsilah untuk antarmuka

Pohon berakar memiliki satu titik awal (**root**). Setiap simpul lain punya tepat satu induk (**parent**). Anak disebut *child*, dan simpul tanpa anak disebut *leaf*. Garis penghubung disebut sisi.

```text
                 Toko
              /        \
        Pesanan        Produk
        /     \            \
     Baru    Retur         Stok
```

**Depth** menghitung banyak sisi dari akar ke simpul. Retur punya kedalaman 2. **Height** menghitung jalur terpanjang dari simpul ke daun di bawahnya. Pesanan punya tinggi 1, daun 0, Toko 2. Beberapa buku menghitung simpul, bukan sisi; sepakati dulu konvensinya.

Menu bebas punya banyak anak. **Binary tree** membatasi tiap simpul menjadi paling banyak dua anak, kiri dan kanan. Tidak semua binary tree mengurutkan isinya.

### 8.2 Urutan berkunjung mengubah hasil

Bayangkan petugas mendata folder. Saat menyebut nama folder dulu, kamu mendapat daftar isi. Saat menjumlah ukuran file dulu, kamu baru bisa menghitung ukuran folder induknya.

| Cara | Kapan memproses induk? | Hasil pada gambar |
| --- | --- | --- |
| Preorder | Sebelum anak | Toko, Pesanan, Baru, Retur, Produk, Stok |
| Inorder | Di antara kiri dan kanan | Baru, Pesanan, Retur, Toko, Produk, Stok |
| Postorder | Setelah anak | Baru, Retur, Pesanan, Stok, Produk, Toko |

Inorder di sini menganggap Stok anak **kanan** Produk. Untuk pohon dengan jumlah anak bebas, preorder dan postorder tetap jelas; inorder perlu aturan tambahan.

```python
anak = {"Toko": ["Pesanan", "Produk"],
        "Pesanan": ["Baru", "Retur"], "Produk": ["Stok"]}

def tampil(item, dalam=0):
    print("  " * dalam + item)
    for nama in anak.get(item, []):
        tampil(nama, dalam + 1)

tampil("Toko")
```

Cetak terjadi sebelum pemanggilan anak sehingga ini preorder. Fungsi dikunjungi sekali per simpul. Di luar biaya membentuk teks dan indentasi, waktunya O(n), ruang panggilan mengikuti tinggi pohon.

<details>
<summary>Jika baris print dipindah ke bawah loop, siapa yang tercetak pertama dan terakhir?</summary>

Baru tercetak pertama, Toko terakhir. Ini postorder. Urutan seperti ini cocok untuk menghitung total ukuran folder setelah nilai semua anaknya tersedia.

</details>

## Sesi 2: Menu & LCA

Kamu membuka menu **Toko → Pesanan → Retur**. Saat memilih Retur, bagaimana aplikasi tahu bagian menu mana yang harus ikut terbuka?

### 8.3 Menyalakan menu yang benar

Jika tahu induk setiap halaman, tidak perlu menjelajahi seluruh pohon. Ikuti induk dari halaman aktif hingga akar, lalu balik hasilnya. Gunakan ID unik untuk aplikasi yang nama menunya bisa sama.

```python
induk = {"Toko": None, "Pesanan": "Toko", "Produk": "Toko",
         "Baru": "Pesanan", "Retur": "Pesanan", "Stok": "Produk"}

def jalur(item):
    hasil = []
    while item is not None:
        hasil.append(item)
        item = induk[item]
    return hasil[::-1]

print(jalur("Retur"))  # ['Toko', 'Pesanan', 'Retur']
```

Semua kecuali elemen terakhir perlu dibuka; elemen terakhir diberi tanda aktif. Waktu dan ruang O(h + 1) untuk kedalaman h, dengan pencarian induk rata-rata konstan. Kode mengandalkan data pohon yang valid. Untuk data impor, tolak referensi melingkar supaya perulangan tidak macet.

### 8.4 Lowest Common Ancestor (LCA)

Ini induk bersama yang paling dekat, dengan simpul itu sendiri juga boleh menjadi leluhur. Bandingkan jalur dari akar hingga ada perbedaan. Baru dan Retur sama-sama melewati Toko dan Pesanan. Titik bersama terakhirnya **Pesanan**. Saat pindah tab dari Baru ke Retur, cabang Pesanan bisa tetap terbuka.

```text
Toko → Pesanan → Baru
Toko → Pesanan → Retur
          ↑
   terakhir yang sama
```

Untuk membandingkan dua jalur, pasangkan elemen pada kedalaman yang sama. Begitu berbeda, berhenti. Jangan hanya mencocokkan nama folder: dua cabang bisa punya subfolder bernama “Arsip”. Pakai ID unik.

<details>
<summary>Kalau satu produk muncul di dua kategori, apakah satu nilai induk masih cukup?</summary>

Tidak jika kedua jalur perlu disimpan. Buat entri menu berbeda yang merujuk produk yang sama atau pakai graph. Jalur yang ditampilkan bisa mengikuti kategori asal pengguna.

</details>

## Sesi 3: BST

Kamu diminta mencari harga 6 dalam katalog terurut berbentuk pohon. Petunjuk apa yang membolehkanmu mengabaikan satu cabang penuh?

### 8.5 Binary search tree: pohon dengan janji khusus

```text
        8
      /   \
     3    12
      \
       6
```

Dalam BST dengan kunci unik, **semua** nilai di kiri lebih kecil dari induk, semua di kanan lebih besar. Mencari 6: bandingkan dengan 8, ke kiri; bandingkan dengan 3, ke kanan. Membaca secara inorder menghasilkan `3, 6, 8, 12`.

Pencarian mengikuti tinggi pohon. Jika seimbang, O(log n). Jika memasukkan `1, 2, 3, 4` ke BST biasa tanpa penyeimbangan, ia bisa menjadi rantai dan pencarian O(n). Untuk pencarian ID persis, map sering lebih mudah. Pohon terurut menarik ketika perlu urutan atau rentang.

### 8.6 Telusuri tanpa rekursi

```python
# Setiap pasangan menyimpan anak kiri dan kanan.
pohon = {8: (3, 12), 3: (None, 6), 6: (None, None), 12: (None, None)}

def ada(target):
    kini = 8
    while kini is not None:
        if kini == target:
            return True
        kiri, kanan = pohon[kini]
        kini = kiri if target < kini else kanan
    return False

print(ada(6), ada(7))  # True False
```

Untuk 7, kunjungi 8, 3, 6, lalu ke kanan yang kosong. Versi ini hanya mengingat posisi sekarang. Kamus dipakai untuk menggambar sambungan; untuk sekadar mencari apakah kunci ada dalam kamus, langsung gunakan `in`.

<details>
<summary>Bila anak kanan 3 bernilai 10, kenapa pohon itu tidak valid walaupun 10 lebih besar dari 3?</summary>

Seluruh cabang itu ada di kiri 8, jadi harus lebih kecil dari 8 juga. Pemeriksaan induk langsung saja tidak cukup. Setiap simpul mewarisi batas dari leluhurnya.

</details>
