<template>
  <header class="top">
    <div class="topRow">
      <div class="brand">
        <div class="logo">Melon</div>
        <div class="sub">MART & GROCERY</div>
      </div>

      <SearchBox />

      <div class="icons">
        <div class="iconItem">Account</div>
        <div class="iconItem">Compare</div>
        <div class="iconItem">Wishlist</div>
        <div class="iconItem">Cart</div>
      </div>
    </div>

    <div class="navRow">
      <button class="browse" type="button">Browse All Categories</button>

      <nav class="nav">
        <MenuItem label="Hot Deals" />
        <MenuItem label="Home" to="/" />
        <MenuItem label="Food" />
        <MenuItem label="Vegetables" />
        <MenuItem label="Drink" />
        <MenuItem label="Cookies" />
        <MenuItem label="Meat & Seafood" />
        <MenuItem label="Bakery" />
      </nav>

      <div class="support">
        <div class="phone">099 777 888</div>
        <div class="help">24/7 Support Center</div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import SearchBox from './SearchBox.vue'
import MenuItem from './MenuItem.vue'
</script>

<style scoped>
.top {
  border-bottom: 1px solid #eee;
  background: #fff;
}
.topRow {
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px;
  display: flex;
  align-items: center;
  gap: 16px;
}
.brand {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.logo {
  font-weight: 900;
  font-size: 22px;
  color: #3bb77e;
}
.sub {
  font-size: 10px;
  color: #777;
}
.icons {
  margin-left: auto;
  display: flex;
  gap: 12px;
  font-size: 12px;
  color: #444;
}
.iconItem {
  cursor: pointer;
}
.navRow {
  max-width: 1200px;
  margin: 0 auto;
  padding: 10px 14px;
  display: flex;
  align-items: center;
  gap: 14px;
}
.browse {
  border: none;
  background: #3bb77e;
  color: #fff;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 12px;
  cursor: pointer;
}
.nav {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.support {
  margin-left: auto;
  text-align: right;
}
.phone {
  font-weight: 800;
  color: #3bb77e;
}
.help {
  font-size: 11px;
  color: #777;
}
@media (max-width: 650px) {
  .topRow {
    flex-direction: column;
    align-items: stretch;
  }
  .icons {
    margin-left: 0;
    justify-content: space-between;
  }
}
</style>
