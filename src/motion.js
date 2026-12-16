// Motion primitives.
// Springs follow Remotion's model (mass / stiffness / damping, integrated per frame),
// so values stay interruptible: a new target keeps the current velocity instead of
// restarting from zero. Curves are the strong ease-out / ease-in-out from Emil Kowalski's
// design-engineering notes.

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export class Spring {
  constructor(value = 0, { stiffness = 120, damping = 22, mass = 1 } = {}) {
    this.value = value
    this.target = value
    this.velocity = 0
    this.stiffness = stiffness
    this.damping = damping
    this.mass = mass
  }

  set(target) {
    this.target = target
  }

  jump(value) {
    this.value = this.target = value
    this.velocity = 0
  }

  // dt in seconds; sub-stepped so long frames stay stable.
  step(dt) {
    if (reducedMotion) {
      this.value = this.target
      this.velocity = 0
      return this.value
    }
    const steps = Math.max(1, Math.ceil(dt / (1 / 120)))
    const h = dt / steps
    for (let i = 0; i < steps; i++) {
      const force = -this.stiffness * (this.value - this.target) - this.damping * this.velocity
      this.velocity += (force / this.mass) * h
      this.value += this.velocity * h
    }
    return this.value
  }
}

// Remotion's interpolate(), clamped.
export function interpolate(x, [i0, i1], [o0, o1], ease = (t) => t) {
  const t = Math.min(1, Math.max(0, (x - i0) / (i1 - i0)))
  return o0 + (o1 - o0) * ease(t)
}

// Cubic-bezier solver so JS-driven motion matches the CSS custom properties.
export function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by
  const sx = (t) => ((ax * t + bx) * t + cx) * t
  const sy = (t) => ((ay * t + by) * t + cy) * t
  const dx = (t) => (3 * ax * t + 2 * bx) * t + cx
  return (x) => {
    let t = x
    for (let i = 0; i < 8; i++) {
      const e = sx(t) - x
      if (Math.abs(e) < 1e-5) break
      const d = dx(t)
      if (Math.abs(d) < 1e-6) break
      t -= e / d
    }
    return sy(Math.min(1, Math.max(0, t)))
  }
}

export const easeOut = bezier(0.23, 1, 0.32, 1)
export const easeInOut = bezier(0.77, 0, 0.175, 1)
