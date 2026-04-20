import { useLanguageStore } from '@/store/language'

const USD_TO_CNY = 6.8177

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

const cnyFormatter = new Intl.NumberFormat('zh-CN', {
  style: 'currency',
  currency: 'CNY',
})

export const usdToCny = (usd: number): number => {
  return usd * USD_TO_CNY
}

export const toCurrency = (value: number): string => {
  const languageStore = useLanguageStore()
  if (languageStore.isChinese) {
    return cnyFormatter.format(usdToCny(value))
  }
  return usdFormatter.format(value)
}
