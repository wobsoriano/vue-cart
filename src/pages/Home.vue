<script setup lang="ts">
import { computed } from 'vue'
import ProductCard from '@/components/ProductCard.vue'
import ProductCardSkeleton from '@/components/ProductCardSkeleton.vue'
import { useProductStore } from '@/store/products'
import { useRecentViewed } from '@/composables/useRecentViewed'

const productStore = useProductStore()
const { getRecentViewedProducts } = useRecentViewed()

const products = computed(() => productStore.list)

const recentViewedProducts = computed(() => getRecentViewedProducts(productStore.items))
</script>

<template>
  <div class="p-4 max-w-7xl mx-auto">
    <div v-if="recentViewedProducts.length > 0" class="mb-8">
      <h2 class="text-xl font-bold mb-4">最近浏览</h2>
      <div class="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <ProductCard
          v-for="product in recentViewedProducts"
          :key="product.id"
          :product="product"
        />
      </div>
      <div class="border-t border-gray-200 mt-8" />
    </div>

    <h2 class="text-xl font-bold mb-4">全部商品</h2>
    <div class="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      <ProductCardSkeleton
        v-for="n in 15"
        v-show="!productStore.loaded"
        :key="n"
      />
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>
