import { ref } from 'vue'
import type { TabId } from '../domain/types'

const isTransitioning = ref(false)
const selectedTab = ref<TabId>('about')
const activeTab = ref<TabId>('about')
const animationKey = ref(0)
let timeoutId: ReturnType<typeof setTimeout> | null = null

export function useTabTransition(): {
  isTransitioning: typeof isTransitioning
  selectedTab: typeof selectedTab
  activeTab: typeof activeTab
  animationKey: typeof animationKey
  switchTab: (id: TabId) => void
} {
  function switchTab(id: TabId) {
    if (id === selectedTab.value && !isTransitioning.value) return

    if (timeoutId) clearTimeout(timeoutId)

    animationKey.value++
    selectedTab.value = id
    isTransitioning.value = true

    timeoutId = setTimeout(() => {
      activeTab.value = id
      isTransitioning.value = false
      timeoutId = null
    }, 2000)
  }

  return {
    isTransitioning,
    selectedTab,
    activeTab,
    animationKey,
    switchTab,
  }
}
