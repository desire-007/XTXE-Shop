import request from '@/utils/http'

// 获取订单信息
export const getCheckoutInfo = () => request.get('/member/order/pre')
// 添加地址
export const insertAddress = (address) => request.post('/member/address', address)
