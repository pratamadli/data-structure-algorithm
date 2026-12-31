import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { marked } from 'marked'
import { sessionLink, sessionsFor } from '../basics.js'
import { heapSimulations } from '../heaps.js'

const materi = new URL('../materi/', import.meta.url)
const sessions = new Map()
for (const file of readdirSync(materi).filter(name => name.endsWith('.md'))) {
  const id = `bab-${file.slice(0, 2)}`
  const chapter = sessionsFor(readFileSync(new URL(file, materi), 'utf8'))
  chapter.forEach(({ name, md }, i) => {
    const sections = [...md.matchAll(/^## (\d+\.\d+) /gm)].map(match => match[1])
    sessions.set(sessionLink(id, i), { id, number: i + 1, name, sections, md })
  })
}

test('setiap sesi merender contoh mandiri dalam tiga tab bahasa', () => {
  for (const [route, { md }] of sessions) {
    const html = marked.parse(md)
    const groups = [...html.matchAll(/<div data-code-group>([\s\S]*?)<\/div>/g)]
    assert.ok(groups.length, `Belum ada contoh kode di ${route}`)
    for (const [, group] of groups) {
      const languages = [...group.matchAll(/<pre><code class="language-(\w+)">/g)]
      assert.deepEqual(languages.map(match => match[1]), ['python', 'javascript', 'typescript'], route)
    }
    const blocks = html.match(/<pre><code class="language-(python|javascript|typescript)">/g)
    assert.equal(blocks.length, 3 * groups.length, `Kode di luar grup di ${route}`)
  }
})

test('bookmark heap lama tetap membuka sesi asalnya', () => {
  assert.equal(sessions.get('#bab-10/2').name, 'Top K')
  assert.equal(sessions.get('#bab-10/3').name, 'Pencarian AI')
})

test('kuis 013 melanjutkan insert 5 dan kuis 014 menurunkan 4 ke kanan', () => {
  const [, insert, extract] = heapSimulations
  const quiz = sim => sim.steps(sim.controls[0].options.findIndex(label => label.startsWith('Kuis')))
  const equal = quiz(insert)
  assert.deepEqual(equal[0].items, insert.steps(0).at(-1).items)
  assert.deepEqual(equal.at(-1).items, [5, 20, 10, 40, 50, 30, 10])
  assert.deepEqual(quiz(extract).at(-1).items, [3, 5, 4, 8, 7])
})

test('setiap pertukaran heap menjaga elemen dan hasil akhir memenuhi urutan induk-anak', () => {
  const [, insert, extract] = heapSimulations
  for (const sim of [insert, extract]) {
    sim.controls[0].options.forEach((label, index) => {
      const steps = sim.steps(index)
      const initial = steps[0].items
      const last = steps.at(-1).items
      const expected = sim === insert
        ? [...initial, Number(label.split(' ').at(-1))]
        : initial.slice(1)
      const sorted = values => [...values].sort((a, b) => a - b)
      assert.equal(last.length, expected.length, label)
      for (const { items, selected } of steps) {
        assert.equal(new Set(selected).size, selected.length, label)
        assert.ok(selected.every(i => i >= 0 && i < items.length), label)
        if (items.length === last.length) assert.deepEqual(sorted(items), sorted(expected), label)
      }
      for (let i = 1; i < last.length; i++) {
        const parent = last[Math.floor((i - 1) / 2)]
        assert.ok(label.startsWith('Max') ? parent >= last[i] : parent <= last[i], label)
      }
    })
  }
})

function seconds(time) {
  const [minutes, seconds] = time.split(':').map(Number)
  assert.ok(seconds < 60, time)
  return minutes * 60 + seconds
}

const videos = new URL('videos/', materi)
for (const file of readdirSync(videos).filter(name => /^episode-\d+\.md$/.test(name))) {
  test(`${file}: sesi web, durasi dan segmen bilingual cocok`, () => {
    const source = readFileSync(new URL(file, videos), 'utf8')
    const meta = source.split('---')[1]
    const field = key => meta.match(new RegExp(`^${key}: *"?([^"\\n]+)`, 'm'))[1]
    const url = new URL(field('web_url'))
    assert.equal(url.origin, 'https://data-structure-algorithm-jade.vercel.app')
    assert.equal(url.pathname, '/')
    assert.ok(source.includes(`](${url.href})`), 'Referensi harus memuat tautan sesi utama')
    assert.equal(field('primary_language'), 'Python')
    assert.equal(field('voice_over'), 'id')
    assert.equal(field('subtitle'), 'en')
    const session = sessions.get(url.hash)
    assert.equal(`episode-${field('episode')}.md`, file)
    assert.equal(session?.id, `bab-${field('chapter')}`)
    assert.equal(session.number, Number(field('session')))
    for (const section of field('section').split(' ')[0].split(/[–-]/)) {
      assert.ok(session.sections.includes(section), `Subbab ${section} tidak ada di ${url.hash}`)
    }
    const parts = source.split(/^### (\d\d:\d\d)[–-](\d\d:\d\d) \| /m)
    let end = 0
    for (let i = 1; i < parts.length; i += 3) {
      assert.equal(seconds(parts[i]), end, `Segmen ${parts[i]} tidak bersambung`)
      assert.ok(seconds(parts[i + 1]) > end)
      end = seconds(parts[i + 1])
      const segment = parts[i + 2]
      assert.match(segment, /\*\*Visual:\*\*\s+[^\s*#]/)
      assert.match(segment, /\*\*Narasi \(ID\):\*\*\s+[^\s*#]/)
      assert.match(segment, /\*\*Subtitle \(EN\):\*\*\s+[^\s*#]/)
    }
    assert.equal(end, seconds(field('target_duration')))
    assert.ok(end >= 300 && end <= 480)
  })
}
