<script setup lang="ts">
import { computed, ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductCard from '@/components/ProductCard.vue'
import ProductCardSkeleton from '@/components/ProductCardSkeleton.vue'
import { useProductStore } from '@/store/products'

type SortOption = 'price-asc' | 'price-desc' | 'name-asc'

const productStore = useProductStore()
const route = useRoute()
const router = useRouter()

const searchKeyword = ref('')
const minPrice = ref<number | null>(null)
const maxPrice = ref<number | null>(null)
const sortBy = ref<SortOption>('price-asc')

function parseNumber(value: string | string[] | undefined): number | null {
  if (value === undefined || value === null)
    return null
  const num = Number(Array.isArray(value) ? value[0] : value)
  return Number.isNaN(num) ? null : num
}

function parseSort(value: string | string[] | undefined): SortOption {
  const str = Array.isArray(value) ? value[0] : value
  if (str === 'price-asc' || str === 'price-desc' || str === 'name-asc')
    return str
  return 'price-asc'
}

function initFromQuery() {
  searchKeyword.value = (route.query.q as string) || ''
  minPrice.value = parseNumber(route.query.minPrice)
  maxPrice.value = parseNumber(route.query.maxPrice)
  sortBy.value = parseSort(route.query.sort)
}

onMounted(() => {
  initFromQuery()
})

watch(() => route.query, () => {
  initFromQuery()
}, { deep: true })

function updateUrlQuery() {
  const query: Record<string, string | number> = {}

  if (searchKeyword.value)
    query.q = searchKeyword.value
  if (minPrice.value !== null)
    query.minPrice = minPrice.value
  if (maxPrice.value !== null)
    query.maxPrice = maxPrice.value
  if (sortBy.value !== 'price-asc')
    query.sort = sortBy.value

  router.replace({
    path: route.path,
    query,
  })
}

const debouncedUpdateUrl = ref<ReturnType<typeof setTimeout> | null>(null)

function debounceUpdateUrl() {
  if (debouncedUpdateUrl.value)
    clearTimeout(debouncedUpdateUrl.value)
  debouncedUpdateUrl.value = setTimeout(updateUrlQuery, 300)
}

watch([searchKeyword, minPrice, maxPrice, sortBy], () => {
  debounceUpdateUrl()
})

const filteredProducts = computed(() => {
  let result = [...productStore.list]

  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(product =>
      product.title.toLowerCase().includes(keyword),
    )
  }

  if (minPrice.value !== null) {
    result = result.filter(product => product.price >= minPrice.value!)
  }

  if (maxPrice.value !== null) {
    result = result.filter(product => product.price <= maxPrice.value!)
  }

  switch (sortBy.value) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      result.sort((a, b) => b.price - a.price)
      break
    case 'name-asc':
      result.sort((a, b) => a.title.localeCompare(b.title))
      break
  }

  return result
})

const hasFilters = computed(() => {
  return (
    searchKeyword.value !== ''
    || minPrice.value !== null
    || maxPrice.value !== null
    || sortBy.value !== 'price-asc'
  )
})

function clearFilters() {
  searchKeyword.value = ''
  minPrice.value = null
  maxPrice.value = null
  sortBy.value = 'price-asc'
  updateUrlQuery()
}

function handleMinPriceInput(value: string) {
  const num = Number(value)
  minPrice.value = value === '' ? null : (Number.isNaN(num) ? minPrice.value : num)
}

function handleMaxPriceInput(value: string) {
  const num = Number(value)
  maxPrice.value = value === '' ? null : (Number.isNaN(num) ? maxPrice.value : num)
}
</script>

<template>
  <div class="p-4 max-w-7xl mx-auto">
    <div class="mb-6 space-y-4">
      <div class="card bg-base-200 shadow-lg p-4">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div class="md:col-span-4">
            <label class="label">
              <span class="label-text font-medium">Search</span>
            </label>
            <input
              v-model="searchKeyword"
              type="text"
              placeholder="Search by title..."
              class="input input-bordered w-full"
              :disabled="!productStore.loaded"
            >
          </div>

          <div class="md:col-span-2">
            <label class="label">
              <span class="label-text font-medium">Min Price</span>
            </label>
            <input
              type="number"
              placeholder="Min"
              class="input input-bordered w-full"
              :value="minPrice ?? ''"
              @input="(e) => handleMinPriceInput((e.target as HTMLInputElement).value)"
              :disabled="!productStore.loaded"
            >
          </div>

          <div class="md:col-span-2">
            <label class="label">
              <span class="label-text font-medium">Max Price</span>
            </label>
            <input
              type="number"
              placeholder="Max"
              class="input input-bordered w-full"
              :value="maxPrice ?? ''"
              @input="(e) => handleMaxPriceInput((e.target as HTMLInputElement).value)"
              :disabled="!productStore.loaded"
            >
          </div>

          <div class="md:col-span-2">
            <label class="label">
              <span class="label-text font-medium">Sort By</span>
            </label>
            <select
              v-model="sortBy"
              class="select select-bordered w-full"
              :disabled="!productStore.loaded"
            >
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A-Z</option>
            </select>
          </div>

          <div class="md:col-span-2 flex items-end">
            <button
              v-if="hasFilters"
              class="btn btn-ghost w-full"
              @click="clearFilters"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between">
        <div class="text-sm text-base-content/70">
          <span v-if="productStore.loaded">
            {{ filteredProducts.length }} result{{ filteredProducts.length !== 1 ? 's' : '' }} found
          </span>
          <span v-else>Loading products...</span>
        </div>
        <div v-if="hasFilters && filteredProducts.length === 0" class="text-sm">
          <button class="link link-primary" @click="clearFilters">
            Clear all filters
          </button>
        </div>
      </div>
    </div>

    <div v-if="!productStore.loaded" class="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      <ProductCardSkeleton
        v-for="n in 15"
        :key="n"
      />
    </div>

    <div v-else-if="filteredProducts.length > 0" class="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
      />
    </div>

    <div v-else class="flex flex-col items-center justify-center py-16">
      <div class="text-6xl mb-4">🔍</div>
      <h3 class="text-xl font-semibold mb-2">No products found</h3>
      <p class="text-base-content/70 mb-6 text-center max-w-md">
        No products match your current filters. Try adjusting your search criteria or price range.
      </p>
      <button
        v-if="hasFilters"
        class="btn btn-primary"
        @click="clearFilters"
      >
        Clear all filters
      </button>
    </div>
  </div>
</template>
