import request from '@/utils/http'

export const login = ({ account, password }) => request.post('/login', { account, password })
// 获取猜你喜欢列表
export const getLikeListApi = (limit) => request.get('/goods/relevant', { params: { limit } })
// 获取订单列表
// export const getUserOrder = (params) => {
//   return request({
//     url: '/member/order',
//     method: 'GET',
//     params,
//   })
// }
export const getUserOrder = (params) => request.get('/member/order', { params })
