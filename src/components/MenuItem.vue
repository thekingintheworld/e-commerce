<template>
  <RouterLink v-if="to" :to="to" class="item">{{ label }}</RouterLink>
  <div v-else class="item">{{ label }}</div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
defineProps<{ label: string; to?: string }>()
</script>

<style scoped>
.item {
  font-size: 12px;
  color: #333;
  cursor: pointer;
  text-decoration: none;
  padding: 8px 8px;
  border-radius: 8px;
}
.item:hover {
  background: #f6f6f6;
}
</style>
