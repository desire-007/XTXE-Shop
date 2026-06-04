import request from '@/utils/http'
// 获取支付信息
export const getPayInfo = (id) => request.get(`/member/order/${id}`)
// 提交订单
export const submitOrder = (data) => {
  return request({
    url: '/member/order',
    method: 'POST',
    data,
  })
}
