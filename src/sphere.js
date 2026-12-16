import * as THREE from 'three'
import { Spring, reducedMotion } from './motion.js'

// The viewer stands at the centre of a sphere lined with project screenshots.
// Tiles are curved patches of that sphere, so they bend with the wide lens like
// prints on the inside of a dome. The sphere drifts on its own, scroll and drag
// spin it with inertia, and the pointer tilts it on a spring.

const R = 10
const DEG = Math.PI / 180

export function createSphere(canvas, projects, { onHover, onSelect }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(70, 1, 0.1, 100)

  const world = new THREE.Group()
  scene.add(world)

  // ---- grid lines on the sphere --------------------------------------------
  const gridMat = new THREE.LineBasicMaterial({ color: 0xd9d9d9, transparent: true, opacity: 0.9 })
  const gridPts = []
  const R2 = R + 0.05
  for (let lat = -75; lat <= 75; lat += 15) {
    for (let lon = 0; lon < 360; lon += 3) {
      const a = sph(lat * DEG, lon * DEG, R2), b = sph(lat * DEG, (lon + 3) * DEG, R2)
      gridPts.push(a, b)
    }
  }
  for (let lon = 0; lon < 360; lon += 15) {
    for (let lat = -90; lat < 90; lat += 3) {
      gridPts.push(sph(lat * DEG, lon * DEG, R2), sph((lat + 3) * DEG, lon * DEG, R2))
    }
  }
  world.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(gridPts), gridMat))

  // ---- tiles ----------------------------------------------------------------
  const loader = new THREE.TextureLoader()
  const textures = new Map()
  const tex = (url) => {
    if (!textures.has(url)) {
      const t = loader.load(url)
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = renderer.capabilities.getMaxAnisotropy()
      textures.set(url, t)
    }
    return textures.get(url)
  }

  const tiles = []
  const small = window.innerWidth < 720
  const rows = small ? [-44, -22, 0, 22, 44] : [-54, -36, -18, 0, 18, 36, 54]
  let n = 0
  const rand = mulberry32(7)
  rows.forEach((lat, r) => {
    const count = Math.round((small ? 13 : 22) * Math.cos(lat * DEG)) + 2
    const offset = (r % 2) * (180 / count)
    for (let i = 0; i < count; i++) {
      const p = projects[n % projects.length]
      const img = p.shots[Math.floor(n / projects.length) % p.shots.length]
      n += 3 // step by 3 so neighbours rarely repeat
      const scale = 0.62 + rand() * 0.55
      const w = 11 * scale * DEG
      const h = w / 1.6
      const lon = (i / count) * 360 + offset + (rand() - 0.5) * 6
      const geo = patch(lat * DEG + (rand() - 0.5) * 4 * DEG, lon * DEG, w / Math.cos(lat * DEG) ** 0.35, h)
      const mat = new THREE.MeshBasicMaterial({ map: tex(img), side: THREE.DoubleSide, transparent: true, opacity: 0 })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.userData = { centre: sph(lat * DEG, lon * DEG, R), project: p, hover: new Spring(0, { stiffness: 260, damping: 26 }), delay: rand() * 0.9 }
      world.add(mesh)
      tiles.push(mesh)
    }
  })

  // ---- chrome rings, fixed in front of the camera ---------------------------
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromScene(studio(), 0.02).texture
  const ringScene = new THREE.Scene()
  ringScene.environment = env
  const ringCam = new THREE.PerspectiveCamera(35, 1, 0.1, 50)
  ringCam.position.z = 10
  const rings = new THREE.Group()
  const chrome = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.04 })
  const torus = new THREE.TorusGeometry(1, 0.085, 48, 160)
  ;[[0, 0.62], [-0.56, -0.32], [0.56, -0.32]].forEach(([x, y], i) => {
    const m = new THREE.Mesh(torus, chrome)
    m.position.set(x, y, 0)
    m.rotation.set(i * 0.5, i * 0.9, 0)
    rings.add(m)
  })
  rings.position.y = 0.25
  ringScene.add(rings)

  // ---- motion state ---------------------------------------------------------
  let yaw = 0
  let yawVel = reducedMotion ? 0 : 0.05 // rad/s of drift
  const drift = reducedMotion ? 0 : 0.05
  const tiltX = new Spring(0, { stiffness: 40, damping: 14 })
  const tiltY = new Spring(0, { stiffness: 40, damping: 14 })
  const intro = new Spring(0, { stiffness: 28, damping: 12 })
  const ringScale = new Spring(0, { stiffness: 70, damping: 11 })
  let dragging = false, lastX = 0, lastY = 0, pitch = 0, moved = 0
  const pointer = new THREE.Vector2(-9, -9)
  const ray = new THREE.Raycaster()
  let hovered = null

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true; moved = 0
    lastX = e.clientX; lastY = e.clientY
    canvas.setPointerCapture(e.pointerId)
  })
  canvas.addEventListener('pointermove', (e) => {
    pointer.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1)
    tiltX.set(pointer.y * 0.06)
    tiltY.set(-pointer.x * 0.08)
    if (!dragging) return
    const dx = e.clientX - lastX, dy = e.clientY - lastY
    moved += Math.abs(dx) + Math.abs(dy)
    yawVel = -dx * 0.25
    yaw -= dx * 0.0035
    pitch = clamp(pitch - dy * 0.002, -0.35, 0.35)
    lastX = e.clientX; lastY = e.clientY
  })
  const release = (e) => {
    if (!dragging) return
    dragging = false
    if (moved < 6 && hovered) onSelect(hovered.userData.project)
    if (e.pointerType !== 'mouse') pointer.set(-9, -9)
  }
  canvas.addEventListener('pointerup', release)
  canvas.addEventListener('pointercancel', release)
  canvas.addEventListener('pointerleave', () => { pointer.set(-9, -9); tiltX.set(0); tiltY.set(0) })
  window.addEventListener('wheel', (e) => {
    if (document.body.dataset.view !== 'home') return
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
    yawVel += d * 0.0022
  }, { passive: true })

  // Keyboard: arrows spin the dome.
  window.addEventListener('keydown', (e) => {
    if (document.body.dataset.view !== 'home') return
    if (e.key === 'ArrowRight') yawVel += 0.6
    if (e.key === 'ArrowLeft') yawVel -= 0.6
  })

  function resize() {
    const w = innerWidth, h = innerHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.fov = w < h ? 88 : 70
    camera.updateProjectionMatrix()
    ringCam.aspect = w / h
    ringCam.updateProjectionMatrix()
  }
  resize()
  window.addEventListener('resize', resize)

  let running = true, last = performance.now(), t = 0
  function frame(now) {
    if (!running) return
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now; t += dt

    // Inertia relaxes back toward the steady drift.
    if (!dragging) {
      yawVel += (drift - yawVel) * (1 - Math.exp(-dt * 1.6))
      yaw += yawVel * dt
      pitch += (0 - pitch) * (1 - Math.exp(-dt * 1.2))
    }
    const k = intro.step(dt)
    world.rotation.set(pitch + tiltX.step(dt), yaw + tiltY.step(dt) + (1 - k) * -1.2, 0, 'YXZ')
    camera.position.z = (1 - k) * -6

    // Tiles fade in on a stagger, lift toward the viewer on hover.
    ray.setFromCamera(pointer, camera)
    const hit = dragging ? null : ray.intersectObjects(tiles, false)[0]?.object ?? null
    if (hit !== hovered) {
      hovered = hit
      canvas.style.cursor = hit ? 'pointer' : 'grab'
      onHover(hit ? hit.userData.project : null)
    }
    for (const m of tiles) {
      const u = m.userData
      u.hover.set(m === hovered ? 1 : 0)
      const hv = u.hover.step(dt)
      const s = 1 + hv * 0.14 // grow about the tile's own centre
      m.scale.setScalar(s)
      m.position.copy(u.centre).multiplyScalar(1 - s)
      m.material.opacity = clamp((t - 0.4 - u.delay) * 1.6, 0, 1) * (hovered && m !== hovered ? 0.55 : 1)
    }

    // The trio sways as one so its shape stays readable; each ring turns on its own axis.
    rings.rotation.y = Math.sin(t * 0.32) * 0.75
    rings.rotation.x = Math.sin(t * 0.23) * 0.28
    rings.children.forEach((m, i) => {
      m.rotation.y = t * (0.45 + i * 0.12) + i * 2.1
      m.rotation.x = Math.sin(t * 0.5 + i * 1.7) * 0.35
    })
    rings.scale.setScalar(Math.min(1.05, innerWidth / 1000) * Math.max(0.0001, ringScale.step(dt)))

    renderer.autoClear = true
    renderer.render(scene, camera)
    renderer.autoClear = false
    renderer.clearDepth()
    renderer.render(ringScene, ringCam)
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) running = false
    else if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame) }
  })

  return {
    start() { intro.set(1); ringScale.set(1) },
    spin(v) { yawVel += v },
  }
}

// ---- helpers ----------------------------------------------------------------

function sph(lat, lon, r) {
  return new THREE.Vector3(r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat), -r * Math.cos(lat) * Math.cos(lon))
}

// A curved rectangle on the sphere, centred on (lat, lon), w/h in radians.
function patch(lat0, lon0, w, h) {
  const geo = new THREE.PlaneGeometry(1, 1, 12, 8)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i), v = pos.getY(i)
    const p = sph(lat0 + v * h, lon0 + u * w, R)
    pos.setXYZ(i, p.x, p.y, p.z)
  }
  geo.computeBoundingSphere()
  return geo
}

// High-contrast studio for the chrome: black room, a few hard white light strips,
// so the rings read as polished metal with deep black reflections.
function studio() {
  const room = new THREE.Scene()
  room.background = new THREE.Color(0x050505)
  const white = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
  const grey = new THREE.MeshBasicMaterial({ color: 0x9a9a9a, side: THREE.DoubleSide })
  const strips = [
    [white, [0, 6, 0], [Math.PI / 2, 0, 0], [14, 3]],
    [white, [-7, 1, -3], [0, Math.PI / 2.4, 0], [2, 10]],
    [grey, [7, -1, 2], [0, -Math.PI / 2.2, 0], [5, 8]],
    [white, [2, -2, 8], [0, Math.PI, 0], [3, 2]],
    [grey, [0, -6, 0], [-Math.PI / 2, 0, 0], [20, 20]],
  ]
  for (const [mat, p, r, [w, h]] of strips) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
    m.position.set(...p); m.rotation.set(...r)
    room.add(m)
  }
  return room
}

function clamp(x, a, b) { return Math.min(b, Math.max(a, x)) }

function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
