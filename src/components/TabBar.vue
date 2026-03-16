<script setup lang="ts">
import type { Tab, TabId } from '../domain/types'
import TabItem from './TabItem.vue'

defineProps<{
  tabs: Tab[]
  activeTab: TabId
}>()

const emit = defineEmits<{
  'tab-change': [id: TabId]
}>()
</script>

<template>
  <nav class="flex flex-wrap gap-1 border-b border-terminal-muted/30">
    <TabItem
      v-for="tab in tabs"
      :key="tab.id"
      :id="tab.id"
      :label="tab.label"
      :is-active="tab.id === activeTab"
      @click="emit('tab-change', $event)"
    />
  </nav>
</template>
