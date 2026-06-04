import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useUserStore } from './UserStore'
import { insertCart, getCartList, deleteCart } from '@/apis/cart'

export const useCartStore = defineStore(
  'cart',
  () => {
    const cartList = ref([])
    const userStore = useUserStore()
    const updateCart = async () => {
      const res = await getCartList()
      cartList.value = res.result
    }
    const Login = computed(() => userStore.userInfo.token)
    const addCart = async (cart) => {
      if (Login.value) {
        await insertCart(cart.skuId, cart.count)
        await updateCart()
      } else {
        const item = cartList.value.find((item) => item.skuId === cart.skuId)
        if (item) {
          item.count += cart.count
        } else {
          cartList.value.push(cart)
        }
      }
    }
    const delCart = async (id) => {
      if (Login.value) {
        await deleteCart([id])
        await updateCart()
      } else {
        const index = cartList.value.findIndex((item) => item.skuId === id)
        cartList.value.splice(index, 1)
      }
    }
    // 计算所有商品的总数量和总金额
    const allCount = computed(() => {
      return cartList.value.reduce((pre, cur) => pre + cur.count, 0)
    })
    const allPrice = computed(() => {
      return cartList.value.reduce((pre, cur) => pre + cur.count * cur.price, 0)
    })
    // 计算选中的商品
    const selcart = computed(() => cartList.value.filter((item) => item.selected))
    // 计算所有商品的总数量和总金额
    const selCount = computed(() => {
      return selcart.value.reduce((pre, cur) => pre + cur.count, 0)
    })
    const selPrice = computed(() => {
      return selcart.value.reduce((pre, cur) => pre + cur.count * cur.price, 0)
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
      selCount,
      selPrice,
      allCount,
      allPrice,
      singleCheck,
      isAll,
      allCheck,
      selcart,
    }
  },
  {
    persist: true,
  },
)
