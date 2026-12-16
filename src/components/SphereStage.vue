<!-- WebGL sphere of project screenshots, plus the pill label that trails the pointer over a tile. -->
<script setup>
import { ref, onMounted, watch } from 'vue'
import { createSphere } from '../sphere.js'
import { projects, linkOf } from '../projects.js'
import { useView } from '../composables/useView.js'
import { useSpringFollow } from '../composables/usePointer.js'

const canvas = ref(null)
const label = ref(null)
const hovered = ref(null)
const { view, onChange } = useView()

onMounted(() => {
  const sphere = createSphere(canvas.value, projects, {
    onHover: (p) => { hovered.value = p },
    onSelect: (p) => window.open(linkOf(p), '_blank', 'noopener'),
  })
  // Start the fly-in as soon as the loader lifts; spin a little on every return home.
  watch(view, (v, old) => { if (old === 'loading') sphere.start() })
  onChange((v) => { if (v === 'home') sphere.spin(1.6) })
})

useSpringFollow((x, y) => { if (label.value) label.value.style.transform = `translate(${x}px, ${y}px)` }, { dx: 16, dy: 16 })
</script>

<template>
  <canvas
    ref="canvas"
    class="stage"
    aria-label="A sphere of project screenshots. Drag, scroll or use the arrow keys to spin it; select a screenshot to open the project."
  />
  <div ref="label" class="hover-label" :class="{ on: hovered }" aria-hidden="true">
    <span>{{ hovered ? (hovered.url ? hovered.name : `${hovered.name} · soon`) : '' }}</span><span>↗</span>
  </div>
</template>
