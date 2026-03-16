<script setup lang="ts">
import { usePortfolio } from '../composables/usePortfolio'
import ContactLinkComponent from '../components/ContactLink.vue'

const { data } = usePortfolio()
</script>

<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <ContactLinkComponent
      v-for="link in data.contactLinks"
      :key="link.id"
      :link="link"
    />
  </div>
</template>
