import axios from 'axios'
import { ElMessage } from 'element-plus'
import 'element-plus/theme-chalk/el-message.css'

const http = axios.create({
  baseURL: 'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout: 5000,
})

// 请求拦截器
http.interceptors.request.use(
  (config) => {
    // 在发送请求之前做些什么
    return config
  },
  (error) => {
    // 对请求错误做些什么
    return Promise.reject(error)
  },
)

// 响应拦截器
http.interceptors.response.use(
  // 2xx 范围内的状态码都会触发该函数。
  (response) => {
    return response.data
  },
  // 超出 2xx 范围的状态码都会触发该函数。
  (error) => {
    ElMessage.error(error.response.data.message || '请求失败')
    return Promise.reject(error)
  },
)

export default http
