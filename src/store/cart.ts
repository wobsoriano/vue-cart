import { defineStore } from 'pinia'
import { useProductStore } from './products'
import { CART_STORAGE } from '@/composables/usePersistCart'

export interface Purchase {
  productId: number
  quantity: number
}

interface CartState {
  contents: Record<string, Purchase>
  selectedProductIds: Set<number>
}

export interface CartPreview {
  id: number
  image: string
  title: string
  quantity: number
  cost: number
}

export const useCartStore = defineStore({
  id: 'cart',

  state: (): CartState => ({
    contents: JSON.parse(localStorage.getItem(CART_STORAGE) as string) ?? {},
    selectedProductIds: new Set(),
  }),

  getters: {
    count(): number {
      return Object.keys(this.contents).reduce((acc, id) => {
        return acc + this.contents[id].quantity
      }, 0)
    },

    total(): number {
      const products = useProductStore()
      return Object.keys(this.contents).reduce((acc, id) => {
        return acc + products.items[id].price * this.contents[id].quantity
      }, 0)
    },

    selectedTotal(): number {
      const products = useProductStore()
      return Object.keys(this.contents).reduce((acc, id) => {
        const productId = Number(id)
        if (this.selectedProductIds.has(productId)) {
          return acc + products.items[productId].price * this.contents[productId].quantity
        }
        return acc
      }, 0)
    },

    isAllSelected(): boolean {
      const productIds = Object.keys(this.contents).map(Number)
      if (productIds.length === 0)
        return false
      return productIds.every(id => this.selectedProductIds.has(id))
    },

    formattedCart(): CartPreview[] {
      const products = useProductStore()

      if (!products.loaded)
        return []

      return Object.keys(this.contents).map((productId) => {
        const purchase = this.contents[productId]

        return {
          id: purchase.productId,
          image: products.items[purchase.productId].image,
          title: products.items[purchase.productId].title,
          quantity: purchase.quantity,
          cost: purchase.quantity * products.items[purchase.productId].price,
        }
      })
    },
  },

  actions: {
    add(productId: number) {
      if (this.contents[productId]) {
        this.contents[productId].quantity += 1
      }
      else {
        this.contents[productId] = {
          productId,
          quantity: 1,
        }
      }
    },
    remove(productId: number) {
      if (!this.contents[productId])
        return

      this.contents[productId].quantity -= 1

      if (this.contents[productId].quantity === 0) {
        delete this.contents[productId]
        this.selectedProductIds.delete(productId)
      }
    },
    toggleSelection(productId: number) {
      if (this.selectedProductIds.has(productId)) {
        this.selectedProductIds.delete(productId)
      }
      else {
        this.selectedProductIds.add(productId)
      }
    },
    toggleAllSelection() {
      const productIds = Object.keys(this.contents).map(Number)
      if (this.isAllSelected) {
        this.selectedProductIds.clear()
      }
      else {
        productIds.forEach(id => this.selectedProductIds.add(id))
      }
    },
  },
})
