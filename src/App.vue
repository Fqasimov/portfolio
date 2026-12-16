<script setup>
import { onMounted } from 'vue'
import IntroLoader from './components/IntroLoader.vue'
import SphereStage from './components/SphereStage.vue'
import FeatureCard from './components/FeatureCard.vue'
import SiteChrome from './components/SiteChrome.vue'
import HeroTitle from './components/HeroTitle.vue'
import ExploreBadge from './components/ExploreBadge.vue'
import PageCurtain from './components/PageCurtain.vue'
import WorkPanel from './components/WorkPanel.vue'
import AboutPanel from './components/AboutPanel.vue'
import ContactPanel from './components/ContactPanel.vue'
import { useView, startRouting, VIEWS } from './composables/useView.js'
import { reducedMotion } from './motion.js'

const { view, go } = useView()
function close() {
  history.replaceState(null, '', '#home')
  go('home')
}

const panels = { work: WorkPanel, about: AboutPanel, contact: ContactPanel }

onMounted(async () => {
  startRouting()
  // Hold the intro until the fonts are in and the rings have drawn.
  await Promise.all([document.fonts.ready, new Promise((r) => setTimeout(r, reducedMotion ? 0 : 1900))])
  const target = location.hash.slice(1)
  go('home')
  if (VIEWS.includes(target)) setTimeout(() => go(target), 600)
})
</script>

<template>
  <IntroLoader />
  <SphereStage />
  <FeatureCard />
  <SiteChrome />
  <HeroTitle />
  <ExploreBadge />
  <PageCurtain />

  <main class="panels">
    <section
      v-for="(comp, id) in panels"
      v-show="view === id"
      :id="id"
      :key="id"
      class="panel"
      :class="[`panel--${id}`, { shown: view === id }]"
      :aria-label="id"
    >
      <div class="panel__inner" :class="id"><component :is="comp" /></div>
    </section>
    <button v-if="VIEWS.includes(view)" class="close" type="button" aria-label="Close and return to the sphere" @click="close">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
    </button>
  </main>
</template>
