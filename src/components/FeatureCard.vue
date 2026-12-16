<!-- Centre card: shows one project at a time; each new screenshot wipes in from below over the last. -->
<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { projects, linkOf } from '../projects.js'
import { useView } from '../composables/useView.js'
import { reducedMotion } from '../motion.js'

const { view } = useView()
const index = ref(0)
const layers = ref([{ key: 0, src: projects[0].shots[0], shown: true }])
const hovering = ref(false)
const project = computed(() => projects[index.value % projects.length])
let timer = 0, key = 0

function next() {
  index.value++
  const src = project.value.shots[0]
  const img = new Image()
  img.src = src
  img.decode().catch(() => {}).finally(() => {
    const layer = { key: ++key, src, shown: false }
    layers.value.push(layer)
    // Two frames so the start state paints before the clip-path transition.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      layers.value.find((l) => l.key === layer.key).shown = true
      setTimeout(() => { layers.value = layers.value.filter((l) => l.key >= layer.key) }, 1000)
    }))
  })
}

onMounted(() => {
  if (reducedMotion) return
  timer = setInterval(() => { if (view.value === 'home' && !hovering.value) next() }, 3200)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <a
    class="feature"
    :href="linkOf(project)"
    target="_blank"
    rel="noopener"
    :aria-label="`${project.name}, ${project.kind}. Open ${project.url ? 'the website' : 'the repository'}`"
    @pointerenter="hovering = true"
    @pointerleave="hovering = false"
  >
    <div class="feature__frame">
      <img v-for="l in layers" :key="l.key" :src="l.src" :class="{ in: l.shown }" alt="" decoding="async" />
    </div>
    <div class="feature__meta">
      <span class="feature__name">{{ project.name }}</span>
      <span class="feature__kind">{{ project.kind }}</span>
    </div>
  </a>
</template>
