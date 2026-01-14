<template>
  <div class="full_display">
    <div v-if="store.loading" class="status">Loading...</div>
    <div v-else-if="store.error" class="status error">{{ store.error }}</div>

    <template v-else>
      <div class="section">
        <div class="section-header">
          <h2 class="title">Featured Categories</h2>

          <div class="menu">
            <button
              v-for="g in menuGroups"
              :key="g"
              class="pill"
              :class="{ active: g === selectedGroup }"
              @click="selectedGroup = g"
              type="button"
            >
              {{ g }}
            </button>
          </div>
        </div>

        <div class="category-display">
          <Category
            v-for="category in uiCategories"
            :key="category.id || category.categoryName"
            :image="category.image"
            :categoryName="category.categoryName"
            :num="category.num"
            :bgColor="category.bgColor"
          />
        </div>
      </div>

      <div class="banner_display">
        <Banner
          v-for="banner in banners"
          :key="banner.title"
          :title="banner.title"
          :bgColor="banner.bgColor"
          :bgImage="banner.bannerImage"
          :ButtonbgColor="banner.ButtonbgColor"
        />
      </div>

      <div class="section" style="margin-top: 28px">
        <div class="section-header">
          <h2 class="title">Popular Products</h2>

          <div class="menu">
            <button
              v-for="g in menuGroups"
              :key="g + '-popular'"
              class="pill"
              :class="{ active: g === selectedGroup }"
              @click="selectedGroup = g"
              type="button"
            >
              {{ g }}
            </button>
          </div>
        </div>

        <div class="product-grid">
          <ProductComponent
            v-for="p in popularProductsByGroup"
            :key="p.id || p.name"
            :product="p"
          />
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import Category from './components/category.vue'
import Banner from './components/banner.vue'
import ProductComponent from './components/ProductComponent.vue'
import { useProductStore } from './stores/product'

const store = useProductStore()
const selectedGroup = ref<string>('All')

onMounted(async () => {
  await store.fetchAll()
})

const norm = (v: any) =>
  String(v ?? '')
    .trim()
    .toLowerCase()

const groupsFromStore = computed(() => {
  const fromGroups = (store.groups || []).map((g: any) =>
    typeof g === 'string' ? g : (g.name ?? g.group ?? g.title),
  )
  const fromCategories = (store.categories || []).map((c: any) => c.group)
  const fromProducts = (store.products || []).map((p: any) => p.group)
  return [...fromGroups, ...fromCategories, ...fromProducts].filter(Boolean)
})

const menuGroups = computed(() => {
  const unique = Array.from(new Set(groupsFromStore.value.map((g) => String(g).trim()))).filter(
    (g) => g.length > 0,
  )
  return ['All', ...unique]
})

const colors = ['#F2FCE4', '#FFFCEB', '#ECFFEC', '#FEEFEA', '#FFF3EB', '#FFF3FF']

const uiCategories = computed(() => {
  const list =
    selectedGroup.value === 'All'
      ? store.categories
      : store.categories.filter((c: any) => norm(c.group) === norm(selectedGroup.value))

  return list.map((c: any, index: number) => ({
    id: c.id,
    categoryName: c.name ?? c.categoryName,
    num: c.total ?? c.num ?? c.count ?? 0,
    image: c.icon ?? c.image ?? c.image_url,
    bgColor: c.bgColor ?? colors[index % colors.length],
  }))
})

const popularProductsByGroup = computed(() => {
  const popular = store.getPopularProducts
  if (selectedGroup.value === 'All') return popular
  return popular.filter((p: any) => norm(p.group) === norm(selectedGroup.value))
})

const banners = [
  {
    title: 'Everyday Fresh & Clean with Our Products',
    bgColor: '#F0E8D5',
    bannerImage: '/images/banner/onion.jpg',
    ButtonbgColor: '#3BB77E',
  },
  {
    title: 'Make your Breakfast Healthy and Easy',
    bgColor: '#F3E8E8',
    bannerImage: '/images/banner/juice.png',
    ButtonbgColor: '#3BB77E',
  },
  {
    title: 'The best Organic Products Online',
    bgColor: '#E7EAF3',
    bannerImage: '/images/banner/basketofVegetables.jpg',
    ButtonbgColor: '#FDC040',
  },
]
</script>

<style scoped>
.full_display {
  /* background-color: #111; */
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 14px 0;
  font-family:
    system-ui,
    -apple-system,
    Segoe UI,
    Roboto,
    Arial,
    sans-serif;
}

.section {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 14px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 10px 0 12px;
}

.title {
  font-size: 18px;
  font-weight: 700;
  margin: 0;
}

.menu {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.pill {
  border: 1px solid #eee;
  background: #fff;
  padding: 7px 10px;
  border-radius: 999px;
  font-size: 12px;
  cursor: pointer;
}

.pill.active {
  border-color: #111;
}

.category-display {
  width: 100%;
  display: flex;
  justify-content: flex-start;
  gap: 14px;
  overflow-x: auto;
  padding-bottom: 6px;
}

.banner_display {
  width: 100%;
  max-width: 1200px;
  margin: 26px auto 0;
  padding: 0 14px;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}

@media (max-width: 1100px) {
  .product-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 650px) {
  .product-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.status {
  padding: 12px;
  background: #f6f6f6;
  border-radius: 10px;
  margin: 12px auto;
  width: min(800px, 95%);
  text-align: center;
}

.status.error {
  background: #ffe9e9;
}
</style>
