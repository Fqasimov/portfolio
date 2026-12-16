<!-- Index of every project; a screenshot trails the pointer over the hovered row. -->
<script setup>
import { ref } from 'vue'
import { projects, linkOf } from '../projects.js'
import { useSpringFollow } from '../composables/usePointer.js'

const thumb = ref(null)
const active = ref(null)
useSpringFollow((x, y) => { if (thumb.value) thumb.value.style.translate = `${x}px ${y}px` }, { dx: -150, dy: -200, stiffness: 200, damping: 24 })
</script>

<template>
  <h2 class="panel__title">Work <sup class="count">{{ projects.length }}</sup></h2>
  <ol class="index">
    <li v-for="p in projects" :key="p.id">
      <a :href="linkOf(p)" target="_blank" rel="noopener" @pointerenter="active = p" @pointerleave="active = null">
        <span class="name">{{ p.name }}<span v-if="!p.url" class="soon">Coming soon</span></span>
        <span class="kind">{{ p.kind }}</span>
        <span class="blurb">{{ p.blurb }}</span>
        <span class="go" aria-hidden="true">
          <svg width="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </span>
      </a>
    </li>
  </ol>
  <img ref="thumb" class="thumb" :class="{ on: active }" :src="active?.shots[0] ?? projects[0].shots[0]" alt="" />
</template>
