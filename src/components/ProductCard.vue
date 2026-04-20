<script setup lang="ts">
import { useCartStore } from '@/store/cart'
import type { Product } from '@/store/products'
import { toCurrency } from '@/shared/utils'
import { useI18n } from '@/composables/useI18n'

const props = defineProps<{
  product: Product
}>()

const cartStore = useCartStore()
const { t, translateProduct } = useI18n()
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
          {{ translateProduct(product).title }}
        </router-link>
      </h2>
      <p>{{ toCurrency(product.price) }}</p>
      <div class="justify-end card-actions">
        <button class="btn btn-primary" @click="cartStore.add(product.id)">
          {{ t.addToCart }}
        </button>
      </div>
    </div>
  </div>
</template>
