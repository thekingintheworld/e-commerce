<template>
  <div class="wrap">
    <div class="inner">
      <h1 class="title">{{ title }}</h1>

      <div class="crumb">
        <span class="home">Home</span>
        <span class="sep">›</span>
        <span class="mid">{{ mid }}</span>
        <span class="sep">›</span>
        <span class="last">{{ title }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  mid?: string
}>()
</script>

<style scoped>
.wrap {
  width: 100%;
  background: #dff7ee;
  border-radius: 16px;
  padding: 26px;
  position: relative;
  overflow: hidden;
}
.wrap::after {
  content: '';
  position: absolute;
  right: -120px;
  top: -120px;
  width: 420px;
  height: 420px;
  border-radius: 999px;
  background: rgba(59, 183, 126, 0.08);
}
.inner {
  position: relative;
  z-index: 1;
}
.title {
  margin: 0;
  font-size: 44px;
  font-weight: 900;
  color: #253d4e;
  letter-spacing: -0.5px;
}
.crumb {
  margin-top: 10px;
  font-size: 13px;
  color: #7b8aa0;
  display: flex;
  gap: 10px;
  align-items: center;
}
.home {
  color: #3bb77e;
  font-weight: 700;
}
.sep {
  color: #a7b4c5;
}
.mid {
  color: #4f5d73;
}
.last {
  color: #3bb77e;
  font-weight: 800;
}
@media (max-width: 650px) {
  .title {
    font-size: 32px;
  }
}
</style>
