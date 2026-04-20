<script setup lang="ts">
import { computed } from 'vue'
import Nav from './components/Nav.vue'
import { usePersistCart } from './composables/usePersistCart'
import { useCartStore } from './store/cart'
import { useProductStore } from './store/products'
import { useI18n } from './composables/useI18n'

const productStore = useProductStore()
const cartStore = useCartStore()
const { t } = useI18n()

productStore.fetchAll()
usePersistCart()

const count = computed(() => cartStore.count)
</script>

<template>
  <div class="drawer">
    <input id="drawer-input" type="checkbox" class="drawer-toggle">
    <div class="bg-base-100 text-base-content min-h-screen drawer-content">
      <Nav />
      <router-view />
    </div>
    <div class="drawer-side">
      <label for="drawer-input" class="drawer-overlay" />
      <ul class="p-4 overflow-y-auto menu w-80 bg-base-100 text-base-content">
        <li>
          <router-link to="/">
            {{ t.home }}
          </router-link>
        </li>
        <li>
          <router-link to="/cart">
            {{ t.cart }}
            <div class="badge ml-2 badge-outline" v-text="count" />
          </router-link>
        </li>
      </ul>
    </div>
  </div>
</template>
