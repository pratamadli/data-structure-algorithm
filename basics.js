import { icon } from './icons.js'

const format = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 })
const number = value => format.format(value)

export function sessionsFor(md) {
  const [title, ...parts] = md.trim().split(/^## Sesi \d+: /m)
  return parts.map(part => {
    const [name, ...content] = part.split('\n')
    return { name, md: title + content.join('\n').replace(/^### /gm, '## ') }
  })
}

// Keep the original Top K and Pencarian AI bookmarks when inserting heap lessons.
const heapRoutes = ['', 'insert', 'extract', '2', '3']

export function sessionLink(id, index = 0) {
  const part = id === 'bab-10' ? heapRoutes[index] : index + 1
  return index === 0 ? `#${id}` : `#${id}/${part}`
}

export function showSessions(heading, { id, number, sessions }, index) {
  const nav = document.createElement('nav')
  nav.className = 'sessions'
  nav.setAttribute('aria-label', `Sesi belajar Bab ${Number(number)}`)
  nav.innerHTML = sessions.map(({ name }, i) => `
    <a href="${sessionLink(id, i)}" ${i === index ? 'aria-current="step"' : ''}>
      <b>${i + 1}</b>${name}
    </a>`).join('')
  heading.after(nav)
}

function slider(label, min, max, value) {
  return `<label class="lab-slider">${label} <output>${number(value)}</output>
    <input type="range" min="${min}" max="${max}" value="${value}" aria-label="${label}">
  </label>`
}

function lab(box, title, controls, body, draw) {
  box.innerHTML = `<div class="lab-title">${icon('MousePointerClick')}${title}</div>
    ${controls}${body}<div class="lab-note" aria-live="polite"></div>`
  const inputs = [...box.querySelectorAll('input')]
  const update = () => {
    const values = inputs.map(input => {
      input.previousElementSibling.value = number(input.valueAsNumber)
      return input.valueAsNumber
    })
    box.querySelector('.lab-note').textContent = draw(...values)
  }
  box.oninput = update
  update()
}

function growth(box) {
  const models = ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)']
  const maxOperations = 1_000_000 ** 2
  lab(box, 'Seberapa cepat pekerjaan bertambah?',
    slider('Jumlah data (n)', 10, 1_000_000, 1_000) +
    `<div class="presets">${[10, 1_000, 10_000, 1_000_000].map(n =>
      `<button value="${n}">${number(n)}</button>`).join('')}</div>`,
    `<div class="growth-chart">${models.map(model =>
      `<div class="growth-row"><b>${model}</b><span><i></i></span><output></output></div>`).join('')}
    </div><small>Skala logaritmik: tiap garis vertikal ke kanan berarti 1.000 kali nilai sebelumnya. Dari 1 sampai 1 triliun. Angka dibulatkan, bukan waktu dalam detik.</small>`,
    n => {
      const log = Math.log2(n)
      const values = [1, log, n, n * log, n * n]
      box.querySelectorAll('.growth-row').forEach((row, i) => {
        row.querySelector('output').value = number(values[i])
        row.querySelector('i').style.width = `${100 * Math.log10(values[i]) / Math.log10(maxOperations)}%`
      })
      return `Pada ${number(n)} data, n² menghasilkan ${number(n)} kali pekerjaan model linear. Membagi dua sampai tersisa paling banyak satu butuh sekitar ${Math.ceil(log)} langkah.`
    })
  const range = box.querySelector('input')
  box.querySelectorAll('button').forEach(button => button.onclick = () => {
    range.value = button.value
    range.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

function cells(count) {
  return Array.from({ length: count }, (_, i) => `<span>${i + 1}</span>`).join('')
}

function loops(box) {
  lab(box, 'Dua daftar, dua cara menghitung',
    `<div class="lab-pair">${slider('Orang (n)', 1, 6, 3)}${slider('Produk (m)', 1, 6, 2)}</div>`,
    `<div class="lab-pair">
      <div><b>Dibaca terpisah</b><div class="grid-count separate"></div><output></output></div>
      <div><b>Semua pasangan</b><div class="grid-count nested"></div><output></output></div>
    </div>`,
    (n, m) => {
      const separate = box.querySelector('.separate')
      const nested = box.querySelector('.nested')
      separate.style.gridTemplateColumns = `repeat(${Math.max(n, m)}, 1fr)`
      separate.innerHTML = cells(n) + cells(m)
      separate.children[n].style.gridColumnStart = '1'
      nested.style.gridTemplateColumns = `repeat(${m}, 1fr)`
      nested.innerHTML = cells(n * m)
      separate.nextElementSibling.value = `${n} + ${m} = ${n + m}`
      nested.nextElementSibling.value = `${n} × ${m} = ${n * m}`
      return `Satu kotak = satu operasi. Menambah satu orang berarti satu langkah lagi di kiri, tetapi ${m} langkah lagi di kanan.`
    })
}

function matrix(box) {
  lab(box, 'Berapa slot yang harus disimpan?',
    slider('Ukuran (n)', 1, 6, 3),
    `<div class="lab-pair">
      <div><b>Salinan daftar</b><div class="grid-count separate"></div><output></output></div>
      <div><b>Matriks persegi</b><div class="grid-count"></div><output></output></div>
    </div><small>Angka pada kotak adalah nomor slot, bukan nilai yang disimpan.</small>`,
    n => {
      box.querySelectorAll('.grid-count').forEach((grid, i) => {
        const count = i === 0 ? n : n * n
        grid.style.gridTemplateColumns = `repeat(${n}, 1fr)`
        grid.innerHTML = cells(count)
        grid.nextElementSibling.value = `${count} slot`
      })
      return `Satu penghitung tetap memakai satu slot. Daftar memakai ${n} slot, matriks memakai ${n} × ${n} = ${n * n} slot.`
    })
}

function memory(box) {
  lab(box, 'Berapa banyak data yang ditahan?',
    slider('Jumlah blok dalam file', 1, 20, 20),
    `<small>Model sederhana: 1 blok = 250 MB. Abaikan biaya objek dan buffer lainnya.</small>
     ${['Muat semua', 'Baca satu blok bergantian'].map(label =>
       `<div class="memory-row"><span>${label}</span><output></output><div>${'<i></i>'.repeat(20)}</div></div>`).join('')}`,
    n => {
      box.querySelectorAll('.memory-row').forEach((row, index) => {
        const held = index === 0 ? n : 1
        row.querySelector('output').value = `${number(held * 250)} MB`
        row.querySelectorAll('i').forEach((cell, i) => cell.classList.toggle('held', i < held))
      })
      return `Keduanya membaca ${number(n * 250)} MB. Cara kedua memakai ulang tempat untuk satu blok, asalkan hasil tiap blok langsung diproses.`
    })
}

function stepper(box, title, count, body, draw) {
  lab(box, title, slider('Langkah', 1, count, 1),
    `${body}<div class="step-buttons"><button>${icon('ChevronLeft')} Kembali</button><button>Lanjut ${icon('ArrowRight')}</button></div>`,
    step => {
      box.querySelector('.step-buttons button:first-child').disabled = step === 1
      box.querySelector('.step-buttons button:last-child').disabled = step === count
      return draw(step)
    })
  const range = box.querySelector('input')
  box.querySelectorAll('.step-buttons button').forEach((button, i) => button.onclick = () => {
    range.stepUp(i ? 1 : -1)
    range.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

function resize(box) {
  const values = [10, 20, 30, 40, 50, 60]
  stepper(box, 'Dari empat ke delapan slot', 8,
    `<small>Model kapasitas ganda. Tanda titik berarti slot belum dipakai.</small>
     <div class="resize-counts">Panjang: <output></output> · Kapasitas: <output></output></div>
     <div class="resize-old"></div><div class="resize-new"></div>`,
    step => {
      const length = 4 + Math.max(0, step - 6)
      const copied = Math.max(0, Math.min(4, step - 2))
      const [size, capacity] = box.querySelectorAll('.resize-counts output')
      size.value = length
      capacity.value = step < 6 ? 4 : 8
      function row(label, capacity, used, active) {
        const slots = Array.from({ length: capacity }, (_, i) =>
          `<span class="${i === active ? 'marked' : ''}">${i < used ? values[i] : '·'}</span>`)
        return `<b>${label}</b><div class="lab-slots">${slots.join('')}</div>`
      }
      box.querySelector('.resize-old').innerHTML = step < 7
        ? row('Rak lama · kapasitas 4', 4, 4, copied - 1) : ''
      box.querySelector('.resize-new').innerHTML = step === 1 ? ''
        : row('Rak baru · kapasitas 8', 8, step < 7 ? copied : length, step < 7 ? copied - 1 : length - 1)
      if (step === 1) return 'Length 4, capacity 4. Tidak ada slot untuk 50.'
      if (step === 2) return 'Siapkan delapan slot. Empat elemen lama masih ada, length belum berubah.'
      if (step < 6) return `Salin ${values[copied - 1]} ke indeks ${copied - 1}. ${copied} dari 4 elemen tersalin. Rak lama masih aktif.`
      if (step === 6) return 'Salin 40 ke indeks 3. Beralih ke rak baru: panjang tetap 4, kapasitas kini 8. Salinan di rak lama tidak dihitung dua kali.'
      if (step === 7) return 'Lepas rak lama dan tambahkan 50 di indeks 4. Tersisa tiga slot kosong.'
      return 'Tambahkan 60 langsung ke slot kosong. Length 6, capacity 8. Tidak ada penyalinan ulang.'
    })
}

function bounds(box) {
  const data = [1, 2, 2, 2, 4, 5]
  const cases = [
    ['Duplikat · cari 2', data, 2], ['Tidak ada · cari 3', data, 3],
    ['Setelah akhir · cari 6', data, 6], ['Semua sama · cari 2', [2, 2, 2], 2],
    ['Kosong · cari 2', [], 2], ['Filter harga · 2 sampai 4', data, 2, 4]
  ]
  const scenario = document.createElement('select')
  scenario.setAttribute('aria-label', 'Skenario pencarian batas')
  cases.forEach(([name]) => scenario.add(new Option(name)))
  const view = document.createElement('div')
  box.append(scenario, view)
  function update() {
    const [, items, minimum, maximum = minimum] = cases[scenario.selectedIndex]
    const frames = []
    function search(upper) {
      const name = upper ? 'Upper' : 'Lower'
      const target = upper ? maximum : minimum
      let low = 0
      let high = items.length
      while (low < high) {
        const mid = Math.floor((low + high) / 2)
        const right = upper ? items[mid] <= target : items[mid] < target
        const test = `${items[mid]} ${upper ? '≤' : '<'} ${target}`
        const action = right ? `Ya, low menjadi ${mid + 1}` : `Tidak, high menjadi ${mid}`
        frames.push({ mid, note: `${name} · [${low}, ${high}). ${test}? ${action}.` })
        if (right) low = mid + 1
        else high = mid
      }
      frames.push({ mid: low, note: `${name} bound untuk ${target} = ${low}. Batas kiri dan kanan bertemu.` })
      return low
    }
    const left = search(false)
    const right = search(true)
    const found = left < right
    frames.push({ note: `Lower = ${left}, upper = ${right}. Jumlah = ${right} − ${left} = ${right - left}. ` +
      (found ? `Pertama di indeks ${left}, terakhir di ${right - 1}.` : `Tidak ditemukan. Posisi sisip: ${left}.`) })
    stepper(view, 'Telusuri dua batas', frames.length,
      '<small>Nilai di atas, indeks di bawah. Garis akhir menandai posisi setelah elemen terakhir.</small><div class="lab-slots"></div>',
      step => {
        const { mid, note } = frames[step - 1]
        view.querySelector('.lab-slots').innerHTML = [...items, '|'].map((value, i) => {
          const mark = mid === undefined ? i >= left && i < right : i === mid
          return `<span class="${mark ? 'marked' : ''}">${value}<small>${i}</small></span>`
        }).join('')
        return note
      })
  }
  scenario.onchange = update
  update()
}

function recursion(box) {
  const notes = [
    'Cetak 3. Panggilan pertama akan meminta bantuan untuk angka 2.',
    'Cetak 2. Panggilan 3 menunggu di bawahnya.',
    'Cetak 1. Langkah berikutnya memanggil fungsi dengan angka 0.',
    'Cetak “Selesai!”. Kondisi berhenti tercapai. Tidak ada panggilan baru.',
    'Panggilan 0 selesai. Kembali ke 1, tepat setelah baris pemanggilan.',
    'Panggilan 1 selesai. Sekarang kembali ke 2.',
    'Panggilan 2 selesai. Tinggal panggilan pertama.',
    'Semua panggilan selesai. Tidak ada perintah cetak saat kembali.'
  ]
  stepper(box, 'Ikuti tumpukan panggilan', notes.length,
    `<div class="lab-pair">
       <div><b>Tumpukan</b><div class="call-stack"></div></div>
       <div><b>Hasil cetak</b><div class="printed"></div></div>
     </div>`,
    step => {
      const depth = Math.min(step, 8 - step)
      box.querySelector('.call-stack').innerHTML = Array.from({ length: depth }, (_, i) =>
        `<span>hitung_mundur(${3 - i})</span>`).join('') || 'Kosong'
      box.querySelector('.printed').textContent = [3, 2, 1, 'Selesai!'].slice(0, step).join('\n')
      return notes[step - 1]
    })
}

export function showLabs(article) {
  const labs = { growth, loops, memory, matrix, recursion, resize, bounds }
  article.querySelectorAll('[data-lab]').forEach(box => labs[box.dataset.lab](box))
}
