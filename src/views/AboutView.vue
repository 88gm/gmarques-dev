<script setup lang="ts">
import { usePortfolio } from '../composables/usePortfolio'
import DeveloperPhoto from '../components/DeveloperPhoto.vue'

const { data } = usePortfolio()
</script>

<template>
  <div class="flex flex-col sm:flex-row gap-6 items-start">
    <DeveloperPhoto :src="data.developer.photoUrl" :alt="data.developer.name" />
    <div>
      <h2 class="text-terminal-green text-2xl glow-green mb-1">{{ data.developer.name }}</h2>
      <p class="text-terminal-amber mb-4">{{ data.developer.title }}</p>
      <p class="text-terminal-text leading-relaxed">{{ data.developer.bio }}</p>
    </div>
  </div>
</template>
