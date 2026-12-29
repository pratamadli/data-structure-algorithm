function experiment(title, label, options, run, type = '') {
  return { title, type, controls: [{ label, options }], steps: i => run(options[i], i) }
}

function frame(items, selected, note, result, labels) {
  return { items, selected, note, result, labels }
}

function normalize(_, index) {
  const text = ['KOPI   Susu', 'Susu Kopi', 'Kopi Susu'][index]
  const lower = text.normalize('NFC').toLowerCase()
  const key = lower.trim().replace(/\s+/gu, ' ')
  return [
    frame(text.split(' ').map(part => part || '∅'), [], 'Pisahkan pada setiap spasi. Tanda ∅ berarti bagian kosong akibat spasi berlebih.', 'Asli'),
    frame([lower], [0], 'Samakan representasi Unicode dan kapital untuk contoh ini.', 'Huruf kecil'),
    frame(key.split(' '), [0, 1], `Kunci pencarian: “${key}”. Mengubah kapital tidak mengubah urutan kata.`, key === 'kopi susu' ? 'Cocok' : 'Berbeda')
  ]
}

function palindrome(word) {
  const letters = [...word]
  const steps = []
  for (let left = 0; left < letters.length / 2; left++) {
    const right = letters.length - 1 - left
    const same = letters[left] === letters[right]
    const done = right - left <= 1
    steps.push(frame(letters, [left, right], same ? (done ? 'Semua pasangan cocok.' : 'Sama. Geser kedua penunjuk ke tengah.') : 'Pasangan ini berbeda. Tidak perlu memeriksa sisanya.', !same ? 'Berbeda' : done ? 'Palindrom' : 'Cocok'))
    if (!same) break
  }
  return steps
}

function links(action, i) {
  const items = ['A', 'B', 'C']
  const changed = [...items]
  if (i === 0) changed.splice(1, 0, 'X')
  else changed.splice(1, 1)
  return [
    frame(items, [0], 'Kita sudah memegang A. Saat ini A menunjuk B.', 'Awal'),
    frame(changed, [0, 1], i === 0 ? 'Sambungkan X ke B dahulu, baru arahkan A ke X.' : 'Arahkan A ke penerus B, yaitu C. B tidak lagi ada di jalur dari A.', action)
  ]
}

function floyd(_, cycle) {
  const items = ['A', 'B', 'C', 'D']
  const next = [1, 2, 3, cycle ? 1 : null]
  const steps = []
  let slow = 0
  let fast = 0
  do {
    slow = next[slow]
    fast = next[next[fast]]
    const end = fast == null
    const labels = items.map((_, i) => i === slow && i === fast ? 'Keduanya' : i === slow ? 'Lambat' : i === fast ? 'Cepat' : '')
    steps.push(frame(items, [slow, fast], end ? 'Pelari cepat melewati D dan tiba di ujung.' : `Lambat di ${items[slow]}, cepat di ${items[fast]}. ${cycle ? 'Sesudah D kembali ke B.' : 'Sesudah D lintasan berakhir.'}`, end ? 'Lurus' : slow === fast ? 'Siklus' : 'Bergerak', labels))
  } while (fast != null && next[fast] != null && slow !== fast)
  return steps
}

function brackets(text) {
  const stack = []
  const steps = []
  for (const [i, symbol] of [...text].entries()) {
    const opening = '(['.includes(symbol)
    const mismatch = !opening && stack.at(-1) !== (symbol === ')' ? '(' : '[')
    if (opening) stack.push(symbol)
    else if (!mismatch) stack.pop()
    const last = i === text.length - 1
    const result = mismatch ? 'Salah tutup' : !last ? 'Baca' : stack.length ? 'Belum tutup' : 'Seimbang'
    steps.push(frame([...text], [i], `Baca ${symbol}. Tumpukan dari bawah ke atas: ${stack.join(' ') || 'kosong'}. ${mismatch ? 'Penutup tidak cocok dengan puncak.' : ''}`, result))
    if (mismatch) break
  }
  return steps
}

function nextPrice(_, index) {
  const values = [[5, 3, 4, 6], [5, 5, 6], [6, 5, 4]][index]
  const stack = []
  const waits = values.map(() => '–')
  return values.map((price, i) => {
    while (stack.length && values[stack.at(-1)] < price) {
      const j = stack.pop()
      waits[j] = `+${i - j} hari`
    }
    stack.push(i)
    return frame(values, [...stack], `Harga masuk: ${price}. Hijau masih menunggu harga lebih tinggi. Label menunjukkan lama menunggu jika sudah terjawab.`, `Hari ${i + 1}`, [...waits])
  })
}

function ring(_, policy) {
  const slots = ['0', '1', '2']
  return [
    frame(['A', 'B', 'C'], [0], 'A paling depan. Posisi tulis berikutnya mengitari meja dan kembali ke slot 0.', 'Penuh', slots),
    policy === 0 ? frame(['–', 'B', 'C'], [1], 'A selesai dilayani. B menjadi kepala antrean.', 'Ambil A', slots)
      : frame(['A', 'B', 'C'], [0], 'A belum dilayani. Hanya buang sampel terlama bila kebijakannya mengizinkan.', 'D tiba', slots),
    frame(['D', 'B', 'C'], [0], `D memakai slot 0. ${policy ? 'Sampel A tertimpa.' : 'Tidak ada tugas hilang.'} Urutan baca: B, C, D.`, 'B → C → D', slots)
  ]
}

function backlog(_, i) {
  const workers = i + 1
  return [1, 5, 10].map(minutes => {
    const arrived = 12 * minutes
    const served = Math.min(arrived, 8 * workers * minutes)
    return frame([arrived, served, arrived - served], [2], `${workers} pekerja, masing-masing mampu menyelesaikan 8 tugas per menit. Antrean awal kosong, tanpa hambatan lain.`, `${minutes} menit`, ['Masuk', 'Selesai', 'Sisa'])
  })
}

function lookup(id) {
  const names = new Map([[42, 'Ayu'], [13, 'Bima']])
  const selected = names.has(id) ? [[...names.keys()].indexOf(id)] : []
  return [
    frame(['Ayu', 'Bima'], [], 'Simpan nama menggunakan ID sebagai kunci, bukan posisi baris.', 'Indeks', ['42', '13']),
    frame(['Ayu', 'Bima'], selected, `Cari ID ${id}. ${names.has(id) ? 'Baca nilai yang cocok.' : 'Jangan mengganti dengan nama pelanggan lain.'}`, names.get(id) ?? 'Belum ada', ['42', '13'])
  ]
}

function frequencies(text) {
  const counts = new Map()
  const items = text.split(' ')
  return items.map(id => {
    const total = (counts.get(id) ?? 0) + 1
    counts.set(id, total)
    return frame([...counts.keys()], [[...counts.keys()].indexOf(id)], `${id} ${total === 1 ? 'baru terlihat.' : 'masuk lagi. Tambah frekuensi, bukan jumlah ID unik.'}`, `${counts.size} unik`, [...counts.values()].map(n => `${n} kali`))
  })
}

function traversal(mode) {
  const tree = { Toko: ['Pesanan', 'Produk'], Pesanan: ['Baru', 'Retur'], Produk: [null, 'Stok'] }
  const order = []
  function visit(node) {
    if (!node) return
    const [left, right] = tree[node] ?? []
    if (mode === 'Preorder') order.push(node)
    visit(left)
    if (mode === 'Inorder') order.push(node)
    visit(right)
    if (mode === 'Postorder') order.push(node)
  }
  visit('Toko')
  return order.map((name, i) => frame(order.map((_, j) => j + 1), [i], `Urutan sejauh ini: ${order.slice(0, i + 1).join(' → ')}.`, name))
}

function bst(target) {
  const children = { 8: [3, 12], 3: [null, 6] }
  const path = []
  const steps = []
  let node = 8
  while (node != null) {
    path.push(node)
    const left = target < node
    const next = children[node]?.[left ? 0 : 1]
    const found = target === node
    steps.push(frame([...path], [path.length - 1], found ? `${target} ditemukan. Berhenti.` : `${target} ${left ? '<' : '>'} ${node}. Ikuti cabang ${left ? 'kiri' : 'kanan'}${next == null ? ' yang kosong.' : '.'}`, found ? 'Ketemu' : next == null ? 'Tidak ada' : 'Cari'))
    if (found) break
    node = next
  }
  return steps
}

function binary(target) {
  const times = [5, 12, 18, 31, 40, 55, 70]
  const steps = []
  let left = 0
  let right = times.length
  while (left < right) {
    const middle = Math.floor((left + right) / 2)
    const value = times[middle]
    const labels = times.map((_, i) => i === middle ? 'Tengah' : i >= left && i < right ? '•' : '–')
    if (value < target) left = middle + 1
    else if (value > target) right = middle
    const found = value === target
    const note = found ? `Nilai ${target} ada di indeks ${middle}.` : `${value} terlalu ${value < target ? 'kecil' : 'besar'}. Sisa ${right - left} kandidat.`
    steps.push(frame(times, [middle], note, found ? 'Ketemu' : left === right ? 'Tidak ada' : 'Bagi dua', labels))
    if (found) break
  }
  return steps
}

function capacity(limit) {
  const items = [3, 2, 4]
  const loads = [0]
  return items.map((weight, i) => {
    if (loads.at(-1) + weight > limit) loads.push(0)
    loads[loads.length - 1] += weight
    return frame([...loads], [loads.length - 1], `Paket ${i + 1} berbobot ${weight}. Tiap kotak menunjukkan muatan satu hari.`, i < 2 ? `Hari ${loads.length}` : loads.length <= 2 ? 'Cukup' : 'Terlalu kecil')
  })
}

function pushHeap(value) {
  const heap = [3, 8, 6, 12, 9, value]
  let i = heap.length - 1
  const steps = [frame([...heap], [i], 'Tempel nilai baru pada posisi terakhir.', 'Masuk')]
  while (i > 0) {
    const parent = Math.floor((i - 1) / 2)
    if (heap[parent] <= value) break
    heap[i] = heap[parent]
    heap[parent] = value
    steps.push(frame([...heap], [parent], `Nilai ${value} lebih kecil daripada ${heap[i]}. Tukar dengan induknya.`, 'Naik'))
    i = parent
  }
  steps.push(frame(heap, [0], 'Tidak ada induk yang lebih besar dari anaknya. Posisi pertama selalu minimum.', `Min: ${heap[0]}`))
  return steps
}

function ranking(_, distance) {
  const scores = [8, 3, 6, 3]
  const labels = [...'ABCD']
  const sorted = scores.map((_, i) => i).sort((a, b) => distance ? scores[a] - scores[b] : scores[b] - scores[a])
  return sorted.slice(0, 2).map((i, rank) => frame(scores, sorted.slice(0, rank + 1),
    `Urutan ${rank + 1}: ${labels[i]}. Cari angka ${distance ? 'terkecil' : 'terbesar'} berikutnya. ID lebih awal menang jika seri.`, `${rank + 1} terpilih`, labels))
}

function explore(order) {
  const graph = { A: ['B', 'D'], B: ['C'], C: ['D'], D: [] }
  const todo = ['A']
  const visited = []
  const steps = []
  while (todo.length) {
    const current = todo.shift()
    if (visited.includes(current)) continue
    visited.push(current)
    if (order === 'BFS') todo.push(...graph[current])
    else todo.unshift(...graph[current])
    steps.push(frame([...visited], [visited.length - 1], `Kunjungi ${current}. ${order === 'BFS' ? 'Tetangga baru menunggu di belakang antrean.' : 'Dahulukan cabang yang sedang ditelusuri.'}`, order))
  }
  return steps
}

function workflow(_, cycle) {
  const labels = ['Unduh', 'Pecah', 'Meta', 'Vektor', 'Simpan']
  const incoming = [cycle, 1, 1, 1, 2]
  const next = [[1, 2], [3], [4], [4], cycle ? [0] : []]
  const steps = []
  while (incoming.some(n => n >= 0)) {
    const ready = incoming.flatMap((n, i) => n === 0 ? [i] : [])
    const names = ready.map(i => labels[i]).join(', ')
    steps.push(frame(incoming.map(n => n < 0 ? '✓' : n), ready, ready.length ? `Angka = prasyarat tersisa. Bisa mulai: ${names}.` : 'Semua saling menunggu. Unduh tidak boleh menunggu Simpan.', ready.length ? 'Siap' : 'Siklus', labels))
    if (!ready.length) break
    for (const i of ready) {
      incoming[i] = -1
      for (const j of next[i]) incoming[j]--
    }
  }
  return steps
}

function mergeHours(_, i) {
  const end = [12, 14, 15][i]
  const hours = [9, 10, 11, 12, 13, 14]
  const busy = hours.map(h => h < end || h >= 14)
  return [
    frame(hours, hours.flatMap((h, j) => h < end ? [j] : []), `Rapat pertama pukul 09–${end}. Angka menandai awal setiap jam.`, 'Jadwal A'),
    frame(hours, busy.flatMap((value, j) => value ? [j] : []), 'Tambahkan rapat 14–15. Jam tumpang tindih hanya dihitung sekali.', `${busy.filter(Boolean).length} jam sibuk`)
  ]
}

function coffee(_, sealed) {
  const rate = sealed ? 50 : 60
  return [
    frame([rate, 40], [0], `Harga per kg dalam ribuan. Ambil A seberat 2 kg. Sisa ruang 1 kg.`, `${rate * 2} ribu`, ['A', 'B']),
    frame(sealed ? [0, 3] : [2, 1], sealed ? [1] : [0, 1], sealed ? 'B harus dibeli 3 kg utuh. Memilih B saja lebih baik dari A senilai 100 ribu.' : 'Tambahkan 1 kg B. Tidak perlu membeli seluruh 3 kg.', sealed ? '120 ribu' : '160 ribu', ['kg A', 'kg B'])
  ]
}

function knapsack(limit) {
  const choices = [['A', 3, 5], ['B', 2, 3], ['C', 2, 3]]
  const dp = Array(limit + 1).fill(0)
  return choices.map(([name, cost, value]) => {
    const updated = []
    for (let s = limit; s >= cost; s--) {
      if (dp[s - cost] + value > dp[s]) {
        dp[s] = dp[s - cost] + value
        updated.push(s)
      }
    }
    return frame([...dp], updated, `Pertimbangkan ${name}: biaya ${cost}, nilai ${value}. Hijau berarti nilai di kapasitas tersebut membaik.`, `Nilai: ${dp[limit]}`, dp.map((_, i) => i))
  })
}

function subsequence(text) {
  const target = [...'KATU']
  let prev = [0, 0, 0, 0, 0]
  return [...text].map((letter, i) => {
    const row = [0]
    target.forEach((x, j) => row.push(x === letter ? prev[j] + 1 : Math.max(row[j], prev[j + 1])))
    const increased = row.flatMap((v, j) => v > prev[j] ? [j] : [])
    prev = row
    return frame(row, increased, `Bandingkan ${text.slice(0, i + 1)} dengan awalan KATU. Hijau menunjukkan panjang yang bertambah.`, `LCS: ${row[4]}`, ['∅', 'K', 'KA', 'KAT', 'KATU'])
  })
}

function gridCost(middle) {
  const grid = [[1, 2, 90], [4, middle, 1], [1, 1, 1]]
  const cost = [0, Infinity, Infinity]
  return grid.map((row, i) => {
    row.forEach((n, j) => { cost[j] = n + Math.min(cost[j], cost[j - 1] ?? Infinity) })
    return frame([...cost], [2], `Biaya masuk baris ${i + 1}: ${row.join(', ')}. Kotak menunjukkan ongkos minimum untuk tiba di setiap kolom baris ini.`, i === 2 ? `Total: ${cost[2]}` : `Baris ${i + 1}`)
  })
}

function combinations(_, ordered) {
  const letters = ['A', 'B', 'C']
  const pairs = []
  for (const a of letters) {
    for (const b of letters) {
      if (a !== b && (ordered || a < b)) pairs.push(a + b)
    }
  }
  return pairs.map((pair, i) => frame(pairs.slice(0, i + 1), [i], `${pair} ditambahkan. ${ordered ? 'Urutan terbalik juga dihitung.' : 'Urutan terbalik mewakili pilihan yang sama.'}`, `${i + 1} pilihan`))
}

function candidates(_, i) {
  const slots = [1, 2, 3, 4, 5, 6, 7, 8, 9]
  const steps = [['Baris', [1, 2, 3]], ['Kolom', [4, 5, 6]], ['Kotak', [[7, 8], [7, 8, 9], [7]][i]]]
  const excluded = new Set()
  return steps.map(([name, taken]) => {
    taken.forEach(n => excluded.add(n))
    const left = slots.filter(n => !excluded.has(n))
    return frame(slots, left.map(n => n - 1), `${name} memakai ${taken.join(', ')}. ${left.length ? 'Hijau masih boleh dipilih.' : 'Cabang ini buntu. Batalkan pilihan terakhir.'}`, `${left.length} tersisa`)
  })
}

function permissions(mask) {
  const bits = [4, 2, 1]
  const labels = ['Bagi', 'Edit', 'Baca']
  const values = n => bits.map(bit => Number(Boolean(n & bit)))
  const hit = mask & 3
  return [
    frame(values(mask), bits.flatMap((bit, i) => mask & bit ? [i] : []), `Izin pengguna = ${mask}. Kita perlu Edit dan Baca sekaligus.`, 'Pengguna', labels),
    frame(values(3), [1, 2], 'Angka 2 untuk Edit, angka 1 untuk Baca. Syarat gabungan adalah 3.', 'Syarat', labels),
    frame(values(hit), bits.flatMap((bit, i) => hit & bit ? [i] : []), `${mask} AND 3 = ${hit}. ${hit ? 'Ada yang cocok.' : 'Tidak ada kecocokan.'} Semua syarat harus terpenuhi.`, hit === 3 ? 'Boleh' : 'Belum boleh', labels)
  ]
}

function singleBit(n) {
  const values = x => [...x.toString(2).padStart(4, '0')]
  if (!n) return [frame(values(0), [], 'Nol tidak menyalakan sakelar mana pun. Tolak sebelum memeriksa AND.', 'Bukan')]
  const both = n & (n - 1)
  return [
    frame(values(n), [], `Tulis ${n} dengan empat bit.`, `n = ${n}`),
    frame(values(n - 1), [], 'Kurangi satu. Bit aktif paling kanan padam dan semua bit di kanannya menyala.', `n − 1 = ${n - 1}`),
    frame(values(both), values(both).flatMap((x, i) => x === '1' ? [i] : []), `${n} AND ${n - 1} = ${both}. ${both ? 'Lebih dari satu bit aktif pada n.' : 'Tepat satu bit aktif pada n.'}`, both ? 'Bukan' : 'Pangkat dua')
  ]
}

function fenwick(day) {
  const bit = [4, 6, 7, 14]
  const steps = []
  const labels = ['1', '1–2', '3', '1–4']
  for (let i = day; i <= bit.length; i += i & -i) {
    bit[i - 1] += 5
    steps.push(frame([...bit], [i - 1], `Hari ${day} bertambah 5. Perbarui blok ${labels[i - 1]}. Langkah berikutnya ${i} + ${i & -i}.`, `Slot ${i}`, labels))
  }
  return steps
}

function groups(_, connected) {
  const labels = ['A', 'B', 'C', 'D']
  const steps = [
    frame(labels, [], 'Setiap titik mula-mula menjadi wakil dirinya sendiri.', '4 kelompok', labels),
    frame(['A', 'A', 'C', 'D'], [0, 1], 'A dan B memakai wakil yang sama.', '3 kelompok', labels),
    frame(['A', 'A', 'C', 'C'], [2, 3], 'C dan D juga terhubung. Saat ini A dan D masih terpisah.', '2 kelompok', labels)
  ]
  if (connected) steps.push(frame(['A', 'A', 'A', 'A'], [1, 2], 'Kabel B–C menyatukan kedua kelompok. Kini semua memiliki wakil A.', '1 kelompok', labels))
  return steps
}

function matches(text) {
  const pattern = text === 'aaaa' ? 'aa' : 'aba'
  const hits = []
  const steps = []
  for (let i = 0; i <= text.length - pattern.length; i++) {
    const same = text.startsWith(pattern, i)
    if (same) hits.push(i)
    steps.push(frame([...text], [...pattern].map((_, j) => i + j), `Pola ${pattern} ${same ? 'cocok' : 'tidak cocok'} di indeks ${i}. Geser satu agar irisan tidak terlewat.`, `${hits.length} cocok`))
  }
  return steps
}

function mergeLogs(_, i) {
  const a = [1, 6]
  const b = i ? [1, 8] : [3, 8]
  const out = []
  const labels = []
  const steps = []
  while (a.length || b.length) {
    const first = (a[0] ?? Infinity) <= (b[0] ?? Infinity)
    const explanation = `Kepala A: ${a[0] ?? 'habis'}, B: ${b[0] ?? 'habis'}. Pilih ${first ? 'A' : 'B'}. Bila seri, A dahulu.`
    out.push(first ? a.shift() : b.shift())
    labels.push(first ? 'A' : 'B')
    steps.push(frame([...out], [out.length - 1], explanation, `${out.length} log`, [...labels]))
  }
  return steps
}

function windows(_, i) {
  const items = [[2, 3, 5], [-3, 8], [2, 3]][i]
  const steps = []
  let left = 0
  let total = 0
  let best = []
  function record(end, note) {
    const selected = items.flatMap((_, j) => j >= left && j <= end ? [j] : [])
    steps.push(frame(items, selected, note, `Total: ${total}`))
  }
  items.forEach((n, end) => {
    total += n
    record(end, `Tambahkan ${n}. Jika total mencapai 8, coba susutkan.`)
    while (total >= 8) {
      if (!best.length || end - left + 1 < best.length) best = steps.at(-1).selected
      total -= items[left++]
      record(end, `Geser kiri satu langkah. Panjang terkecil sejauh ini ${best.length}.`)
    }
  })
  if (i === 1) steps.push(frame(items, [1], 'Aturan tadi gagal: total hanya 5, padahal 8 sendiri cukup. Data negatif melanggar asumsi.', 'Contoh gagal'))
  else steps.push(frame(items, best, best.length ? 'Rentang 3 dan 5 adalah yang terpendek.' : 'Tidak ada rentang dengan jumlah minimal 8.', best.length ? `Panjang: ${best.length}` : 'Tidak ada'))
  return steps
}

function pairTest(_, i) {
  const items = [[5], [5, 5], [4, 6]][i]
  return [
    frame(items, [0, items.length - 1], 'Versi yang mengizinkan kiri sama dengan kanan selalu menjawab ya di tiga contoh ini.', 'Jumlah: 10'),
    frame(items, items.length === 2 ? [0, 1] : [], items.length === 2 ? 'Dua posisi berbeda, hasil sah.' : 'Hanya ada satu posisi. Tidak boleh membeli barang yang sama dua kali.', items.length === 2 ? 'Cocok' : 'Bug terdeteksi')
  ]
}

function recommend(name, i) {
  const labels = ['A', 'B', 'C', 'D']
  const other = i ? [2, 3] : [0, 1, 3]
  const overlap = other.filter(n => n < 2)
  return [
    frame(labels, [0, 1], 'Ayu menyukai A dan B. Keduanya tidak perlu direkomendasikan lagi.', 'Ayu'),
    frame(labels, other, `Sekarang lihat favorit ${name}. Bandingkan dengan milik Ayu.`, name),
    frame(labels, overlap, `Ada ${overlap.length} menu bersama. ${i ? 'Tidak ada dukungan dari Citra.' : 'D belum disukai Ayu, sehingga bisa diusulkan.'}`, i ? '0 / 4' : '2 / 3')
  ]
}

function delivery(_, i) {
  const arrival = i === 1 ? 12 : 5
  const travel = i === 2 ? 9 : 5
  const start = Math.max(arrival, 8)
  return [
    frame([8, arrival], [arrival > 8 ? 1 : 0], 'Dapur dan kurir mulai bersamaan. Tunggu yang paling lama.', `${start} menit`, ['Dapur', 'Kurir']),
    frame([start, travel], [1], i === 2 ? 'Jalur singkat ditutup. Tambahkan 9 menit dari toko.' : 'Setelah keduanya siap, tambahkan waktu pengantaran.', `${start + travel} menit`, ['Berangkat', 'Antar'])
  ]
}

function friends(_, excluded) {
  const labels = ['Deni', 'Eka']
  return [
    frame([1, 0], [0], 'Bima mengenal Deni. Catat Bima sebagai satu penghubung.', 'Via Bima', labels),
    frame([2, 1], [0, 1], 'Citra mengenal Deni dan Eka. Deni tetap satu kartu, tetapi memiliki dua penghubung.', 'Via Citra', labels),
    frame([2, 1], excluded ? [1] : [0, 1], excluded ? 'Deni dikecualikan. Hanya Eka yang boleh ditampilkan.' : 'Keduanya boleh ditampilkan. Deni didahulukan karena lebih banyak penghubung.', 'Saran', labels)
  ]
}

function chase(_, closed) {
  const cells = [...'M.##.#..P']
  if (closed) cells[4] = '#'
  const steps = []
  let front = [8]
  let distance = 0
  while (front.length) {
    const next = []
    for (const i of front) {
      cells[i] = distance
      for (const j of [i - 3, i + 3, i % 3 ? i - 1 : -1, i % 3 < 2 ? i + 1 : -1]) {
        if (cells[j] === '.' || cells[j] === 'M') {
          next.push(j)
          cells[j] = '…'
        }
      }
    }
    const found = typeof cells[0] === 'number'
    const note = found ? 'Pojok kiri atas tercapai. Untuk mengejar pemain, ikuti angka yang makin kecil.' : next.length ? 'Mulai dari pemain di kanan bawah. Angka menunjukkan jarak, # adalah tembok, … menunggu giliran.' : 'Antrean habis, M masih terpisah dari pemain.'
    steps.push(frame([...cells], front, note, !found && !next.length ? 'Terhalang' : `${distance} langkah`))
    front = next
    distance++
  }
  return steps
}

export const experiments = {
  3: {
    1: experiment('Apa yang dianggap sama?', 'Menu', ['KOPI ··· Susu', 'Susu Kopi', 'Kopi Susu'], normalize),
    3: experiment('Baca dari dua ujung', 'Kata', ['katak', 'kopi', 'taat'], palindrome)
  },
  4: {
    1: experiment('Sambungan dari A', 'Aksi', ['Sisip X', 'Lepas B'], links, 'chain'),
    3: experiment('Dua pelari', 'Setelah D', ['Selesai', 'Kembali ke B'], floyd)
  },
  5: {
    2: experiment('Tutup yang terakhir', 'Kurung', ['([])', '([)]', '(()', ')('], brackets),
    3: experiment('Menunggu harga naik', 'Harga', ['5, 3, 4, 6', '5, 5, 6', '6, 5, 4'], nextPrice)
  },
  6: {
    2: experiment('Tiga slot fisik', 'Saat penuh', ['Layani dahulu', 'Timpa sampel'], ring),
    3: experiment('Beban 12 tugas per menit', 'Pekerja', [1, 2, 3], backlog)
  },
  7: {
    1: experiment('Cari profil pelanggan', 'ID', [42, 13, 99], lookup),
    3: experiment('Hitung notifikasi', 'Urutan', ['e7 e2 e7 e9 e2', 'e1 e1 e1', 'e1 e2 e3'], frequencies)
  },
  8: {
    1: experiment('Enam kunjungan menu', 'Urutan', ['Preorder', 'Inorder', 'Postorder'], traversal),
    3: experiment('Jalur pencarian BST', 'Target', [6, 7, 12], bst, 'chain')
  },
  9: {
    1: experiment('Cari waktu persis', 'Detik', [40, 42, 5, 70], binary),
    3: experiment('Muat dalam dua hari?', 'Kapasitas', [4, 5, 6, 9], capacity)
  },
  10: {
    1: experiment('Masuk ke min heap', 'Tambah', [2, 4, 10], pushHeap),
    3: experiment('Dua dokumen teratas', 'Arti skor', ['Kemiripan', 'Jarak'], ranking)
  },
  11: {
    1: experiment('Urutan kunjungan dari A', 'Cara', ['BFS', 'DFS'], explore, 'chain'),
    3: experiment('Tugas mana yang siap?', 'Unduh', ['Tanpa syarat', 'Tunggu Simpan'], workflow)
  },
  12: {
    2: experiment('Gabungkan dua jadwal', 'Rapat pertama', ['09–12', '09–14', '09–15'], mergeHours),
    3: experiment('Tas tiga kilogram', 'Kopi', ['Curah', 'Kemasan utuh'], coffee)
  },
  13: {
    1: experiment('Kapasitas dan nilai', 'Kapasitas', [5, 4, 2, 0], knapsack),
    3: experiment('Urutan bersama dengan KATU', 'Teks', ['KARTU', 'AKU', 'TUKAR'], subsequence),
    4: experiment('Ongkos ke pojok kanan bawah', 'Biaya tengah', [80, 1, 0], gridCost)
  },
  14: {
    2: experiment('Memilih dua dari tiga', 'Urutan', ['Abaikan', 'Bedakan'], combinations),
    3: experiment('Kandidat Sudoku', 'Isi kotak', ['7, 8', '7, 8, 9', '7'], candidates, 'board')
  },
  15: {
    2: experiment('Baca dan edit', 'Izin', [5, 3, 7, 0], permissions),
    3: experiment('Satu bit aktif?', 'Angka', [8, 10, 3, 1, 0], singleBit)
  },
  16: {
    2: experiment('Blok Fenwick: tambah 5', 'Hari', [2, 1, 3, 4], fenwick),
    3: experiment('Wakil tiap lokasi', 'Kabel B–C', ['Tidak ada', 'Terpasang'], groups),
    4: experiment('Pola yang bertumpuk', 'Teks', ['ababa', 'aaaa', 'abcab'], matches)
  },
  17: {
    2: experiment('Gabungkan dua aliran', 'Waktu B', ['3, 8', '1, 8'], mergeLogs),
    3: experiment('Jumlah minimal 8', 'Data', ['2, 3, 5', '-3, 8', '2, 3'], windows),
    4: experiment('Uji pasangan bernilai 10', 'Harga', ['5', '5, 5', '4, 6'], pairTest)
  },
  18: {
    2: experiment('Kemiripan dengan Ayu', 'Tetangga', ['Bima', 'Citra'], recommend),
    3: experiment('Kapan pesanan tiba?', 'Kondisi', ['Normal', 'Kurir terlambat', 'Jalan ditutup'], delivery),
    4: experiment('Penghubung bersama', 'Deni', ['Boleh muncul', 'Dikecualikan'], friends),
    5: experiment('Jarak dari pemain', 'Tengah', ['Terbuka', 'Tembok'], chase, 'board')
  }
}
