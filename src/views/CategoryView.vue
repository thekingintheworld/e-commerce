<template>
  <div class="page">
    <TopHeader />

    <div class="container">
      <PageHeader :title="categoryTitle" mid="Categories" />

      <div class="grid">
        <ProductComponent
          v-for="p in productsInCategory"
          :key="p.id"
          :product="p"
          @click="goProduct(p.id)"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '../stores/product'

import TopHeader from '../components/TopHeader.vue'
import PageHeader from '../components/PageHeader.vue'
import ProductComponent from '../components/ProductComponent.vue'

const route = useRoute()
const router = useRouter()
const store = useProductStore()

onMounted(() => {
  if (!store.products.length || !store.categories.length) store.fetchAll()
})

const categoryId = computed(() => Number(route.params.categoryId))

const category = computed(() =>
  store.categories.find((c: any) => Number(c.id) === categoryId.value),
)

const categoryTitle = computed(() => category.value?.name || 'Category')

const productsInCategory = computed(() => {
  return store.products.filter((p: any) => Number(p.categoryId) === categoryId.value)
})

const goProduct = (id: number) => {
  router.push({ name: 'product', params: { productId: id } })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #fff;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 14px 50px;
}

.grid {
  margin-top: 22px;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}

@media (max-width: 1100px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 650px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
