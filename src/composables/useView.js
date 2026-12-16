import { ref, readonly, watch } from 'vue'
import { reducedMotion } from '../motion.js'

// One shared view state: 'loading' → 'home' | 'work' | 'about' | 'contact'.
// Changing view runs the curtain: cover (650ms) → swap → reveal (750ms).
export const VIEWS = ['work', 'about', 'contact']

const view = ref('loading')
const curtain = ref({ phase: 'idle', word: '' }) // idle | cover | reveal
let busy = false
const listeners = new Set()

// CSS and the WebGL scene read the view from <body data-view>.
watch(view, (v) => { document.body.dataset.view = v }, { immediate: true })

function swap(v) {
  view.value = v
  listeners.forEach((fn) => fn(v))
}

export function go(target, { instant = false } = {}) {
  const v = VIEWS.includes(target) ? target : 'home'
  if (view.value === v || busy) return
  if (instant || reducedMotion || view.value === 'loading') return swap(v)
  busy = true
  curtain.value = { phase: 'cover', word: v === 'home' ? 'Work' : v }
  setTimeout(() => {
    swap(v)
    curtain.value = { ...curtain.value, phase: 'reveal' }
    setTimeout(() => { curtain.value = { phase: 'idle', word: '' }; busy = false }, 800)
  }, 1050)
}

export function useView() {
  return { view: readonly(view), curtain: readonly(curtain), go, onChange: (fn) => listeners.add(fn) }
}

// Hash routing: #work, #about, #contact, anything else is home.
export function startRouting() {
  window.addEventListener('hashchange', () => go(location.hash.slice(1)))
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && view.value !== 'home' && view.value !== 'loading') location.hash = 'home'
  })
}
