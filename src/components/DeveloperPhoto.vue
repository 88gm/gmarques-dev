<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  src: string
  alt: string
}>()

const hasError = ref(false)
</script>

<template>
  <div class="w-32 h-32 sm:w-40 sm:h-40 border-2 border-terminal-amber glow-border rounded overflow-hidden flex-shrink-0">
    <img
      v-if="!hasError && src"
      :src="src"
      :alt="alt"
      class="w-full h-full object-cover"
      @error="hasError = true"
    />
    <div
      v-else
      class="w-full h-full bg-terminal-muted/20 flex items-center justify-center text-terminal-amber text-4xl"
    >
      &gt;_
    </div>
  </div>
</template>
