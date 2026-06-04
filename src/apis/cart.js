import request from '@/utils/http'

export const insertCart = (skuId, count) => request.post('/member/cart', { skuId, count })

export const getCartList = () => request.get('/member/cart')
