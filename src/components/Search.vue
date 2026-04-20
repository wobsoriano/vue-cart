<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '@/store/products'
import { useI18n } from '@/composables/useI18n'

const productStore = useProductStore()
const router = useRouter()
const input = ref('')
const { t, translateProduct } = useI18n()

const searchResults = computed(() => {
  if (!input.value || input.value.length < 2)
    return []

  return productStore.list.filter((item) => {
    const title = translateProduct(item).title
    return title.toLowerCase().includes(input.value.toLowerCase())
  })
})

function navigate(id: number) {
  input.value = ''
  router.push(`/product/${id}`)
}
</script>

<template>
  <div class="dropdown dropdown-end">
    <div class="form-control">
      <input v-model="input" type="text" :placeholder="`${t.searchPlaceholder}...`" class="input input-ghost" :disabled="!productStore.loaded">
    </div>
    <ul class="shadow menu dropdown-content bg-base-100 rounded-box w-64 text-base-content overflow-y-scroll" style="max-height: 50vh;">
      <li v-for="product in searchResults" :key="product.id">
        <a href="#" @click.prevent="navigate(product.id)" v-text="translateProduct(product).title" />
      </li>
    </ul>
  </div>
</template>
