<template>
  <div class="wrap">
    <div class="main">
      <img :src="currentProduct.image" alt="" />
      <div class="zoom">🔍</div>
    </div>

    <div class="thumbRow">
      <button class="nav" type="button" @click="prev">‹</button>

      <div class="strip">
        <button
          v-for="p in products"
          :key="p.id"
          type="button"
          class="thumb"
          :class="{ active: p.id === currentProduct.id }"
          @click="$emit('select', p.id)"
        >
          <img :src="p.image" alt="" />
        </button>
      </div>

      <button class="nav" type="button" @click="next">›</button>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  currentProduct: any
  products: any[]
}>()

const emit = defineEmits<{
  (e: 'select', id: number): void
}>()

const prev = () => {
  const idx = props.products.findIndex((x: any) => Number(x.id) === Number(props.currentProduct.id))
  const nextIdx = idx <= 0 ? props.products.length - 1 : idx - 1
  const id = props.products[nextIdx]?.id
  if (id != null) emit('select', Number(id))
}

const next = () => {
  const idx = props.products.findIndex((x: any) => Number(x.id) === Number(props.currentProduct.id))
  const nextIdx = idx >= props.products.length - 1 ? 0 : idx + 1
  const id = props.products[nextIdx]?.id
  if (id != null) emit('select', Number(id))
}
</script>

<style scoped>
.wrap {
  width: 100%;
}

.main {
  width: 100%;
  height: 420px;
  border-radius: 14px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.main img {
  width: 92%;
  height: 92%;
  object-fit: contain;
}

.zoom {
  position: absolute;
  right: 18px;
  top: 18px;
  width: 34px;
  height: 34px;
  border-radius: 999px;
  border: 1px solid #e9eef5;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #7b8aa0;
  background: #fff;
}

.thumbRow {
  margin-top: 14px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.nav {
  border: none;
  background: #3bb77e;
  color: #fff;
  width: 34px;
  height: 34px;
  border-radius: 999px;
  cursor: pointer;
}

.strip {
  display: flex;
  gap: 12px;
  overflow: auto;
  padding: 6px 2px;
}

.thumb {
  border: 1px solid #e9eef5;
  background: #fff;
  border-radius: 14px;
  width: 70px;
  height: 70px;
  padding: 8px;
  cursor: pointer;
  flex: 0 0 auto;
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.thumb.active {
  border-color: #3bb77e;
}
</style>
