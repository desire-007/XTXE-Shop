<script setup>
import HomeBanner from './components/homeBanner.vue'
import HomeCategory from './components/homeCategory.vue'
import HomeHot from './components/homeHot.vue'
import HomeNew from './components/homeNew.vue'
import HomeProduct from './components/homeProduct.vue'
</script>

<template>
  <HomeCategory></HomeCategory>
  <HomeBanner></HomeBanner>
  <HomeHot></HomeHot>
  <HomeNew></HomeNew>
  <HomeProduct></HomeProduct>
  <div class="home">我是主页面</div>
</template>

<style scoped>
.home {
  height: 100vh;
  background-color: #f5f5f5;
}
</style>
