import { onMounted, onBeforeUnmount } from 'vue'
import { Spring } from '../motion.js'

// The latest pointer position, shared by every follower.
const pos = { x: 0, y: 0 }
window.addEventListener('pointermove', (e) => { pos.x = e.clientX; pos.y = e.clientY }, { passive: true })

// Calls apply(x, y) every frame with spring-smoothed pointer coordinates.
export function useSpringFollow(apply, { dx = 0, dy = 0, stiffness = 380, damping = 32 } = {}) {
  const sx = new Spring(0, { stiffness, damping })
  const sy = new Spring(0, { stiffness, damping })
  let raf = 0, last = 0
  const loop = (now) => {
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now
    sx.set(pos.x + dx); sy.set(pos.y + dy)
    apply(sx.step(dt), sy.step(dt))
    raf = requestAnimationFrame(loop)
  }
  onMounted(() => { sx.jump(pos.x + dx); sy.jump(pos.y + dy); raf = requestAnimationFrame(loop) })
  onBeforeUnmount(() => cancelAnimationFrame(raf))
}
