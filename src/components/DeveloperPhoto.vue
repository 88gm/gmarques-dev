<script setup lang="ts">

defineProps<{
  src: string
  alt: string
}>()
</script>

<template>
  <div class="w-32 h-32 sm:w-40 sm:h-40 border-2 border-terminal-amber glow-border rounded overflow-hidden flex-shrink-0">
    <img
      src="/public/profilepic.jpg"
      class="w-full h-full object-cover"
    />
  </div>
</template>
