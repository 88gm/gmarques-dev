<script setup lang="ts">
import type { SkillGroup } from '../domain/types'

defineProps<{
  group: SkillGroup
}>()
</script>

<template>
  <div class="mb-6">
    <h3 class="text-terminal-amber text-lg sm:text-xl mb-3">{{ group.label }}</h3>
    <div class="flex flex-wrap gap-2">
      <span
        v-for="skill in group.skills"
        :key="skill.name"
        class="px-3 py-1 border border-terminal-green/50 text-terminal-green rounded text-sm hover:bg-terminal-green/10 transition-colors"
      >
        {{ skill.name }}
      </span>
    </div>
  </div>
</template>
