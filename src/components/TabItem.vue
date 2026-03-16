<script setup lang="ts">
import type { TabId } from '../domain/types'

const props = defineProps<{
  id: TabId
  label: string
  isActive: boolean
}>()

const emit = defineEmits<{
  click: [id: TabId]
}>()
</script>

<template>
  <button
    :class="[
      'px-3 py-2 font-mono text-sm sm:text-lg tracking-wide border-b-2 transition-colors cursor-pointer',
      isActive
        ? 'border-terminal-green text-terminal-green bg-terminal-green/10 glow-green'
        : 'border-transparent text-terminal-muted hover:text-terminal-text'
    ]"
    @click="emit('click', props.id)"
  >
    {{ label }}<span
        v-if="isActive"
        class="inline-block ml-0.5"
        style="animation: blink 1s steps(1, end) infinite"
      >_</span>
  </button>
</template>
