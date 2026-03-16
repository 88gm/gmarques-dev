<script setup lang="ts">
import type { ProfessionalEntry } from '../domain/types'

defineProps<{
  entry: ProfessionalEntry
}>()
</script>

<template>
  <div class="relative pl-6 sm:pl-8 pb-8 border-l border-terminal-muted/40 last:border-l-0 last:pb-0">
    <div class="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-terminal-amber border border-terminal-bg"></div>
    <p class="text-terminal-amber text-sm mb-1">{{ entry.period }}</p>
    <h3 class="text-terminal-green text-lg sm:text-xl glow-green">{{ entry.title }}</h3>
    <p class="text-terminal-text/70 mb-2">{{ entry.company }}</p>
    <p class="text-terminal-text leading-relaxed">{{ entry.description }}</p>
  </div>
</template>
