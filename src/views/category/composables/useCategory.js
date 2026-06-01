import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getCategory } from '@/apis/category'

export function useCategory() {
  const route = useRoute()
  const categoryList = ref({})
  const getCategoryDate = async () => {
    const res = await getCategory(route.params.id)
    categoryList.value = res.result
    // console.log(categoryList.value)
  }
  watch(
    () => route.params.id,
    () => {
      getCategoryDate()
    },
    { immediate: true },
  )
  return {
    categoryList,
  }
}
