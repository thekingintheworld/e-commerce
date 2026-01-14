<template>
  <div class="card" :style="{ backgroundColor: bgColor }">
    <img :src="image" />
    <h4>{{ categoryName }}</h4>
    <p>{{ num }} items</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  image: string
  categoryName: string
  num: number
  bgColor: string
}>()
</script>

<style scoped>
.card {
  min-width: 120px;
  padding: 16px;
  border-radius: 12px;
  text-align: center;
}

img {
  width: 50px;
  height: 50px;
  object-fit: contain;
}

h4 {
  font-size: 14px;
  margin: 8px 0 4px;
  color: black;
}

p {
  font-size: 12px;
  color: #777;
}
</style>
