<script setup lang="ts">
import { usePortfolio } from '../composables/usePortfolio'
import TimelineEntry from '../components/TimelineEntry.vue'

const { data } = usePortfolio()
</script>

<template>
  <div>
    <TimelineEntry
      v-for="entry in data.experience"
      :key="entry.id"
      :entry="entry"
    />
  </div>
</template>
