<!-- Black panel that wipes up over the page with the next page's name, then wipes off the top. -->
<script setup>
import { useView } from '../composables/useView.js'
const { curtain } = useView()
</script>

<template>
  <div class="curtain" :class="curtain.phase" aria-hidden="true">
    <p class="curtain__word"><span>{{ curtain.word }}</span></p>
  </div>
</template>
