<script setup>
import HomeBanner from './components/homeBanner.vue'
import HomeCategory from './components/homeCategory.vue'
import HomeHot from './components/homeHot.vue'
import HomeNew from './components/homeNew.vue'
import HomeProduct from './components/homeProduct.vue'
</script>

<template>
  <div class="container">
    <HomeCategory />
    <HomeBanner />
  </div>
  <HomeNew />
  <HomeHot />
  <HomeProduct />
  <div class="home">我是主页面</div>
</template>

<style scoped></style>
