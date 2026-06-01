import http from '@/utils/http'

// 获取轮播图
export const getBanner = (params = {}) => {
  const { distributionSite = '1' } = params
  return http.get('/home/banner', { params: { distributionSite } })
}
// 获取新鲜好物
export const getNew = () => http.get('/home/new')
// 获取热门推荐
export const getHot = () => http.get('/home/hot')
// 获取热门品牌
export const getBrand = () => http.get('/home/goods')
