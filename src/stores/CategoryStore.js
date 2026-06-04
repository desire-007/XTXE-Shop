import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCategory } from '@/apis/layout'

export const useCategoryStore = defineStore('category', () => {
  // 分类列表
  const categoryList = ref([])
  // 获取分类列表
  const getCategoryList = async () => {
    const res = await getCategory()
    categoryList.value = res.result
  }
  return {
    categoryList,
    getCategoryList,
  }
})
