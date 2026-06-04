import request from '@/utils/http'
// 获取支付信息
export const pay = (id) => request.get(`/member/order/pay/${id}`)
// 提交订单
export const submitOrder = (data) => {
  return request({
    url: '/member/order',
    method: 'POST',
    data,
  })
}
