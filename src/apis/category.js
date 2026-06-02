import request from '@/utils/http'
// 获取分类列表
export const getCategory = (id) => request.get('/category', { params: { id } })
// 获取子分类列表
export const getSubCategory = (id) => request.get('/category/sub/filter', { params: { id } })
// 获取商品列表
export const getGoods = (data) => request.post('/category/goods/temporary', { ...data })
