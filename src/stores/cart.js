import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCartStore = defineStore(
  'cart',
  () => {
    const cartList = ref([])
    const addCart = (cart) => {
      const item = cartList.value.find((item) => item.skuId === cart.skuId)
      if (item) {
        item.count += cart.count
      } else {
        cartList.value.push(cart)
      }
    }
    return {
      cartList,
      addCart,
    }
  },
  {
    persist: true,
  },
)
