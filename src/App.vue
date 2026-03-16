<script setup lang="ts">
import { usePortfolio } from './composables/usePortfolio'
import { useTabTransition } from './composables/useTabTransition'
import TabBar from './components/TabBar.vue'
import LoadingBar from './components/LoadingBar.vue'
import AboutView from './views/AboutView.vue'
import ExperienceView from './views/ExperienceView.vue'
import SkillsView from './views/SkillsView.vue'
import ContactView from './views/ContactView.vue'

const { data } = usePortfolio()
const { isTransitioning, selectedTab, activeTab, animationKey, switchTab } = useTabTransition()
</script>

<template>
  <div class="min-h-screen bg-terminal-bg">
    <header class="max-w-3xl mx-auto px-4 pt-8 pb-4">
      <h1 class="text-terminal-green text-3xl sm:text-4xl glow-green mb-2">
        {{ data.developer.name }}
      </h1>
      <p class="text-terminal-amber text-lg">{{ data.developer.title }}</p>
    </header>

    <div class="max-w-3xl mx-auto px-4">
      <TabBar
        :tabs="data.tabs"
        :active-tab="selectedTab"
        @tab-change="switchTab"
      />
    </div>

    <main class="max-w-3xl mx-auto px-4 py-8">
      <LoadingBar v-if="isTransitioning" :key="animationKey" />
      <template v-else>
        <AboutView v-show="activeTab === 'about'" />
        <ExperienceView v-show="activeTab === 'experience'" />
        <SkillsView v-show="activeTab === 'skills'" />
        <ContactView v-show="activeTab === 'contact'" />
      </template>
    </main>
  </div>
</template>
