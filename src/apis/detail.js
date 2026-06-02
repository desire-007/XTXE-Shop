import request from '@/utils/http'

// 获取商品详情
export const getDetail = (id) => request.get('/goods', { params: { id } })
// 获取推荐商品
export const getRecommend = (id, type, limit = 3) =>
  request.get('/goods/hot', { params: { id, type, limit } })
