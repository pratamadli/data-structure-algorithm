export const fps = 30

function field(body, label, title) {
  const marker = `**${label}:**`
  const parts = body.split(marker)
  if (parts.length !== 2) throw new Error(`${title}: perlu tepat satu ${label}`)
  const text = parts[1].split(/^(?:\*\*[^*\n]+:\*\*|```|---|## )/m)[0]
    .trim().replace(/^“([\s\S]*)”$/, '$1').replace(/\*\*|`/g, '').replace(/\s+/g, ' ')
  if (!text) throw new Error(`${title}: ${label} kosong`)
  return text
}

function chunks(text) {
  const result = []
  let current = ''
  let remaining = text.length
  for (const { segment } of new Intl.Segmenter('id', { granularity: 'sentence' }).segment(text)) {
    const sentence = segment.trim()
    if (sentence.length > 1000) throw new Error(`Kalimat VO terlalu panjang: ${sentence.slice(0, 50)}...`)
    // Split early on long passages so the last recording isn't just a few words.
    if (current && (current.length + 1 + sentence.length > 800 || (remaining > 800 && current.length >= 500))) {
      result.push(current)
      remaining -= current.length + 1
      current = ''
    }
    current = current ? `${current} ${sentence}` : sentence
  }
  result.push(current)
  if (result.join(' ') !== text) throw new Error('Teks potongan VO berbeda dari narasi')
  return result
}

function seconds(time) {
  const [m, s] = time.split(':').map(Number)
  if (s >= 60) throw new Error(`Waktu tidak valid: ${time}`)
  return m * 60 + s
}

export function parseEpisode(source, id) {
  const markdown = source.replaceAll('\r\n', '\n')
  const meta = markdown.split(/^---$/m)[1]
  const title = meta?.match(/^title: (.+)$/m)?.[1].replace(/^"|"$/g, '')
  const target = meta?.match(/^target_duration: "?(\d\d:\d\d)"?$/m)?.[1]
  if (!title || !target || meta.match(/^episode: "?(\d+)"?$/m)?.[1] !== id) {
    throw new Error(`Metadata episode ${id} tidak lengkap atau nomor tidak cocok`)
  }
  const parts = markdown.split(/^### (\d\d:\d\d)[–-](\d\d:\d\d) \| (.+)$/m)
  const segments = []
  let end = 0
  let number = 0
  for (let i = 1; i < parts.length; i += 4) {
    const name = parts[i + 2].trim()
    const body = parts[i + 3].split(/^## /m)[0]
    if (seconds(parts[i]) !== end || seconds(parts[i + 1]) <= end || !body.includes('**Visual:**')) {
      throw new Error(`${name}: periksa urutan waktu dan arahan visual`)
    }
    end = seconds(parts[i + 1])
    const clips = chunks(field(body, 'Narasi (ID)', name)).map(text => ({
      id: `VO-${String(++number).padStart(2, '0')}`, text,
    }))
    segments.push({ name, clips, subtitle: field(body, 'Subtitle (EN)', name) })
  }
  if (!segments.length || end !== seconds(target)) throw new Error('Periksa durasi dan segmen naskah')
  return { id, title, target, segments }
}

// Cue boundaries within a segment are estimates until reviewed against the recording.
function captions(text, frames) {
  const lines = []
  for (const word of text.split(' ')) {
    if (word.length > 42) throw new Error(`Subtitle terlalu panjang: ${word}`)
    if (lines.length && lines.at(-1).length + 1 + word.length <= 42) {
      lines[lines.length - 1] += ` ${word}`
    } else {
      lines.push(word)
    }
  }
  const cues = []
  let offset = 0
  for (let i = 0; i < lines.length; i += 2) {
    const label = lines.slice(i, i + 2).join('\n')
    cues.push({ from: Math.round(frames * offset / text.length), text: label })
    offset += label.length + 1
  }
  return cues
}

export function synchronize(episode, audio) {
  let frame = 0
  const segments = episode.segments.map(segment => {
    const from = frame
    const clips = segment.clips.map(({ id }) => {
      const file = audio.get(id)
      if (!file || !Number.isFinite(file.seconds) || file.seconds <= 0) {
        throw new Error(`Audio ${id} hilang atau durasinya tidak valid`)
      }
      const duration = Math.ceil(file.seconds * fps)
      const clip = { file: file.name, from: frame - from, duration }
      frame += duration
      return clip
    })
    const duration = frame - from
    return { name: segment.name, from, duration, clips, cues: captions(segment.subtitle, duration) }
  })
  return { fps, duration: frame, segments }
}

function timestamp(frame) {
  return new Date(Math.round(frame * 1000 / fps)).toISOString().slice(11, 23).replace('.', ',')
}

export function subtitles(timeline, episode) {
  const entries = []
  for (const [i, { name, cues, from, duration }] of timeline.segments.entries()) {
    if (cues.map(cue => cue.text).join(' ').replace(/\s+/g, ' ') !== episode.segments[i].subtitle) {
      throw new Error(`${name}: teks subtitle tidak sesuai naskah`)
    }
    for (const [j, cue] of cues.entries()) {
      const end = cues[j + 1]?.from ?? duration
      const lines = cue.text.split('\n')
      if (!Number.isInteger(cue.from) || cue.from < 0 || end <= cue.from || end > duration ||
          lines.length > 2 || lines.some(line => !line.trim() || line.length > 42)) {
        throw new Error(`${name}: periksa waktu atau panjang subtitle ${j + 1}`)
      }
      entries.push(`${entries.length + 1}\n${timestamp(from + cue.from)} --> ${timestamp(from + end)}\n${cue.text}\n`)
    }
  }
  return entries.join('\n')
}
