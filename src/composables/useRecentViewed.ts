import { ref, watch } from 'vue'
import type { Product } from '@/store/products'

export const RECENT_VIEWED_STORAGE = 'RECENT_VIEWED_STORAGE'
export const MAX_RECENT_VIEWED = 6

interface RecentViewedItem {
  productId: number
  viewedAt: number
}

export function useRecentViewed() {
  const recentViewed = ref<RecentViewedItem[]>(loadRecentViewed())

  function loadRecentViewed(): RecentViewedItem[] {
    const stored = localStorage.getItem(RECENT_VIEWED_STORAGE)
    return stored ? JSON.parse(stored) : []
  }

  function saveRecentViewed() {
    localStorage.setItem(RECENT_VIEWED_STORAGE, JSON.stringify(recentViewed.value))
  }

  function addToRecentViewed(productId: number) {
    const index = recentViewed.value.findIndex(item => item.productId === productId)

    if (index !== -1) {
      recentViewed.value.splice(index, 1)
    }

    recentViewed.value.unshift({
      productId,
      viewedAt: Date.now()
    })

    if (recentViewed.value.length > MAX_RECENT_VIEWED) {
      recentViewed.value = recentViewed.value.slice(0, MAX_RECENT_VIEWED)
    }

    saveRecentViewed()
  }

  function getRecentViewedProducts(products: Record<string, Product>): Product[] {
    return recentViewed.value
      .map(item => products[item.productId])
      .filter(Boolean)
  }

  watch(recentViewed, () => {
    saveRecentViewed()
  }, { deep: true })

  return {
    recentViewed,
    addToRecentViewed,
    getRecentViewedProducts
  }
}
