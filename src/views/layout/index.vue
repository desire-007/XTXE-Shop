<script setup>
import LayoutHeader from './components/layoutHeader.vue'
import LayoutNav from './components/layoutNav.vue'
import LayoutFooter from './components/layoutFooter.vue'
</script>

<template>
  <layout-header></layout-header>
  <layout-nav></layout-nav>
  <router-view></router-view>
  <layout-footer></layout-footer>
</template>

<style lang="scss" scoped></style>
