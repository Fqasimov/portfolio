<!-- The three rings draw themselves, then the wordmark rises. Fades out when the view leaves 'loading'. -->
<template>
  <div class="loader" aria-hidden="true">
    <svg class="loader__rings" viewBox="0 0 120 112" fill="none" stroke="currentColor" stroke-width="4">
      <circle cx="60" cy="38" r="32" pathLength="1" />
      <circle cx="40" cy="72" r="32" pathLength="1" />
      <circle cx="80" cy="72" r="32" pathLength="1" />
    </svg>
    <p class="loader__word"><span>QASIMOV<sup>©</sup></span></p>
  </div>
</template>
