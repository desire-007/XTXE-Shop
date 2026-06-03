import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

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
    const delCart = (id) => {
      const index = cartList.value.findIndex((item) => item.skuId === id)
      cartList.value.splice(index, 1)
    }

    const allCount = computed(() => {
      return cartList.value.reduce((pre, cur) => pre + cur.count, 0)
    })
    const allPrice = computed(() => {
      return cartList.value.reduce((pre, cur) => pre + cur.count * cur.price, 0)
    })
    return {
      cartList,
      addCart,
      delCart,
      allCount,
      allPrice,
    }
  },
  {
    persist: true,
  },
)
