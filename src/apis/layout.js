import http from '@/utils/http'

export const getCategoryList = () => http.get('/home/category/head')
