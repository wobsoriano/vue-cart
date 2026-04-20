import { computed } from 'vue'
import { useLanguageStore } from '@/store/language'

export type Language = 'en' | 'zh'

export interface Translations {
  home: string
  cart: string
  shoppingCart: string
  addToCart: string
  cartIsEmpty: string
  total: string
  noProductFound: string
  languageButton: string
  searchPlaceholder: string
}

const translations: Record<Language, Translations> = {
  en: {
    home: 'Home',
    cart: 'Cart',
    shoppingCart: 'Shopping Cart',
    addToCart: 'Add to Cart',
    cartIsEmpty: 'Cart is empty.',
    total: 'Total',
    noProductFound: 'No product found with id',
    languageButton: '中',
    searchPlaceholder: 'Search',
  },
  zh: {
    home: '首页',
    cart: '购物车',
    shoppingCart: '购物商城',
    addToCart: '加入购物车',
    cartIsEmpty: '购物车是空的。',
    total: '总计',
    noProductFound: '未找到产品，ID为',
    languageButton: 'EN',
    searchPlaceholder: '搜索',
  },
}

export function useI18n() {
  const languageStore = useLanguageStore()

  const t = computed<Translations>(() => translations[languageStore.current])

  return {
    t,
    language: languageStore,
  }
}
