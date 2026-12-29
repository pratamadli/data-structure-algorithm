const sales = [4, 2, 7, 1, 5]
const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum']
const tickets = ['A', 'B', 'C', 'D']
const profits = [[-4, 5, -2, 6, -8], [-6, -2, -8], [8, -7, 2, 3, -6], [5]]
const range = (start, end) => Array.from({ length: end - start }, (_, i) => start + i)
const indices = items => items.map((_, i) => `i = ${i}`)

function traverse(mode) {
  const labels = days.map((day, i) => `${day} · ${i}`)
  if (mode === 0) {
    return [{ items: sales, labels, selected: [2], result: '7 gelas',
      note: 'Rabu ada di indeks 2. Langsung baca loker itu tanpa memeriksa Senin dan Selasa.' }]
  }

  const target = mode === 1 ? 7 : 9
  const steps = []
  let total = 0
  for (const [i, value] of sales.entries()) {
    const match = value === target
    const last = i === sales.length - 1
    const sum = mode === 3
    let note = `${value} bukan ${target}. Periksa loker berikutnya.`
    if (sum) note = `${days[i]}: ${total} + ${value} = ${total + value} gelas sejauh ini.`
    else if (match) note = `Ketemu di indeks ${i} setelah ${i + 1} pemeriksaan. Berhenti di sini.`
    else if (last) note = `Semua loker sudah diperiksa. Tidak ada nilai ${target}.`
    total += value
    steps.push({ items: sales, labels, selected: [i], note,
      result: sum ? `Total: ${total}` : `${i + 1} diperiksa` })
    if (!sum && match) break
  }
  return steps
}

function shiftTickets(mode, position) {
  const insert = mode === 0
  const slots = [...tickets]
  const steps = []
  function record(selected, count, note) {
    steps.push({ items: [...slots], labels: indices(slots), selected, note, result: `${count} bergeser` })
  }
  if (insert) {
    slots.push('·')
    record([position], 0, `Siapkan satu slot kosong. X akan masuk di indeks ${position}.`)
  } else {
    record([position], 0, `Tiket ${slots[position]} di indeks ${position} akan dihapus.`)
    slots[position] = '·'
    record([position], 0, 'Tiket sudah diambil. Sekarang tutup celahnya.')
  }
  const shifts = tickets.length - position - (insert ? 0 : 1)
  for (let i = 0; i < shifts; i++) {
    const from = insert ? tickets.length - 1 - i : position + 1 + i
    const to = insert ? from + 1 : from - 1
    slots[to] = slots[from]
    slots[from] = '·'
    record([to], i + 1, `Geser ${slots[to]} dari indeks ${from} ke ${to}. Titik menandai tempat kosong.`)
  }
  if (insert) slots[position] = 'X'
  else slots.pop()
  record(insert ? [position] : [], shifts,
    `${insert ? 'X sudah masuk.' : 'Slot kosong di ujung dilepas.'} ${shifts} tiket lama berubah posisi.`)
  return steps
}

function slidingWindow(widthIndex) {
  const width = widthIndex + 1
  const first = sales.slice(0, width)
  let total = first.reduce((sum, x) => sum + x, 0)
  const steps = []
  for (let start = 0; start <= sales.length - width; start++) {
    const end = start + width
    let note = `Jendela pertama: ${first.join(' + ')} = ${total}.`
    if (start > 0) {
      const out = sales[start - 1]
      const incoming = sales[end - 1]
      const previous = total
      total = previous - out + incoming
      note = `${days[start - 1]} keluar, ${days[end - 1]} masuk. ${previous} − ${out} + ${incoming} = ${total}.`
    }
    steps.push({ items: sales, labels: days, selected: range(start, end), result: `Total: ${total}`, note })
  }
  return steps
}

function prefixSum(left, last) {
  const prefix = [0]
  for (const value of sales) prefix.push(prefix.at(-1) + value)
  const right = last + 1
  const boundaries = { items: prefix, labels: indices(prefix) }
  return [
    { items: sales, labels: days, selected: range(left, right), result: `${right - left} hari`,
      note: `Pilih indeks ${left} sampai ${last}. Batas setelah hari terakhir adalah ${right}.` },
    { ...boundaries, selected: [right], result: `Sampai ${days[last]}: ${prefix[right]}`,
      note: `Sekarang yang terlihat adalah akumulasi. Batas ${right} mencakup ${right} hari pertama.` },
    { ...boundaries, selected: [left, right], result: `Total: ${prefix[right] - prefix[left]}`,
      note: `Kurangi total sebelum ${days[left]}. prefix[${right}] − prefix[${left}] = ${prefix[right]} − ${prefix[left]} = ${prefix[right] - prefix[left]}.` }
  ]
}

function kadane(scenario) {
  const items = profits[scenario]
  let ending = items[0]
  let best = ending
  let start = 0
  let left = 0
  let last = 0
  return items.map((value, i) => {
    let note = `Mulai dengan ${value}, bukan nol.`
    if (i > 0) {
      const extend = ending + value
      const restart = value > extend
      if (restart) start = i
      ending = restart ? value : extend
      note = `Mulai baru: ${value}. Sambung: ${extend}. ${restart ? 'Mulai lagi' : 'Lanjutkan'}; akhir = ${ending}.`
      if (ending > best) {
        best = ending
        left = start
        last = i
      }
    }
    return { items, labels: days, selected: range(left, last + 1), cursor: i, result: `Rekor: ${best}`,
      note: `${days[i]}: ${note} Rentang rekor berwarna hijau.` }
  })
}

export const arraySimulations = [
  {
    title: 'Penjualan harian',
    controls: [{ label: 'Tugas', options: ['Baca Rabu', 'Cari nilai 7', 'Cari nilai 9', 'Jumlahkan semua'] }],
    steps: traverse
  },
  {
    title: 'Pindahkan tiket',
    controls: [
      { label: 'Operasi', options: ['Sisip X', 'Hapus'] },
      { label: 'Indeks', initial: 1, options: mode => range(0, tickets.length + (mode === 0 ? 1 : 0)) }
    ],
    steps: shiftTickets
  },
  {
    title: 'Geser jendela penjualan',
    controls: [{ label: 'Lebar', initial: 2, options: sales.map((_, i) => `${i + 1} hari`) }],
    steps: slidingWindow
  },
  {
    title: 'Dua batas laporan',
    controls: [
      { label: 'Dari', initial: 1, options: days },
      { label: 'Sampai', initial: 3, options: days, min: start => start }
    ],
    steps: prefixSum
  },
  {
    title: 'Rentang laba terbaik',
    controls: [{ label: 'Data', options: ['Laba & rugi', 'Semua rugi', 'Dua kartu', 'Satu hari'] }],
    steps: kadane
  }
]
