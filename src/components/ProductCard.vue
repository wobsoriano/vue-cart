<script setup lang="ts">
import { useCartStore } from '@/store/cart'
import { useToastStore } from '@/store/toast'
import type { Product } from '@/store/products'
import { toCurrency } from '@/shared/utils'

defineProps<{
  product: Product
}>()

const cartStore = useCartStore()
const toastStore = useToastStore()

const handleAddToCart = (productId: number) => {
  cartStore.add(productId)
  toastStore.add('已添加到购物车', 1500)
}
</script>

<template>
  <div class="card bordered ">
    <figure class="px-8 pt-10">
      <img
        :src="product.image"
        alt="Card Image"
        class="object-contain w-full h-64"
      >
    </figure>
    <div class="card-body">
      <h2 class="card-title">
        <router-link class="link link-hover" :to="`/product/${product.id}`">
          {{ product.title }}
        </router-link>
      </h2>
      <p>{{ toCurrency(product.price) }}</p>
      <div class="justify-end card-actions">
        <button class="btn btn-primary" @click="handleAddToCart(product.id)">
          Add to Cart
        </button>
      </div>
    </div>
  </div>
</template>
