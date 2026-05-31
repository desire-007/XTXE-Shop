<script setup>
import LayoutHeader from './components/layoutHeader.vue'
import LayoutNav from './components/layoutNav.vue'
import LayoutFooter from './components/layoutFooter.vue'
import LayoutFixed from './components/layoutFixed.vue'
import { onMounted } from 'vue'
import { useCategoryStore } from '@/stores/category'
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
