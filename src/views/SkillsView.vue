<script setup lang="ts">
import { usePortfolio } from '../composables/usePortfolio'
import SkillGroupComponent from '../components/SkillGroup.vue'

const { data } = usePortfolio()
</script>

<template>
  <div>
    <SkillGroupComponent
      v-for="group in data.skillGroups"
      :key="group.id"
      :group="group"
    />
  </div>
</template>
