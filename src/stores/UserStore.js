import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login } from '@/apis/user'
import { useCartStore } from '@/stores/CartStore'
import { mergeCart } from '@/apis/cart'
export const useUserStore = defineStore(
  'user',
  () => {
    const userInfo = ref({})
    const cartStore = useCartStore()
    const getUserInfo = async ({ account, password }) => {
      const res = await login({ account, password })
      userInfo.value = res.result
      // 合并购物车商品
      await mergeCart(
        cartStore.cartList.map((item) => {
          return {
            skuId: item.skuId,
            selected: item.selected,
            count: item.count,
          }
        }),
      )
    }
    const clearUserInfo = () => {
      userInfo.value = {}
      cartStore.clearCart()
    }
    return {
      userInfo,
      getUserInfo,
      clearUserInfo,
    }
  },
  {
    persist: true,
  },
)
