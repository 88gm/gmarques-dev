import { ref } from 'vue'
import type { TabId, PortfolioData } from '../domain/types'
import { portfolioData } from '../data/portfolio'

const activeTab = ref<TabId>('about')

export function usePortfolio(): {
  data: PortfolioData
  activeTab: typeof activeTab
  setActiveTab: (id: TabId) => void
} {
  const setActiveTab = (id: TabId) => {
    activeTab.value = id
  }

  return {
    data: portfolioData,
    activeTab,
    setActiveTab,
  }
}
