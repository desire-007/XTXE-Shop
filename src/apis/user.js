import request from '@/utils/http'

export const login = ({ account, password }) => request.post('/login', { account, password })
