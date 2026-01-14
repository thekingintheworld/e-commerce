<template>
  <section class="hero">
    <div class="left">
      <h1>Don’t miss amazing<br />grocery deals</h1>
      <p>Sign up for the daily newsletter</p>

      <div class="subRow">
        <input class="email" placeholder="Your email address" />
        <button class="subBtn" type="button">Subscribe</button>
      </div>
    </div>

    <div class="right">
      <img class="img" src="/images/banner/basketofVegetables.jpg" />
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
.hero {
  background: #f9f1dc;
  border-radius: 18px;
  padding: 26px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
}
.left h1 {
  margin: 0;
  font-size: 36px;
  line-height: 1.05;
  color: #1f334a;
}
.left p {
  margin: 10px 0 18px;
  color: #6b7b8f;
}
.subRow {
  display: flex;
  gap: 10px;
  align-items: center;
  max-width: 420px;
}
.email {
  flex: 1;
  border: none;
  outline: none;
  height: 40px;
  padding: 0 14px;
  border-radius: 999px;
  background: #fff;
  font-size: 12px;
}
.subBtn {
  border: none;
  background: #3bb77e;
  color: #fff;
  height: 40px;
  padding: 0 16px;
  border-radius: 999px;
  cursor: pointer;
  font-size: 12px;
}
.right {
  width: 48%;
  display: flex;
  justify-content: flex-end;
}
.img {
  width: 100%;
  max-width: 480px;
  border-radius: 14px;
  object-fit: cover;
}
@media (max-width: 800px) {
  .hero {
    flex-direction: column;
  }
  .right {
    width: 100%;
  }
  .left h1 {
    font-size: 28px;
  }
}
</style>
