import assert from 'node:assert/strict'
import test from 'node:test'
import { parseEpisode, subtitles, synchronize } from '../video/episode.js'

const narration = 'Gerakkan **kartu**. '.repeat(60).trim()
const source = `---
episode: "999"
title: "Uji"
target_duration: "00:20"
---
### 00:00–00:10 | Awal
**Visual:** Rak
**Narasi (ID):**

“${narration}”

**Subtitle (EN):** Move the card.
**Teks layar:** Label, bukan subtitle.
---
### 00:10-00:20 | Akhir
**Narasi (ID):** Baca \`n\`.
**Visual:** Sorot n.
**Subtitle (EN):** Read n.
## Referensi
Catatan editor.`

test('paket VO mempertahankan urutan dan isi narasi tanpa visual atau Markdown', () => {
  const { segments } = parseEpisode(source, '999')
  assert.deepEqual(segments.flatMap(s => s.clips.map(c => c.id)), ['VO-01', 'VO-02', 'VO-03'])
  assert.ok(segments[0].clips.every(c => c.text.length >= 300 && c.text.endsWith('.')))
  assert.equal(segments[0].clips.map(c => c.text).join(' '), narration.replaceAll('**', ''))
  assert.equal(segments[1].clips[0].text, 'Baca n.')
  assert.deepEqual(segments.map(s => s.subtitle), ['Move the card.', 'Read n.'])
  assert.throws(() => parseEpisode(source.replace('00:10-00:20', '00:11-00:20'), '999'), /urutan waktu/)
})

test('sinkronisasi mengikuti urutan VO dan panjang rekaman, bukan waktu naskah', () => {
  const episode = parseEpisode(source, '999')
  const audio = new Map([
    ['VO-03', { name: 'VO-03.mp3', seconds: 2 }],
    ['VO-01', { name: 'VO-01.wav', seconds: 1.01 }],
  ])
  assert.throws(() => synchronize(episode, audio), /VO-02/)
  audio.set('VO-02', { name: 'VO-02.wav', seconds: 1 })
  const timeline = synchronize(episode, audio)
  assert.equal(timeline.segments[0].clips[1].from, 31)
  assert.equal(timeline.segments[1].from, 61)
  assert.equal(timeline.duration, 121)
  assert.match(subtitles(timeline, episode), /00:00:02,033 --> 00:00:04,033\nRead n\./)
  timeline.segments[1].cues[0].from = 60
  assert.throws(() => subtitles(timeline, episode), /waktu/)
})
