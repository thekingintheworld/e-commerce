<template>
  <div class="bar">
    <div class="inner">
      <span class="home" @click="$router.push('/')">Home</span>
      <span class="sep">›</span>
      <span class="muted">{{ mid }}</span>
      <span class="sep">›</span>
      <span class="active">{{ last }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ mid: string; last: string }>()
</script>

<style scoped>
.bar {
  background: #fff;
}
.inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 14px;
  font-size: 12px;
  color: #7b8aa0;
  display: flex;
  gap: 8px;
  align-items: center;
}
.home {
  color: #3bb77e;
  cursor: pointer;
  font-weight: 700;
}
.sep {
  color: #c7d0dd;
}
.muted {
  color: #7b8aa0;
}
.active {
  color: #3bb77e;
  font-weight: 700;
}
</style>
