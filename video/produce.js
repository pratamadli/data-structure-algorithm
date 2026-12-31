import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { fps, parseEpisode, subtitles, synchronize } from './episode.js'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const [, , command, id, frame] = process.argv
if (!['vo', 'sync', 'still', 'preview', 'render'].includes(command) || !/^\d{3}$/.test(id)) {
  throw new Error('Gunakan: node video/produce.js vo|sync|still|preview|render NNN [frame]')
}

const dir = `work/${id}`
const audio = `${dir}/audio`
const checkpoint = `${dir}/checkpoint.json`
const props = `${dir}/timeline.json`
const scenes = `scenes/${id}.jsx`
const cli = 'node_modules/.bin/remotion'
const read = path => readFileSync(path, 'utf8')
const save = (path, value) => writeFileSync(path, JSON.stringify(value, null, 2) + '\n')
const hash = data => createHash('sha256').update(data).digest('hex')
const source = read(`../materi/videos/episode-${id}.md`)
const episode = parseEpisode(source, id)
const state = existsSync(checkpoint) ? JSON.parse(read(checkpoint)) : null
if (state && state.source !== hash(source)) {
  throw new Error(`Naskah berubah. Arsipkan video/${dir} sebelum membuat paket VO baru; periksa ulang kecocokan rekaman.`)
}

function voice() {
  mkdirSync(audio, { recursive: true })
  const html = read('voice-tts.html').replace('/*EPISODE*/null', () => JSON.stringify(episode).replaceAll('<', '\\u003c'))
  writeFileSync(`${dir}/voice-tts.html`, html)
  const expected = episode.segments.flatMap(segment => segment.clips.map(clip => clip.id))
  if (!state) save(checkpoint, { id, source: hash(source), stage: 'menunggu-vo', expected })
  console.log(`video/${dir}/voice-tts.html: ${expected.length} potongan. Simpan rekaman di video/${audio}/`)
}

function probe(file) {
  return JSON.parse(execFileSync(cli, ['ffprobe', '-v', 'error', '-show_entries',
    'format=duration:stream=codec_type,codec_name,width,height,avg_frame_rate,nb_frames,duration', '-of', 'json', file],
  { encoding: 'utf8' }))
}

function recordings() {
  const files = new Map()
  for (const name of readdirSync(audio).filter(name => !name.startsWith('.'))) {
    const key = name.match(/^(VO-\d+)\.(wav|mp3|m4a)$/i)?.[1].toUpperCase()
    if (!state.expected.includes(key) || files.has(key)) throw new Error(`Audio tidak dikenal atau ganda: ${name}`)
    files.set(key, { name, hash: hash(readFileSync(`${audio}/${name}`)) })
  }
  const missing = state.expected.filter(key => !files.has(key))
  if (missing.length) throw new Error(`Audio belum lengkap: ${missing.join(', ')}`)
  return files
}

function timingHash(timeline) {
  const segments = timeline.segments.map(({ cues, ...timing }) => timing)
  return hash(JSON.stringify({ ...timeline, segments }))
}

function sync(files, signature) {
  if (existsSync(props)) {
    if (state.audio !== signature) throw new Error(`Audio berubah. Arsipkan ${props} sebelum sinkronisasi ulang.`)
    console.log('Audio tidak berubah. Koreksi timeline dipertahankan.')
    return
  }
  for (const file of files.values()) {
    const { streams, format } = probe(`${audio}/${file.name}`)
    if (!streams.some(stream => stream.codec_type === 'audio')) throw new Error(`Tidak ada suara di ${file.name}`)
    file.seconds = Number(format.duration)
  }
  const timeline = synchronize(episode, files)
  writeFileSync(`${dir}/en.srt`, subtitles(timeline, episode))
  save(props, timeline)
  save(checkpoint, { ...state, audio: signature, timing: timingHash(timeline), stage: 'animasi', preview: null })
  console.log(`${timeline.duration} frame. Cek timing perkiraan tiap subtitle di video/${props} terhadap VO.`)
}

function verify(output, timeline, scale) {
  const { streams } = probe(output)
  const video = streams.find(stream => stream.codec_type === 'video')
  const sound = streams.find(stream => stream.codec_type === 'audio')
  if (video?.codec_name !== 'h264' || video.width !== 1920 * scale || video.height !== 1080 * scale ||
      video.avg_frame_rate !== `${fps}/1` || Number(video.nb_frames) !== timeline.duration ||
      sound?.codec_name !== 'aac' || !Number.isFinite(Number(sound.duration)) ||
      Math.abs(Number(sound.duration) - timeline.duration / fps) > 0.1) {
    throw new Error(`Verifikasi MP4 gagal: ${JSON.stringify(streams)}`)
  }
  console.log(`Terverifikasi: video/${output}, ${video.width}x${video.height}, ${fps} fps, ${video.nb_frames} frame, H.264 + AAC`)
}

function render(signature) {
  if (signature !== state.audio || !existsSync(props)) throw new Error(`Jalankan sync ${id} untuk rekaman ini dahulu`)
  const timeline = JSON.parse(read(props))
  if (timingHash(timeline) !== state.timing) throw new Error('Timing audio berubah. Hanya cues yang boleh dikoreksi.')
  const srt = subtitles(timeline, episode)
  const revision = hash([signature, read(props), read(scenes), read('register.jsx')].join('\n'))
  const options = [`--props=${props}`, `--public-dir=${audio}`]
  if (command === 'still') {
    if (!/^\d+$/.test(frame) || Number(frame) >= timeline.duration) throw new Error('Nomor frame di luar timeline')
    execFileSync(cli, ['still', scenes, 'DSA', `${dir}/frame-${frame}.png`, `--frame=${frame}`, ...options], { stdio: 'inherit' })
    return
  }
  const final = command === 'render'
  if (final && (state.preview !== revision || !existsSync(`${dir}/preview.mp4`))) {
    throw new Error('Buat dan tinjau preview dari revisi terbaru sebelum render final')
  }
  const output = `${dir}/${final ? `episode-${id}` : 'preview'}.mp4`
  const scale = final ? 1 : 0.5
  execFileSync(cli, ['render', scenes, 'DSA', output, ...options, `--scale=${scale}`,
    '--codec=h264', '--audio-codec=aac', '--overwrite'], { stdio: 'inherit' })
  verify(output, timeline, scale)
  writeFileSync(`${dir}/en.srt`, srt)
  save(checkpoint, { ...state, stage: final ? 'selesai' : 'tinjau-preview', preview: revision })
}

if (command === 'vo') {
  voice()
} else {
  if (!state) throw new Error(`Jalankan vo ${id} dulu`)
  const files = recordings()
  const signature = hash(JSON.stringify(state.expected.map(key => files.get(key))))
  if (command === 'sync') sync(files, signature)
  else render(signature)
}
