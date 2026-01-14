<template>
  <div class="page">
    <TopHeader />
    <BreadcrumbBar mid="Vegetables & tubers" :last="product?.name || 'Product'" />

    <div class="container">
      <div v-if="product" class="detailGrid">
        <div class="imageBox">
          <ProductImage :currentProduct="product" :products="thumbProducts" @select="goProduct" />
        </div>

        <div class="detailBox">
          <ProductDetail :product="product" />
        </div>
      </div>

      <div v-else class="empty">Product not found</div>

      <div class="tabs">
        <div class="tab active">Description</div>
        <div class="tab">Additional info</div>
        <div class="tab">Reviews (3)</div>
      </div>

      <div class="tabBody">
        <p>
          Uninhibited carnally hired played in whimpered dear gorilla koala depending and much yikes
          off far quetzal goodness and from for grimaced goodness unaccountably and meadowlark near
          unblushingly crucial scallop tightly neurotic hungrily some and dear furiously this apart.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '../stores/product'

import TopHeader from '../components/TopHeader.vue'
import BreadcrumbBar from '../components/BreadcrumbBar.vue'
import ProductImage from '../components/ProductImage.vue'
import ProductDetail from '../components/ProductDetail.vue'

const route = useRoute()
const router = useRouter()
const store = useProductStore()

onMounted(() => {
  if (!store.products.length) store.fetchAll()
})

const productId = computed(() => Number(route.params.productId))

const product = computed(() => store.products.find((p: any) => Number(p.id) === productId.value))

// thumbnails are products (not just images) so clicking can change route/product detail
const thumbProducts = computed(() => {
  const list = store.products.filter((p: any) => p.image).slice(0, 8)
  if (product.value && product.value.image) {
    const exists = list.some((x: any) => Number(x.id) === Number(product.value.id))
    if (!exists) return [product.value, ...list].slice(0, 8)
  }
  return list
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

.detailGrid {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 18px;
  align-items: start;
  margin-top: 6px;
}

.imageBox {
  border: 1px solid #e9eef5;
  border-radius: 18px;
  background: #fff;
  padding: 16px;
}

.detailBox {
  border: 1px solid #e9eef5;
  border-radius: 18px;
  background: #fff;
  padding: 16px;
}

.empty {
  padding: 30px;
  text-align: center;
  color: #777;
  border: 1px solid #eee;
  border-radius: 14px;
  margin-top: 20px;
}

.tabs {
  margin-top: 22px;
  border: 1px solid #e9eef5;
  border-radius: 14px;
  display: flex;
  gap: 6px;
  padding: 10px;
  width: fit-content;
  background: #fff;
}

.tab {
  font-size: 12px;
  padding: 8px 12px;
  border-radius: 999px;
  color: #7b8aa0;
  cursor: pointer;
}

.tab.active {
  background: #e8f8f0;
  color: #3bb77e;
  font-weight: 700;
}

.tabBody {
  margin-top: 12px;
  border: 1px solid #e9eef5;
  border-radius: 14px;
  padding: 16px;
  color: #7b8aa0;
  font-size: 12px;
  line-height: 1.7;
  background: #fff;
}

@media (max-width: 900px) {
  .detailGrid {
    grid-template-columns: 1fr;
  }
}
</style>
