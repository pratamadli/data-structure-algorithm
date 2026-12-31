import { icon } from './icons.js'
import { arraySimulations } from './arrays.js'
import { experiments } from './experiments.js'
import { heapTree } from './heaps.js'

const packages = [108, 103, 101, 110, 105, 102]
const times = [5, 12, 18, 31, 40, 55, 70]
const prices = [1, 3, 4, 6, 8]

function frame(items, selected, note, result) {
  return { items, selected, note, result }
}

function searchSteps(target) {
  const match = packages.indexOf(target)
  const inspected = match === -1 ? packages : packages.slice(0, match + 1)
  return inspected.map((id, i) => {
    let note = `Periksa #${id}. Bukan #${target}, lanjut ke kanan.`
    if (id === target) note = `Ketemu! Paket #${id} ada di indeks ${i}, setelah ${i + 1} pemeriksaan.`
    else if (i === packages.length - 1) note = `Sudah periksa ${packages.length} label. Paket #${target} tidak ditemukan.`
    return frame(packages, [i], note)
  })
}

const simulations = [
  { title: 'Pencarian linear', type: 'parcels' },
  arraySimulations,
  {
    title: 'Temukan pola ABABAC',
    steps: [
      frame([...'ABABABAC'], [0, 1, 2, 3, 4], 'Lima huruf pertama cocok dengan awal pola.', 'ABABA'),
      frame([...'ABABABAC'], [5], 'Kita butuh C, tetapi yang ada B. Jangan ulang dari nol.', 'B ≠ C'),
      frame([...'ABABABAC'], [2, 3, 4], 'Ujung ABA sama dengan awal pola. Pakai lagi tiga huruf itu.', 'LPS: 3'),
      frame([...'ABABABAC'], [2, 3, 4, 5, 6, 7], 'Tiga huruf berikutnya BAC melengkapi pola.', 'Indeks 2')
    ]
  },
  {
    title: 'Cache foto LRU', type: 'chain',
    steps: [
      frame(['A', 'B', 'C'], [0], 'A paling lama tidak dilihat. C paling baru.', '3 foto'),
      frame(['B', 'C', 'A'], [2], 'A dibuka lagi. Pindahkan ke ujung tanpa menyalinnya.', 'A dibuka'),
      frame(['C', 'A', 'D'], [2], 'D masuk. B yang sekarang paling lama terpaksa keluar.', 'B keluar')
    ]
  },
  {
    title: 'Isi tumpukan undo', type: 'stack',
    steps: [
      frame(['(kosong)', 'H', 'Ha'], [2], 'Teks sekarang Hai. Versi sebelumnya, Ha, ada di puncak tumpukan.', 'Teks: Hai'),
      frame(['(kosong)', 'H', 'Ha', 'Hai'], [3], 'Simpan Hai di tumpukan undo sebelum mengetik tanda seru.', 'Teks: Hai!'),
      frame(['(kosong)', 'H', 'Ha'], [2], 'Undo: simpan Hai! di redo, lalu ambil Hai dari tumpukan ini.', 'Teks: Hai'),
      frame(['(kosong)', 'H', 'Ha', 'Hai'], [3], 'Redo: simpan Hai di undo, lalu pulihkan Hai! dari redo.', 'Teks: Hai!')
    ]
  },
  {
    title: 'Antrean transkripsi', type: 'chain',
    steps: [
      frame(['A', 'B', 'C'], [0], 'A masuk paling awal. Pekerja mengambil dari kiri.', 'Menunggu: 3'),
      frame(['B', 'C'], [0], 'A diproses. B sekarang paling depan.', 'Menunggu: 2'),
      frame(['B', 'C', 'D'], [2], 'D baru masuk di belakang C. Giliran B tidak berubah.', 'Menunggu: 3'),
      frame(['C', 'D'], [0], 'Setelah A selesai, pekerja mengambil B.', 'Menunggu: 2')
    ]
  },
  {
    title: 'Tabrakan di tabel hash', labels: ['Laci 0', 'Laci 1', 'Laci 2', 'Laci 3', 'Laci 4'],
    steps: [
      frame(['–', '–', 12, '–', '–'], [2], 'Sisa pembagian 12 dengan 5 adalah 2. Simpan di laci 2.', '12 % 5 = 2'),
      frame(['–', '–', 12, '–', '–'], [2], '17 menuju laci yang sama, tapi 12 dan 17 adalah kunci berbeda.', '17 % 5 = 2'),
      frame(['–', '–', 12, 17, '–'], [3], 'Coba laci berikutnya. Laci 3 masih kosong, jadi 17 bisa masuk.', 'Laci 3')
    ]
  },
  {
    title: 'Telusuri induk menu', type: 'chain',
    steps: [
      frame(['Retur'], [0], 'Mulai dari halaman yang sedang dibuka.', 'Depth 2'),
      frame(['Retur', 'Pesanan'], [1], 'Induk Retur adalah Pesanan. Buka cabang ini.', 'Depth 1'),
      frame(['Retur', 'Pesanan', 'Toko'], [2], 'Toko tidak punya induk. Kita sampai di akar.', 'Depth 0'),
      frame(['Toko', 'Pesanan', 'Retur'], [2], 'Balik jalurnya untuk menampilkan navigasi dari akar.', 'Jalur akhir')
    ]
  },
  {
    title: 'Subtitle pada detik 42',
    steps: [
      frame(times, [3], '31 sudah lewat. Cari waktu mulai yang lebih dekat di kanan.', '31 ≤ 42'),
      frame(times, [5], '55 belum dimulai. Coret 55 dan semua waktu sesudahnya.', '55 > 42'),
      frame(times, [4], '40 adalah waktu mulai terakhir yang tidak melebihi 42.', '40 detik')
    ]
  },
  {
    title: 'Podium tiga skor terbaik',
    steps: [
      frame([3, 8, 6], [0], 'Podium penuh. Skor terendah selalu di posisi pertama.', 'Minimum: 3'),
      frame([6, 8, 9], [2], '9 mengalahkan 3. Setelah heap ditata, 6 menjadi batas baru.', 'Masuk: 9'),
      frame([6, 8, 9], [0], '4 tidak lebih tinggi dari 6, jadi podium tidak berubah.', 'Tolak: 4'),
      frame([7, 8, 9], [0], '7 menggantikan 6. Urutkan tiga pemenang saja untuk ditampilkan.', 'Masuk: 7')
    ]
  },
  {
    title: 'Waktu terbaik dari A', labels: ['A', 'B', 'C', 'D'],
    steps: [
      frame([0, '∞', '∞', '∞'], [0], 'Mulai di A. Waktu ke titik lain belum diketahui.', 'Mulai'),
      frame([0, 2, '∞', 9], [1, 3], 'Dari A bisa langsung menuju B atau D. Proses B dulu karena lebih dekat.', 'Dari A'),
      frame([0, 2, 4, 9], [2], 'Ke C lewat B butuh 2 + 2 menit.', 'Dari B'),
      frame([0, 2, 4, 5], [3], 'Ke D lewat C hanya 4 + 1 menit. Lebih cepat dari 9 menit langsung.', '5 menit')
    ]
  },
  {
    title: 'Pilih rapat tanpa bentrok', labels: ['09–13', '09–10', '10–11', '11–12'],
    steps: [
      frame(['A', 'B', 'C', 'D'], [0], 'Kalau mengambil A, semua rapat lain bertabrakan.', '1 rapat'),
      frame(['A', 'B', 'C', 'D'], [1], 'Coba ulang. B selesai paling awal, pukul 10.', '1 rapat'),
      frame(['A', 'B', 'C', 'D'], [1, 2], 'C bisa mulai tepat saat B selesai.', '2 rapat'),
      frame(['A', 'B', 'C', 'D'], [1, 2, 3], 'D juga muat. Kini ada tiga rapat dalam waktu yang lebih pendek.', '3 rapat')
    ]
  },
  {
    title: 'Nilai terbaik per kapasitas', labels: [0, 1, 2, 3, 4, 5],
    steps: [
      frame([0, 0, 0, 0, 0, 0], [], 'Label bawah adalah kapasitas. Tanpa barang, semua nilai nol.', 'Awal'),
      frame([0, 0, 0, 5, 5, 5], [3, 4, 5], 'A bernilai 5 dan baru muat mulai kapasitas 3.', 'Tambah A'),
      frame([0, 0, 3, 5, 5, 8], [2, 5], 'B bernilai 3. Dengan kapasitas 5, A dan B muat bersama.', 'Tambah B'),
      frame([0, 0, 3, 5, 6, 8], [4], 'Pada kapasitas 4, kombinasi B dan C mengalahkan A sendiri.', 'Tambah C')
    ]
  },
  {
    title: 'Mencari jadwal piket', labels: ['Pagi', 'Malam'],
    steps: [
      frame(['Ayu', '–'], [0], 'Coba Ayu untuk shift pagi.', 'Pilih'),
      frame(['Ayu', '×'], [1], 'Malam hanya bisa diisi Ayu. Ia sudah bertugas!', 'Buntu'),
      frame(['Bima', '–'], [0], 'Batalkan pilihan tadi, lalu coba Bima untuk pagi.', 'Mundur'),
      frame(['Bima', 'Ayu'], [1], 'Malam kini bisa diisi Ayu. Semua aturan terpenuhi.', 'Cocok')
    ]
  },
  {
    title: 'Sakelar izin dokumen', labels: ['Bagi · 4', 'Edit · 2', 'Baca · 1'],
    steps: [
      frame([1, 0, 1], [0, 2], 'Bagi dan Baca aktif. Jumlah bobotnya 4 + 1.', 'Izin: 5'),
      frame([1, 1, 1], [0, 1, 2], 'Nyalakan Edit dengan OR. Semua sakelar aktif.', 'Izin: 7'),
      frame([0, 1, 1], [1, 2], 'Matikan Bagi tanpa mengubah Edit atau Baca.', 'Izin: 3'),
      frame([0, 0, 1], [2], 'Balik Edit dengan XOR. Kini hanya Baca yang aktif.', 'Izin: 1')
    ]
  },
  {
    title: 'Autocomplete dengan trie',
    steps: [
      frame(['kopi', 'kota', 'kotak'], [0, 1, 2], 'Ketiganya berada di cabang huruf k lalu o.', 'ko'),
      frame(['kopi', 'kota', 'kotak'], [1, 2], 'Masuk ke cabang t. Kopi tidak ikut lagi.', 'kot'),
      frame(['kopi', 'kota', 'kotak'], [1, 2], 'Kota adalah kata lengkap sekaligus awalan kata lain.', 'kota'),
      frame(['kopi', 'kota', 'kotak'], [2], 'Tersisa satu kata lengkap di jalur ini.', 'kotak')
    ]
  },
  {
    title: 'Dua harga berjumlah 10',
    steps: [
      frame(prices, [0, 4], 'Jumlah terlalu kecil. Geser telunjuk kiri ke kanan.', '1 + 8 = 9'),
      frame(prices, [1, 4], 'Jumlah terlalu besar. Geser telunjuk kanan ke kiri.', '3 + 8 = 11'),
      frame(prices, [1, 3], 'Masih kurang. Geser telunjuk kiri sekali lagi.', '3 + 6 = 9'),
      frame(prices, [2, 3], 'Dua barang berbeda tepat menghabiskan saldo.', '4 + 6 = 10')
    ]
  },
  {
    title: 'Mesin pencari menu', labels: ['A', 'B', 'C', 'D'],
    steps: [
      frame(['30', '80', '20', '45'], [0, 1, 3], 'Angka menunjukkan jumlah terjual. A, B, dan D mengandung kata kopi.', 'kopi'),
      frame(['30', '80', '20', '45'], [0, 2, 3], 'Susu muncul di A, C, dan D.', 'susu'),
      frame(['30', '80', '20', '45'], [0, 3], 'Hanya A dan D yang mengandung kedua kata.', 'Irisan'),
      frame(['30', '80', '20', '45'], [3], 'D lebih laris dari A. B paling laris, tetapi tidak cocok dengan kueri.', 'D menang')
    ]
  }
]

function parcel(id, index, step) {
  const active = index === step
  const passed = index < step
  return `<div class="parcel ${active ? 'active' : passed ? 'passed' : ''}">
    <svg viewBox="0 0 112 112" aria-hidden="true" fill="none">
      <ellipse cx="56" cy="101" rx="46" ry="7" fill="#174e47" opacity=".09"/>
      <g stroke="#79421c" stroke-linejoin="round" stroke-width="1.6">
        <path d="M12 36 53 20 98 34 58 52Z" fill="#ffdda3"/>
        <path d="M12 36 58 52V102L12 84Z" fill="#f8c279"/>
        <path d="M58 52 98 34V83L58 102Z" fill="#dda05a"/>
        <path d="M32 28 78 43" opacity=".65"/>
        <path d="m29 42 41-17 12 4-41 17v16l-3-3-3 1-3-4-3 1Z" fill="#fff0c6" stroke="#a36731" stroke-width="1"/>
        <path d="m68 60 21-10v17L68 77Z" fill="#fff9ed" stroke-width="1"/>
        <path d="M72 62v9m3-10v9m4-11v9m2-10v9m4-11v9" stroke-width="1.5"/>
        <path d="m20 74 13 5m-10-7v-7m-3 2 3-2 3 4m4 6v-7m-3 2 3-2 3 4" stroke-width="1.4" stroke-linecap="round"/>
      </g>
      ${active ? `<g transform="translate(72 29) rotate(-8)">
        <path d="M14 15 32 36" stroke="#143c3d" stroke-width="11" stroke-linecap="round"/>
        <path d="M17 19 32 36" stroke="#22b99b" stroke-width="6" stroke-linecap="round"/>
        <circle r="23" fill="#38bfa3" stroke="#123c3d" stroke-width="2"/>
        <circle r="18" fill="#d7f9f8" fill-opacity=".94" stroke="#123c3d" stroke-width="2"/>
        <path d="M-12-2Q-10-12 0-12" stroke="white" stroke-width="5" stroke-linecap="round"/>
      </g>` : ''}
    </svg>
    <b>#${id}</b>
  </div>`
}

export function showSimulation(section, index, sessionIndex) {
  const chapter = simulations[index]
  const simulation = Array.isArray(chapter) ? chapter[sessionIndex] : experiments[index + 1]?.[sessionIndex + 1] ?? chapter
  const { title, type = '', controls } = simulation
  const isSearch = type === 'parcels'
  let steps = simulation.steps
  let step = 0
  section.innerHTML = `
    <div class="stage">
      <div class="sim-head">
        <h2><span>${icon('MousePointerClick')}</span>${title}</h2>
        ${isSearch ? `<label class="target">${icon('Crosshair')}Target
          <select aria-label="Pilih target paket">
            ${[...packages, 999].map(id => `<option value="${id}" ${id === 105 ? 'selected' : ''}>#${id}</option>`).join('')}
          </select></label>` : '<strong></strong>'}
      </div>
      ${controls ? `<div class="array-controls">${controls.map(({ label }) =>
        `<label class="target">${label}<select aria-label="${label}"></select></label>`).join('')}</div>` : ''}
      <div class="scene ${type}"></div>
    </div>
    <div class="console">
      <div class="explain" aria-live="polite"><b></b><p></p></div>
      <div class="controls">
        <button class="icon reset" aria-label="Ulangi simulasi" title="Ulangi simulasi">${icon('RotateCcw')}</button>
        <button class="prev" aria-label="Langkah sebelumnya">${icon('ChevronLeft')}</button>
        <button class="next"></button>
      </div>
    </div>`
  const find = selector => section.querySelector(selector)
  if (controls) {
    const selects = [...section.querySelectorAll('.array-controls select')]
    function update() {
      const values = []
      controls.forEach(({ initial = 0, options, min }, i) => {
        const select = selects[i]
        const choices = typeof options === 'function' ? options(values[0]) : options
        const first = min ? min(values[0]) : 0
        const value = select.selectedIndex < 0 ? initial : select.selectedIndex
        select.replaceChildren(...choices.map((label, j) => {
          const option = new Option(label, j)
          option.disabled = j < first
          return option
        }))
        select.selectedIndex = Math.max(first, Math.min(value, choices.length - 1))
        values.push(select.selectedIndex)
      })
      steps = simulation.steps(...values)
      step = 0
    }
    update()
    find('.array-controls').onchange = () => { update(); draw() }
  }
  if (isSearch) {
    const select = find('select')
    steps = searchSteps(Number(select.value))
    select.onchange = () => {
      steps = searchSteps(Number(select.value))
      step = 0
      draw()
    }
  }
  function draw() {
    const { items, selected, note, result, labels = simulation.labels, cursor } = steps[step]
    if (!isSearch) find('.sim-head strong').textContent = result
    const tiles = items.map((item, i) => {
      if (type === 'parcels') return parcel(item, i, step)
      return `<div class="tile ${selected.includes(i) ? 'selected' : ''} ${cursor === i ? 'cursor' : ''}">
        <b>${item}</b>${type === 'heap' ? `<small>${i}</small>` : labels ? `<small>${labels[i]}</small>` : ''}
      </div>`
    }).join(type === 'chain' ? icon('ArrowRight') : '')
    find('.scene').innerHTML = type === 'heap'
      ? `${heapTree(items, selected)}<div class="heap-array">${tiles}</div>`
      : tiles
    find('.explain b').textContent = isSearch ? `Pemeriksaan ke-${step + 1}` : `Langkah ${step + 1} dari ${steps.length}`
    find('.controls').hidden = Boolean(controls) && steps.length === 1
    find('.explain p').textContent = note
    find('.prev').disabled = step === 0
    find('.next').innerHTML = step === steps.length - 1 ? `Ulangi ${icon('RotateCcw')}` : `Lanjut ${icon('ArrowRight')}`
  }
  find('.reset').onclick = () => { step = 0; draw() }
  find('.prev').onclick = () => { step--; draw() }
  find('.next').onclick = () => { step = (step + 1) % steps.length; draw() }
  draw()
}
