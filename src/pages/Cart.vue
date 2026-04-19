<script setup lang="ts">
import { computed } from 'vue'
import CartCard from '../components/CartCard.vue'
import CartCardSkeleton from '../components/CartCardSkeleton.vue'
import { toCurrency } from '../shared/utils'
import { useCartStore } from '../store/cart'
import { useProductStore } from '../store/products'

const cartStore = useCartStore()
const productStore = useProductStore()

const formattedCart = computed(() => cartStore.formattedCart)
const isAllSelected = computed(() => cartStore.isAllSelected)
const selectedTotal = computed(() => cartStore.selectedTotal)
</script>

<template>
  <div class="p-4 max-w-4xl mx-auto">
    <div v-if="!productStore.loaded" class="space-y-4">
      <CartCardSkeleton v-for="n in 15" :key="n" />
    </div>
    <div v-else-if="!formattedCart.length">
      <h1 class="text-xl">
        Cart is empty.
      </h1>
    </div>
    <div v-else class="space-y-4">
      <div class="flex items-center justify-between p-4 card bordered">
        <label class="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            class="checkbox checkbox-primary"
            :checked="isAllSelected"
            @change="cartStore.toggleAllSelection"
          >
          <span class="font-medium">Select All</span>
        </label>
      </div>
      <CartCard
        v-for="(cartProduct, index) in formattedCart"
        :key="index"
        :cart-product="cartProduct"
      />
      <div class="text-right text-2xl md:text-4xl">
        Total (Selected): {{ toCurrency(selectedTotal) }}
      </div>
    </div>
  </div>
</template>
