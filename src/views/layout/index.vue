<script setup>
import LayoutHeader from './components/LayoutHeader.vue'
import LayoutNav from './components/LayoutNav.vue'
import LayoutFooter from './components/LayoutFooter.vue'
import LayoutFixed from './components/LayoutFixed.vue'
import { onMounted } from 'vue'
import { useCategoryStore } from '@/stores/CategoryStore.js'
const categoryStore = useCategoryStore()

onMounted(() => {
  categoryStore.getCategoryList()
})
</script>

<template>
  <layout-header></layout-header>
  <layout-fixed></layout-fixed>
  <layout-nav></layout-nav>
  <router-view></router-view>
  <layout-footer></layout-footer>
</template>

<style lang="scss" scoped></style>
