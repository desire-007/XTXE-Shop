import request from '@/utils/http'

export const login = ({ account, password }) => request.post('/login', { account, password })
// 获取猜你喜欢列表
export const getLikeListApi = (limit) => request.get('/goods/relevant', { params: { limit } })
