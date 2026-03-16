<script setup lang="ts">
import type { ContactLink } from '../domain/types'

defineProps<{
  link: ContactLink
}>()

const icons: Record<string, string> = {
  whatsapp: '📱',
  email: '✉️',
  github: '💻',
  linkedin: '🔗',
}
</script>

<template>
  <a
    :href="link.href"
    :target="link.type === 'github' || link.type === 'linkedin' ? '_blank' : undefined"
    :rel="link.type === 'github' || link.type === 'linkedin' ? 'noopener noreferrer' : undefined"
    class="flex items-center gap-3 px-4 py-3 border border-terminal-green/30 rounded hover:bg-terminal-green/10 hover:border-terminal-green transition-colors group"
  >
    <span class="text-2xl">{{ icons[link.type] }}</span>
    <span class="text-terminal-green group-hover:glow-green">{{ link.label }}</span>
  </a>
</template>
