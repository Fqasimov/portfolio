<!-- Fixed corners: vertical wordmark, menu, Baku clock, inquiries link. -->
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useView } from '../composables/useView.js'

const { view } = useView()
const links = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
const isCurrent = (id) => view.value === id || (id === 'work' && view.value === 'home')

const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Baku', hour: '2-digit', minute: '2-digit' })
const time = ref(fmt.format(new Date()))
let timer = 0
onMounted(() => { timer = setInterval(() => { time.value = fmt.format(new Date()) }, 10_000) })
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <header class="chrome">
    <a class="brand" href="#home" aria-label="Qasimov, home">
      <span class="brand__word">QASIMOV<sup>©</sup></span>
      <span class="brand__meta">copyright 2026<br />baku, az</span>
    </a>

    <nav class="menu" aria-label="Main">
      <span class="label">Menu</span>
      <ul>
        <li v-for="l in links" :key="l.id">
          <a :href="`#${l.id}`" :class="{ current: isCurrent(l.id) }" :aria-current="view === l.id ? 'page' : undefined">
            <span class="arrow" aria-hidden="true">→</span>{{ l.label }}
          </a>
        </li>
      </ul>
    </nav>

    <p class="clock">
      <span class="label-dark">Working globally</span><br />
      <span class="label">Baku, <time>{{ time }}</time></span>
    </p>

    <p class="inquiries">
      <span class="label">For inquiries</span>
      <a class="ul" href="https://github.com/Fqasimov" target="_blank" rel="noopener">github.com/Fqasimov</a>
    </p>
  </header>
</template>
