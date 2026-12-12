<script setup lang="ts">
// A program on the Software page: its picture, with what it is beside it.
defineProps<{ src: string; alt: string }>()
</script>

<template>
  <div class="program"><img :src="src" :alt="alt" width="640" height="480" loading="lazy" decoding="async"><div><slot /></div></div>
</template>
