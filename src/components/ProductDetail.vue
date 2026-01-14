<template>
  <div class="box">
    <div class="stock">In Stock</div>
    <h1 class="title">{{ product.name }}</h1>

    <div class="priceRow">
      <div class="price">$ {{ finalPrice }}</div>
      <div class="old" v-if="hasDiscount">$ {{ Number(product.price).toFixed(2) }}</div>
    </div>

    <p class="desc">
      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam rem officia, corrupti
      reiciendis minima nisi modi, quasi.
    </p>

    <div class="actions">
      <div class="qty_container qty">
        <button class="ope" type="button" @click="dec">-</button>
        <span class="qty_color">{{ qty }}</span>
        <button class="ope" type="button" @click="inc">+</button>
      </div>

      <button class="add" type="button">Add To Cart</button>
      <button class="icon" type="button">♡</button>
      <button class="icon" type="button">⇄</button>
    </div>

    <div class="meta">
      <div><b>Vendor:</b> NestMart</div>
      <div><b>SKU:</b> FWM15VKT</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{ product: any }>()
const qty = ref(1)

const hasDiscount = computed(() => Number(props.product.promotionAsPercentage || 0) > 0)

const finalPrice = computed(() => {
  const price = Number(props.product.price || 0)
  const promo = Number(props.product.promotionAsPercentage || 0)
  if (!promo) return price.toFixed(2)
  return (price - price * (promo / 100)).toFixed(2)
})

const inc = () => (qty.value += 1)
const dec = () => (qty.value = Math.max(1, qty.value - 1))
</script>

<style scoped>
.box {
  border: 1px solid #eee;
  border-radius: 14px;
  padding: 18px;
}
.stock {
  display: inline-block;
  background: #e8f8f0;
  color: #3bb77e;
  font-size: 11px;
  padding: 6px 10px;
  border-radius: 999px;
  font-weight: 700;
}
.ope {
  font-weight: bolder;
  font-size: large;
}
.title {
  margin: 10px 0 10px;
  font-size: 22px;
  color: #1f334a;
}
.priceRow {
  display: flex;
  align-items: baseline;
  gap: 16px;
  margin-bottom: 12px;
}
.price {
  font-size: 28px;
  font-weight: 900;
  color: #3bb77e;
}
.old {
  font-size: 16px;
  color: #999;
  text-decoration: line-through;
}
.desc {
  color: #6b7b8f;
  font-size: 12px;
  line-height: 1.6;
}
.actions {
  margin-top: 16px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;
}
.qty {
  display: flex;
  align-items: center;
  border: 1px solid #eee;
  border-radius: 10px;
  overflow: hidden;
}
.qty button {
  border: none;
  background: #fff;
  width: 34px;
  height: 34px;
  cursor: pointer;
}

.qty span {
  width: 40px;
  text-align: center;
  font-weight: 800;
}
.add {
  border: none;
  background: #3bb77e;
  color: #fff;
  padding: 10px 14px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 12px;
}
.icon {
  border: 1px solid #eee;
  background: #fff;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  cursor: pointer;
  color: #444;
}
.meta {
  margin-top: 16px;
  font-size: 12px;
  color: #555;
  display: grid;
  gap: 6px;
}
.qty_color {
  color: black;
}
</style>
