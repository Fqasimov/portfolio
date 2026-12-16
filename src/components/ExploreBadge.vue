<!-- Rotating circular text with an arrow; opens the work index. -->
<template>
  <a class="explore" href="#work" aria-label="Scroll to explore, or open the work index">
    <svg viewBox="0 0 100 100" class="explore__ring" aria-hidden="true">
      <defs><path id="explore-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
      <text><textPath href="#explore-circle" textLength="236">SCROLL TO EXPLORE • SCROLL TO EXPLORE •</textPath></text>
    </svg>
    <svg class="explore__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 4v16M5 13l7 7 7-7" /></svg>
  </a>
</template>
