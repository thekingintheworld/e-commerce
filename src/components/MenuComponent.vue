<script setup lang="ts">
defineProps<{
  items: string[]
  active: string
}>()

const emit = defineEmits<{
  (e: 'change', value: string): void
}>()
</script>

<template>
  <div class="menu">
    <button
      v-for="item in items"
      :key="item"
      class="pill"
      :class="{ active: item === active }"
      @click="emit('change', item)"
    >
      {{ item }}
    </button>
  </div>
</template>

<style scoped>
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
</style>
