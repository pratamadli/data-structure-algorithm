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

export function sessionLink(id, index = 0) {
  return index === 0 ? `#${id}` : `#${id}/${index + 1}`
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
      const cells = count => Array.from({ length: count }, (_, i) => `<span>${i + 1}</span>`).join('')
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
  lab(box, 'Ikuti tumpukan panggilan', slider('Langkah', 1, notes.length, 1),
    `<div class="lab-pair">
       <div><b>Tumpukan</b><div class="call-stack"></div></div>
       <div><b>Hasil cetak</b><div class="printed"></div></div>
     </div><div class="step-buttons"><button>${icon('ChevronLeft')} Kembali</button><button>Lanjut ${icon('ArrowRight')}</button></div>`,
    step => {
      const depth = Math.min(step, 8 - step)
      box.querySelector('.call-stack').innerHTML = Array.from({ length: depth }, (_, i) =>
        `<span>hitung_mundur(${3 - i})</span>`).join('') || 'Kosong'
      box.querySelector('.printed').textContent = [3, 2, 1, 'Selesai!'].slice(0, step).join('\n')
      box.querySelector('button:first-child').disabled = step === 1
      box.querySelector('button:last-child').disabled = step === notes.length
      return notes[step - 1]
    })
  const range = box.querySelector('input')
  box.querySelectorAll('button').forEach((button, i) => button.onclick = () => {
    range.stepUp(i ? 1 : -1)
    range.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

export function showLabs(article) {
  const labs = { growth, loops, memory, recursion }
  article.querySelectorAll('[data-lab]').forEach(box => labs[box.dataset.lab](box))
}
