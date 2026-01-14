<template>
  <div class="page">
    <header class="top">
      <div class="topRow">
        <div class="brand">
          <div class="logo">Melon</div>
          <div class="sub">MART & GROCERY</div>
        </div>

        <SearchBox />

        <div class="icons">
          <div class="iconItem">Account</div>
          <div class="iconItem">Compare</div>
          <div class="iconItem">Wishlist</div>
          <div class="iconItem">Cart</div>
        </div>
      </div>

      <div class="navRow">
        <button class="browse" type="button">Browse All Categories</button>

        <nav class="nav">
          <MenuItem label="Hot Deals" />
          <MenuItem label="Home" to="/" />
          <MenuItem label="Food" />
          <MenuItem label="Vegetables" />
          <MenuItem label="Drink" />
          <MenuItem label="Cookies" />
          <MenuItem label="Meat & Seafood" />
          <MenuItem label="Bakery" />
        </nav>

        <div class="support">
          <div class="phone">1900 - 8888</div>
          <div class="help">24/7 Support Center</div>
        </div>
      </div>
    </header>

    <main class="main">
      <ShowCase />

      <section class="section">
        <div class="sectionHead">
          <h2 class="head_title">Featured Categories</h2>
          <div class="miniMenu">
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

        <div class="catRow">
          <Category
            v-for="c in uiCategories"
            :key="c.id"
            :image="c.image"
            :categoryName="c.categoryName"
            :num="c.num"
            :bgColor="c.bgColor || '#F2FCE4'"
            @click="goCategory(c.id)"
          />
        </div>
      </section>

      <section class="bannerRow">
        <Banner
          v-for="b in banners"
          :key="b.title"
          :title="b.title"
          :bgColor="b.bgColor"
          :bgImage="b.bannerImage"
          :ButtonbgColor="b.ButtonbgColor"
        />
      </section>

      <section class="section">
        <div class="sectionHead">
          <h2 class="head_title">Popular Products</h2>

          <div class="miniMenu">
            <button
              v-for="g in menuGroups"
              :key="g + '-p'"
              class="pill"
              :class="{ active: g === selectedGroup }"
              @click="selectedGroup = g"
              type="button"
            >
              {{ g }}
            </button>
          </div>
        </div>

        <div class="grid">
          <ProductComponent
            v-for="p in popularProductsByGroup"
            :key="p.id"
            :product="p"
            @click="goProduct(p.id)"
          />
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../stores/product'

import SearchBox from '../components/SearchBox.vue'
import MenuItem from '../components/MenuItem.vue'
import ShowCase from '../components/ShowCase.vue'

import Category from '../components/category.vue'
import Banner from '../components/banner.vue'
import ProductComponent from '../components/ProductComponent.vue'

const router = useRouter()
const store = useProductStore()
const selectedGroup = ref('All')

onMounted(() => {
  store.fetchAll()
})

const norm = (v: any) =>
  String(v ?? '')
    .trim()
    .toLowerCase()

const menuGroups = computed(() => {
  const fromGroups = (store.groups || []).map((g: any) => (typeof g === 'string' ? g : g.name))
  const fromCategories = (store.categories || []).map((c: any) => c.group)
  const fromProducts = (store.products || []).map((p: any) => p.group)
  const all = [...fromGroups, ...fromCategories, ...fromProducts]
    .filter(Boolean)
    .map((x) => String(x).trim())
  return ['All', ...Array.from(new Set(all))]
})

const colors = ['#F2FCE4', '#FFFCEB', '#ECFFEC', '#FEEFEA', '#FFF3EB', '#FFF3FF']

const uiCategories = computed(() => {
  const list =
    selectedGroup.value === 'All'
      ? store.categories
      : store.categories.filter((c: any) => norm(c.group) === norm(selectedGroup.value))

  return list.map((c: any, i: number) => ({
    id: c.id,
    categoryName: c.name,
    num: c.total ?? 0,
    image: c.icon,
    bgColor: colors[i % colors.length],
  }))
})

const popularProductsByGroup = computed(() => {
  const popular = store.getPopularProducts
  if (selectedGroup.value === 'All') return popular
  return popular.filter((p: any) => norm(p.group) === norm(selectedGroup.value))
})

const goCategory = (id: number) => {
  router.push({ name: 'category', params: { categoryId: id } })
}

const goProduct = (id: number) => {
  router.push({ name: 'product', params: { productId: id } })
}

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
.page {
  min-height: 100vh;
  background: #fff;
  font-family:
    system-ui,
    -apple-system,
    Segoe UI,
    Roboto,
    Arial,
    sans-serif;
}
.top {
  border-bottom: 1px solid #eee;
}
.topRow {
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px;
  display: flex;
  align-items: center;
  gap: 16px;
}
.brand {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.logo {
  font-weight: 900;
  font-size: 22px;
  color: #3bb77e;
}
.sub {
  font-size: 10px;
  color: #777;
}
.icons {
  margin-left: auto;
  display: flex;
  gap: 12px;
  font-size: 12px;
  color: #444;
}
.iconItem {
  cursor: pointer;
}
.navRow {
  max-width: 1200px;
  margin: 0 auto;
  padding: 10px 14px;
  display: flex;
  align-items: center;
  gap: 14px;
}
.browse {
  border: none;
  background: #3bb77e;
  color: #fff;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 12px;
  cursor: pointer;
}
.nav {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.support {
  margin-left: auto;
  text-align: right;
}
.phone {
  font-weight: 800;
  color: #3bb77e;
}
.help {
  font-size: 11px;
  color: #777;
}
.main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 18px 14px 40px;
}
.section {
  margin-top: 22px;
}
.sectionHead {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}
.sectionHead h2 {
  margin: 0;
  font-size: 18px;
}
.miniMenu {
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
.catRow {
  display: flex;
  gap: 14px;
  overflow-x: auto;
  padding-bottom: 6px;
}
.bannerRow {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 18px;
}
.grid {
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
  .topRow {
    flex-direction: column;
    align-items: stretch;
  }
  .icons {
    margin-left: 0;
    justify-content: space-between;
  }
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
.head_title {
  color: rgb(0, 0, 0);
  font-weight: bold;
}
</style>
