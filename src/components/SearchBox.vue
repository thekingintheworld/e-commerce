<template>
  <div class="search">
    <select class="select">
      <option>All Categories</option>
      <option>Fruits</option>
      <option>Vegetables</option>
    </select>
    <input class="input" placeholder="Search for items" />
    <button class="btn" type="button">🔍</button>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.search {
  flex: 1;
  display: flex;
  align-items: center;
  border: 1px solid #e8e8e8;
  border-radius: 10px;
  overflow: hidden;
  height: 42px;
  max-width: 520px;
}
.select {
  border: none;
  outline: none;
  padding: 0 10px;
  height: 42px;
  font-size: 12px;
  background: #fff;
}
.input {
  flex: 1;
  border: none;
  outline: none;
  padding: 0 10px;
  height: 42px;
  font-size: 12px;
}
.btn {
  border: none;
  background: #fff;
  height: 42px;
  padding: 0 12px;
  cursor: pointer;
  color: #666;
}
</style>
