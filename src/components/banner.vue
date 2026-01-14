<template>
  <div class="banner" :style="{ backgroundColor: bgColor }">
    <div class="text">
      <h3>{{ title }}</h3>
      <button :style="{ backgroundColor: ButtonbgColor }">Shop Now</button>
    </div>
    <img :src="bgImage" />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  bgColor: string
  bgImage: string
  ButtonbgColor: string
}>()
</script>

<style scoped>
.banner {
  flex: 1;
  display: flex;
  justify-content: space-between;
  padding: 24px;
  border-radius: 16px;
  align-items: center;
}
h3 {
  color: black;
  font-weight: bold;
}
img {
  width: 140px;
}

button {
  border: none;
  color: #fff;
  padding: 8px 14px;
  border-radius: 6px;
  margin-top: 12px;
}
</style>
