import '@fontsource-variable/dm-sans'
import 'highlight.js/styles/github-dark.css'
import './style.css'
import { inject, pageview } from '@vercel/analytics'
import { injectSpeedInsights } from '@vercel/speed-insights'
import { marked } from 'marked'
import guide from './README.md?raw'
import { icon } from './icons.js'
import { formatCode } from './code.js'
import { showSimulation } from './simulations.js'
import { sessionsFor, sessionLink, showSessions, showLabs } from './basics.js'

const $ = selector => document.querySelector(selector)
const $$ = selector => document.querySelectorAll(selector)
const chapters = [
  ['Dasar DSA', 'BookOpen', 'Inti'],
  ['Array', 'LayoutGrid', 'Inti'],
  ['String', 'Type', 'Inti'],
  ['Linked List', 'Workflow', 'Pendalaman'],
  ['Stack', 'Layers', 'Inti'],
  ['Queue', 'Rows3', 'Inti'],
  ['Hashing', 'Hash', 'Inti'],
  ['Tree', 'GitBranch', 'Kontekstual'],
  ['Binary Search', 'Search', 'Kontekstual'],
  ['Heap', 'Network', 'Kontekstual'],
  ['Graph', 'Waypoints', 'Kontekstual'],
  ['Greedy', 'ListChecks', 'Kontekstual'],
  ['Dynamic Programming', 'Blocks', 'Pendalaman'],
  ['Backtracking', 'Split', 'Pendalaman'],
  ['Operasi Bit', 'Binary', 'Pendalaman'],
  ['Struktur Lanjutan', 'Boxes', 'Pendalaman'],
  ['Pola Pemecahan', 'Braces', 'Inti'],
  ['Bedah Aplikasi', 'Route', 'Inti']
]
const files = import.meta.glob('./materi/*.md', { eager: true, query: '?raw', import: 'default' })
const lessons = Object.entries(files).sort(([a], [b]) => a.localeCompare(b)).map(([path, md], i) => {
  const [name, symbol, level] = chapters[i]
  const number = String(i + 1).padStart(2, '0')
  return { path, md, name, symbol, level, number, id: `bab-${number}`, sessions: sessionsFor(md) }
})
const handbook = { id: 'panduan', md: guide, name: 'Panduan belajar', sessions: [] }
const basics = lessons[0]
const completed = new Set(JSON.parse(localStorage.getItem('dsa-completed') ?? '[]'))
const mobile = matchMedia('(max-width: 820px)')
let current
let lastPage

// Hash navigation needs an explicit route for each lesson.
if (import.meta.env.PROD) inject({ disableAutoTrack: true })
const speedInsights = import.meta.env.PROD ? injectSpeedInsights() : null

$$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon))

function setMenu(open) {
  document.body.classList.toggle('menu-open', open)
  $('#backdrop').hidden = !mobile.matches || !open
  $('#toggle').setAttribute('aria-expanded', String(open))
  $('#sidebar').inert = !open
  $('#workspace').inert = mobile.matches && open
}

function setTheme(dark) {
  document.documentElement.classList.toggle('dark', dark)
  $('#theme').innerHTML = icon(dark ? 'Sun' : 'Moon')
  $('#theme').setAttribute('aria-label', dark ? 'Mode terang' : 'Mode gelap')
}

function updateProgress() {
  $('#count').textContent = `${completed.size} / ${lessons.length} bab`
  $('progress').max = lessons.length
  $('progress').value = completed.size
  const done = completed.has(current.id)
  $$('.finish').forEach(button => {
    button.hidden = current === handbook
    const label = current.sessions.length ? 'Tandai bab selesai' : 'Tandai selesai'
    button.innerHTML = icon(done ? 'CircleCheck' : 'Check') + (done ? 'Selesai' : label)
    button.setAttribute('aria-pressed', String(done))
    button.title = done ? 'Batalkan tanda selesai' : 'Tandai bab ini selesai'
  })
  drawChapters()
}

function drawChapters() {
  const search = $('#search').value.trim().toLowerCase()
  const results = lessons.filter(({ name, md, number }) =>
    `${number} ${name} ${md}`.toLowerCase().includes(search))
  $('#chapters').innerHTML = results.map(lesson => {
    const done = completed.has(lesson.id)
    const active = current === lesson ? 'aria-current="page"' : ''
    let href = `#${lesson.id}`
    if (lesson.sessions.length && search) {
      let match = lesson.sessions.findIndex(({ name }) => name.toLowerCase().includes(search))
      if (match < 0) match = lesson.sessions.findIndex(({ md }) => md.toLowerCase().includes(search))
      if (match >= 0) href = sessionLink(lesson.id, match)
    }
    return `<a href="${href}" ${active} aria-label="Bab ${lesson.number}: ${lesson.name}${done ? ', selesai' : ''}">
      ${icon(lesson.symbol)}<span>${lesson.name}</span>
      <span class="status ${done ? 'done' : ''}">${icon(done ? 'CircleCheck' : 'Circle')}</span></a>`
  }).join('') || '<p class="empty">Materi tidak ditemukan.</p>'
  $('.guide').setAttribute('aria-current', current === handbook ? 'page' : 'false')
}

function makeOutline() {
  const outline = $('#outline')
  outline.replaceChildren()
  $$('article h2').forEach(heading => {
    const button = document.createElement('button')
    button.textContent = heading.textContent
    heading.innerHTML = `<span>${icon('BookOpen')}</span>` + heading.innerHTML
    button.onclick = () => {
      toggleOutline(false)
      heading.scrollIntoView()
      heading.tabIndex = -1
      heading.focus({ preventScroll: true })
    }
    outline.append(button)
  })
}

function toggleOutline(open) {
  $('#outline').hidden = !open
  $('#contents').setAttribute('aria-expanded', String(open))
}

function formatArticle() {
  $$('article table').forEach(table => {
    const box = document.createElement('div')
    box.className = 'table'
    table.replaceWith(box)
    box.append(table)
  })
  formatCode($('article'))
  $$('article a').forEach(link => {
    const path = link.getAttribute('href')
    const target = lessons.find(lesson => lesson.path.endsWith('/' + path))
    if (target) link.href = `#${target.id}`
  })
  makeOutline()
}

function render() {
  const route = location.hash.slice(1) || localStorage.getItem('dsa-last') || basics.id
  const [id] = route.split('/')
  current = id === handbook.id ? handbook : lessons.find(item => item.id === id) ?? lessons[0]
  const index = lessons.indexOf(current)
  const { sessions } = current
  const sessionIndex = Math.max(0, sessions.findIndex((_, i) => sessionLink(current.id, i) === `#${route}`))
  const session = sessions[sessionIndex]
  const md = session ? session.md : current.md
  const page = sessionLink(current.id, sessionIndex).slice(1)
  if (current !== handbook) localStorage.setItem('dsa-last', page)
  $('#crumb').textContent = current.name
  $('#contents').innerHTML = icon('List') + (session ? 'Isi sesi' : 'Isi bab')
  $('#actions').hidden = current === handbook || sessionIndex < sessions.length - 1
  document.title = `${session ? session.name + ' · ' : ''}${current.name} · Ruang DSA`
  const start = md.indexOf('\n## ')
  $('#intro').innerHTML = marked.parse(md.slice(0, start))
  $('article').innerHTML = marked.parse(md.slice(start))
  let words = md.split(/\s+/).length
  // Count only the first example in each group, regardless of the selected tab.
  $$('article [data-code-group] pre ~ pre').forEach(pre => {
    words -= pre.textContent.trim().split(/\s+/).length + 2 // opening and closing fences
  })
  const minutes = Math.ceil(words / 140)
  $('#meta').innerHTML = index < 0 ? '<b>Orientasi</b>' : `
    <b>Bab ${current.number}</b><span>${icon('Clock3')}${minutes} menit baca</span>
    <span title="Prioritas belajar">${icon('ChartNoAxesColumn')}${current.level}</span>`
  if (session) {
    showSessions($('#intro h1'), current, sessionIndex)
    showLabs($('article'))
  }
  if (index < 0) $('#intro a').replaceWith($('#intro a').textContent)
  $('#simulation').hidden = index < 0 || (current === basics && ![0, 2].includes(sessionIndex))
  if (!$('#simulation').hidden) showSimulation($('#simulation'), index, sessionIndex)
  else $('#simulation').replaceChildren()
  formatArticle()
  const prev = sessionIndex > 0 ? current : lessons[index - 1]
  const next = sessions[sessionIndex + 1] ? current : lessons[index + 1] ?? handbook
  const backIndex = prev === current ? sessionIndex - 1 : Math.max(0, (prev?.sessions.length ?? 0) - 1)
  const nextIndex = next === current ? sessionIndex + 1 : 0
  $('#pages').innerHTML = `
    ${prev ? `<a href="${sessionLink(prev.id, backIndex)}">${icon('ArrowLeft')} ${prev === current ? sessions[backIndex].name : prev.name}</a>` : ''}
    <a href="${sessionLink(next.id, nextIndex)}">
      ${next === current ? `Sesi ${nextIndex + 1}: ${sessions[nextIndex].name}` : next.name} ${icon('ArrowRight')}
    </a>`
  $('#search').value = ''
  updateProgress()
  toggleOutline(false)
  if (mobile.matches) setMenu(false)
  $('#chapters [aria-current]')?.scrollIntoView({ block: 'nearest' })
  window.scrollTo(0, 0)
  $('main').focus({ preventScroll: true })
  if (import.meta.env.PROD && page !== lastPage) {
    const path = `/${page}`
    speedInsights?.setRoute(path)
    pageview({ path })
    lastPage = page
  }
}

setTheme(localStorage.getItem('dsa-theme') === 'dark')
$('#theme').onclick = () => {
  const dark = !document.documentElement.classList.contains('dark')
  setTheme(dark)
  localStorage.setItem('dsa-theme', dark ? 'dark' : 'light')
}
$$('.finish').forEach(button => button.onclick = () => {
  if (completed.has(current.id)) completed.delete(current.id)
  else completed.add(current.id)
  localStorage.setItem('dsa-completed', JSON.stringify([...completed]))
  updateProgress()
})
$('#contents').onclick = () => toggleOutline($('#outline').hidden)
document.addEventListener('click', e => {
  if (!e.target.closest('#outline, #contents')) toggleOutline(false)
  const link = e.target.closest('a')
  if (link?.hash && link.hash === location.hash) render()
})
$('#search').oninput = drawChapters
$('#toggle').onclick = () => setMenu(!document.body.classList.contains('menu-open'))
$('#close').onclick = $('#backdrop').onclick = () => setMenu(false)
document.addEventListener('keydown', e => {
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && document.activeElement !== $('#search')) {
    e.preventDefault()
    setMenu(true)
    $('#search').focus()
  }
  if (e.key === 'Escape') {
    toggleOutline(false)
    if (mobile.matches) setMenu(false)
    $('#search').blur()
  }
})
mobile.addEventListener('change', () => setMenu(!mobile.matches))
setMenu(!mobile.matches)
window.addEventListener('hashchange', render)
render()
