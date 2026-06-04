import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/login', component: () => import('@/views/login/index.vue') },
    {
      path: '/',
      component: () => import('@/views/layout/index.vue'),
      children: [
        { path: '', component: () => import('@/views/Home/index.vue') },
        { path: '/category/:id?', component: () => import('@/views/Category/index.vue') },
        { path: '/category/sub/:id?', component: () => import('@/views/subCategory/index.vue') },
        { path: '/detail/:id?', component: () => import('@/views/Detail/index.vue') },
        { path: '/cartList', component: () => import('@/views/CartList/index.vue') },
      ],
    },
  ],
  scrollBehavior: () => ({ top: 0, behavior: 'smooth' }),
  // 其他路由...
})

export default router
