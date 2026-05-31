<script setup>
const msg = 'Hello World'
import http from '@/utils/http'
import { onMounted } from 'vue'
onMounted(() => {
  http.get('home/category/head').then((res) => {
    console.log(res)
  })
})
</script>

<template>
  <div>{{ msg }}</div>
  <div>hello vue</div>
  <el-button type="primary">Primary Button</el-button>
</template>

<style scoped></style>
