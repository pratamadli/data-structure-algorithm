import hljs from 'highlight.js/lib/core'
import python from 'highlight.js/lib/languages/python'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import { icon } from './icons.js'

hljs.registerLanguage('python', python)
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('typescript', typescript)

const language = document.querySelector('#language')
const labels = new Map([...language.options].map(option => [option.value, option.text]))
const saved = localStorage.getItem('dsa-language')
if (labels.has(saved)) language.value = saved
labels.set('sh', 'Terminal')

function codeBar(codes, index) {
  const bar = document.createElement('div')
  bar.className = 'codebar'
  const copy = document.createElement('button')
  const copyLabel = `${icon('Copy')} Salin`
  copy.innerHTML = copyLabel
  copy.setAttribute('aria-live', 'polite')
  let active = codes[0]
  copy.onclick = async () => {
    const code = active
    try {
      await navigator.clipboard.writeText(code.textContent)
      if (active === code) copy.innerHTML = `${icon('Check')} Tersalin`
    } catch (error) {
      if (active === code) copy.textContent = 'Gagal menyalin'
      console.error(error)
    }
  }
  const languages = codes.map(code => {
    const name = code.className.replace('language-', '')
    if (hljs.getLanguage(name)) hljs.highlightElement(code)
    return name
  })
  codes[0].parentElement.before(bar)
  if (codes.length === 1) {
    bar.append(labels.get(languages[0]) ?? languages[0], copy)
    return
  }

  const tabs = document.createElement('div')
  tabs.setAttribute('role', 'tablist')
  tabs.setAttribute('aria-label', 'Bahasa untuk contoh ini')
  bar.append(tabs, copy)
  function select(i) {
    active = codes[i]
    copy.innerHTML = copyLabel
    codes.forEach((code, j) => {
      code.parentElement.hidden = i !== j
      tabs.children[j].setAttribute('aria-selected', String(i === j))
      tabs.children[j].tabIndex = i === j ? 0 : -1
    })
  }

  codes.forEach((code, i) => {
    const panel = code.parentElement
    const tab = document.createElement('button')
    tab.id = `code-tab-${index}-${i}`
    tab.textContent = labels.get(languages[i]) ?? languages[i]
    tab.setAttribute('role', 'tab')
    panel.id = `code-panel-${index}-${i}`
    panel.setAttribute('role', 'tabpanel')
    panel.setAttribute('aria-labelledby', tab.id)
    panel.tabIndex = 0
    tab.setAttribute('aria-controls', panel.id)
    tab.onclick = () => select(i)
    tab.onkeydown = event => {
      const n = codes.length
      const next = { ArrowLeft: (i + n - 1) % n, ArrowRight: (i + 1) % n, Home: 0, End: n - 1 }[event.key]
      if (next === undefined) return
      event.preventDefault()
      select(next)
      tabs.children[next].focus()
    }
    tabs.append(tab)
  })
  return () => select(Math.max(0, languages.indexOf(language.value)))
}

export function formatCode(article) {
  const groups = []
  article.querySelectorAll('[data-code-group], pre:not([data-code-group] pre)').forEach((block, index) => {
    const codes = [...block.querySelectorAll('code:not(.language-text)')]
    if (!codes.length) return
    const applyLanguage = codeBar(codes, index)
    if (applyLanguage) {
      applyLanguage()
      groups.push(applyLanguage)
    }
  })
  language.onchange = () => {
    localStorage.setItem('dsa-language', language.value)
    groups.forEach(applyLanguage => applyLanguage())
  }
}
