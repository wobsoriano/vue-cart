import { defineStore } from 'pinia'

type Language = 'en' | 'zh'

interface LanguageState {
  current: Language
}

export const useLanguageStore = defineStore({
  id: 'language',

  state: (): LanguageState => ({
    current: 'en',
  }),

  getters: {
    isChinese(): boolean {
      return this.current === 'zh'
    },

    isEnglish(): boolean {
      return this.current === 'en'
    },

    currency(): string {
      return this.current === 'zh' ? 'CNY' : 'USD'
    },

    currencySymbol(): string {
      return this.current === 'zh' ? '¥' : '$'
    },
  },

  actions: {
    toggle() {
      this.current = this.current === 'en' ? 'zh' : 'en'
    },

    setLanguage(lang: Language) {
      this.current = lang
    },
  },
})
