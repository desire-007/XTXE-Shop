import http from '@/utils/http'

// 获取轮播图
export const getBanner = () => http.get('/home/banner')
