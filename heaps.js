function inspect(heap, max) {
  const rule = max ? 'lebih besar atau sama dengan' : 'lebih kecil atau sama dengan'
  return [
    { items: heap, selected: [0], result: `Peek: ${heap[0]}`,
      note: `Akar berada di indeks 0. Lihat ${heap[0]} tanpa menghapusnya.` },
    { items: heap, selected: [0, 1, 2], result: 'Induk 0',
      note: `${heap[0]} ${rule} kedua anaknya. Tidak ada aturan urutan antara saudara ${heap[1]} dan ${heap[2]}.` },
    { items: heap, selected: [1, 3, 4], result: 'Induk 1',
      note: `Anak dari indeks 1 ada di 3 dan 4. Nilai ${heap[1]} ${rule} ${heap[3]} dan ${heap[4]}.` }
  ]
}

function trace({ items, max, insert }) {
  const heap = [...items]
  const better = (a, b) => max ? a > b : a < b
  const steps = []
  function record(selected, result, note) {
    steps.push({ items: [...heap], selected, result, note })
  }
  function swap(i, j) {
    const note = `Tukar ${heap[i]} di indeks ${i} dengan ${heap[j]} di indeks ${j}. Lanjut dari ${j}.`
    ;[heap[i], heap[j]] = [heap[j], heap[i]]
    record([i, j], 'Tukar', note)
  }

  const root = heap[0]
  if (insert !== undefined) {
    record([0], 'Awal', `Tambahkan ${insert} di slot kosong berikutnya, bukan langsung di akar.`)
    heap.push(insert)
    let i = heap.length - 1
    record([i], 'Sisip', `${insert} masuk di indeks ${i}. Bentuk pohon tetap lengkap.`)
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2)
      record([i, parent], 'Bandingkan', `Apakah ${heap[i]} lebih ${max ? 'besar' : 'kecil'} dari induknya, ${heap[parent]}?`)
      if (!better(heap[i], heap[parent])) break
      swap(i, parent)
      i = parent
    }
  } else {
    if (!heap.length) {
      record([], 'Kosong', 'Tidak ada akar. Hasilnya None di Python atau null di JS/TS.')
      return steps
    }
    record(heap.length === 1 ? [0] : [0, heap.length - 1], 'Awal', `Simpan akar ${root} untuk dikembalikan. Ambil elemen terakhir.`)
    const last = heap.pop()
    if (!heap.length) {
      record([], `Hasil: ${root}`, 'Satu-satunya elemen sudah diambil. Tidak perlu bubble down.')
      return steps
    }
    heap[0] = last
    record([0], 'Ganti akar', `Pindahkan ${last} ke akar. Satu slot terakhir sudah dilepas.`)
    let i = 0
    while (2 * i + 1 < heap.length) {
      const left = 2 * i + 1
      const right = left + 1
      const both = right < heap.length
      const child = both && better(heap[right], heap[left]) ? right : left
      const choice = both
        ? `Dari ${heap[left]} dan ${heap[right]}, pilih anak ${max ? 'terbesar' : 'terkecil'}: ${heap[child]}.`
        : `Hanya ada anak kiri: ${heap[left]}.`
      record(both ? [i, left, right] : [i, left], 'Bandingkan', `${choice} Bandingkan dengan ${heap[i]}.`)
      if (!better(heap[child], heap[i])) break
      swap(i, child)
      i = child
    }
  }
  record([0], insert === undefined ? `Hasil: ${root}` : `Akar: ${heap[0]}`,
    `Aturan ${max ? 'max' : 'min'} heap terpenuhi. Akar sekarang ${heap[0]}.`)
  return steps
}

function example(title, cases) {
  return {
    title, type: 'heap',
    controls: [{ label: 'Contoh', options: cases.map(item => item.label) }],
    steps: index => {
      const item = cases[index]
      return item.peek ? inspect(item.items, item.max) : trace(item)
    }
  }
}

const maxHeap = [90, 70, 80, 40, 60]
export const heapSimulations = [
  example('Pohon dan array', [
    { label: 'Min heap', items: [5, 10, 8, 20, 15], peek: true },
    { label: 'Max heap', items: maxHeap, max: true, peek: true }
  ]),
  example('Insert & bubble up', [
    { label: 'Min · tambah 5', items: [10, 20, 30, 40, 50], insert: 5 },
    { label: 'Max · tambah 95', items: maxHeap, max: true, insert: 95 },
    ...[2, 4, 10].map(insert => ({ label: `Min · tambah ${insert}`, items: [3, 8, 6, 12, 9], insert })),
    { label: 'Kuis 013 · tambah 10', items: [5, 20, 10, 40, 50, 30], insert: 10 }
  ]),
  example('Extract & bubble down', [
    { label: 'Min · ambil 1', items: [1, 3, 2, 7, 5, 4, 6] },
    { label: 'Max · ambil 90', items: maxHeap, max: true },
    { label: 'Satu anak', items: [1, 2, 3] },
    { label: 'Nilai sama', items: [2, 2, 2, 2] },
    { label: 'Satu elemen', items: [8] },
    { label: 'Kosong', items: [] },
    { label: 'Kuis 014 · ambil 2', items: [2, 5, 3, 8, 7, 4] }
  ])
]

export function heapTree(items, selected) {
  if (!items.length) return '<b>Heap kosong · []</b>'
  const points = items.map((_, i) => {
    const level = Math.floor(Math.log2(i + 1))
    const width = 2 ** level
    return { x: 320 * (i + 1 - width + 0.5) / width, y: 24 + 62 * level }
  })
  const edges = points.slice(1).map(({ x, y }, i) => {
    const parent = points[Math.floor(i / 2)]
    return `<line x1="${parent.x}" y1="${parent.y}" x2="${x}" y2="${y}"/>`
  })
  const nodes = points.map(({ x, y }, i) =>
    `<g transform="translate(${x} ${y})" class="${selected.includes(i) ? 'selected' : ''}">
      <circle r="19"/><text y="6" text-anchor="middle">${items[i]}</text>
    </g>`)
  return `<svg viewBox="0 0 320 172" aria-hidden="true">${edges.join('')}${nodes.join('')}</svg>`
}
