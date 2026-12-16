<script setup>
const cols = [
  { title: 'What I do', items: ['Brand websites and catalogues', 'Mobile apps for iOS and Android', 'Content systems and admin panels', 'Motion and launch films'] },
  { title: "How it's built", items: ['Vue 3 and Vite', 'Expo and React Native', 'Laravel and Supabase', 'Remotion and Three.js'] },
  { title: 'Languages', items: ['Azerbaijani', 'English', 'Russian'] },
]
</script>

<template>
  <h2 class="panel__title">About</h2>
  <p class="about__lead">
    I design and build websites and apps for brands in Baku: couture houses and candle ateliers,
    bakeries and laundries, food delivery and salon booking.
  </p>
  <div class="about__cols">
    <div v-for="c in cols" :key="c.title">
      <h3>{{ c.title }}</h3>
      <ul><li v-for="i in c.items" :key="i">{{ i }}</li></ul>
    </div>
  </div>
</template>
