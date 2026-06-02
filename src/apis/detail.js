import request from '@/utils/http'

// 获取商品详情
export const getDetail = (id) => request.get('/goods', { params: { id } })
