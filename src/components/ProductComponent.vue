<template>
  <div class="card">
    <div v-if="badgeText" class="badge" :class="badgeClass">{{ badgeText }}</div>

    <div class="imgWrap">
      <img :src="product.image" alt="" />
    </div>

    <div class="meta">
      <div class="brand">{{ product.brand || 'Hodo Foods' }}</div>

      <div class="name">{{ product.name }}</div>

      <div class="ratingRow">
        <div class="stars">
          <span v-for="n in 5" :key="n" class="star" :class="{ on: n <= roundedRating }">★</span>
        </div>
        <div class="ratingText">({{ product.rating || 0 }})</div>
      </div>

      <div class="weight">{{ product.weight || '500 gram' }}</div>

      <div class="bottomRow">
        <div class="priceRow">
          <div class="price">${{ finalPrice.toFixed(2) }}</div>
          <div v-if="hasDiscount" class="old">${{ Number(product.price).toFixed(2) }}</div>
        </div>

        <button class="addBtn" type="button">Add <span class="plus">+</span></button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ product: any }>()

const hasDiscount = computed(() => Number(props.product.promotionAsPercentage || 0) > 0)

const finalPrice = computed(() => {
  const price = Number(props.product.price || 0)
  const promo = Number(props.product.promotionAsPercentage || 0)
  if (!promo) return price
  return price - price * (promo / 100)
})

const roundedRating = computed(() => {
  const r = Number(props.product.rating || 0)
  return Math.max(0, Math.min(5, Math.round(r)))
})

const badgeText = computed(() => {
  const promo = Number(props.product.promotionAsPercentage || 0)
  if (promo >= 15) return `-${promo}%`
  if (promo > 0) return 'Sale'
  if (Number(props.product.countSold || 0) >= 20) return 'Hot'
  return ''
})

const badgeClass = computed(() => {
  const promo = Number(props.product.promotionAsPercentage || 0)
  if (promo >= 15) return 'green'
  if (promo > 0) return 'yellow'
  if (Number(props.product.countSold || 0) >= 20) return 'red'
  return 'yellow'
})
</script>

<style scoped>
.card {
  border: 1px solid #eee;
  background: #fff;
  border-radius: 14px;
  padding: 12px;
  position: relative;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.02);
}

.badge {
  position: absolute;
  top: 12px;
  left: 12px;
  font-size: 11px;
  padding: 4px 8px;
  border-radius: 7px;
  color: #fff;
}

.badge.green {
  background: #3bb77e;
}
.badge.yellow {
  background: #f5c542;
}
.badge.red {
  background: #ff5a5a;
}

.imgWrap {
  width: 100%;
  height: 150px;
  display: flex;
  align-items: center;
  justify-content: center;
}

img {
  width: 100%;
  height: 140px;
  object-fit: contain;
}

.meta {
  margin-top: 6px;
}

.brand {
  font-size: 11px;
  color: #888;
  margin-bottom: 6px;
}

.name {
  font-size: 12px;
  color: #222;
  line-height: 1.35;
  min-height: 34px;
  margin-bottom: 8px;
}

.ratingRow {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
}

.stars {
  display: flex;
  gap: 1px;
  line-height: 1;
}

.star {
  font-size: 12px;
  color: #ddd;
}

.star.on {
  color: #f5b301;
}

.ratingText {
  font-size: 11px;
  color: #777;
}

.weight {
  font-size: 11px;
  color: #888;
  margin-bottom: 10px;
}

.bottomRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.priceRow {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.price {
  font-weight: 800;
  color: #3bb77e;
  font-size: 14px;
}

.old {
  font-size: 11px;
  color: #9a9a9a;
  text-decoration: line-through;
}

.addBtn {
  border: none;
  background: #e8f8f0;
  color: #3bb77e;
  font-weight: 700;
  font-size: 12px;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.plus {
  font-weight: 900;
}
</style>
