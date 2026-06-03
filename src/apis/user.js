import request from '@/utils/http'

export const login = (data) => request.post('/login', data)
