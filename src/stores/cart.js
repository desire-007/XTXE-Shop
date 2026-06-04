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
    // 计算所有商品的总数量和总金额
    const allCount = computed(() => {
      return cartList.value.reduce((pre, cur) => pre + cur.count, 0)
    })
    const allPrice = computed(() => {
      return cartList.value.reduce((pre, cur) => pre + cur.count * cur.price, 0)
    })

    // 绑定所有商品的选中状态
    const singleCheck = (i, selected) => {
      cartList.value.find((item) => item.skuId === i.skuId).selected = selected
    }

    const isAll = computed(() => cartList.value.every((item) => item.selected))
    const allCheck = (selected) => cartList.value.forEach((item) => (item.selected = selected))

    return {
      cartList,
      addCart,
      delCart,
      allCount,
      allPrice,
      singleCheck,
      isAll,
      allCheck,
    }
  },
  {
    persist: true,
  },
)
