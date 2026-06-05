import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/login', component: () => import('@/views/Login/index.vue') },
    {
      path: '/',
      component: () => import('@/views/Layout/index.vue'),
      children: [
        { path: '', component: () => import('@/views/Home/index.vue') },
        { path: '/category/:id?', component: () => import('@/views/Category/index.vue') },
        { path: '/category/sub/:id?', component: () => import('@/views/SubCategory/index.vue') },
        { path: '/detail/:id?', component: () => import('@/views/Detail/index.vue') },
        { path: '/cartList', component: () => import('@/views/CartList/index.vue') },
        { path: '/checkout', component: () => import('@/views/CheckOut/index.vue') },
        { path: '/pay', component: () => import('@/views/Pay/index.vue') },
        { path: '/paycallback', component: () => import('@/views/Pay/PayBack.vue') },
        {
          path: '/member',
          component: () => import('@/views/Member/index.vue'),
          redirect: '/member/user',
          children: [
            { path: 'user', component: () => import('@/views/Member/components/UserInfo.vue') },
            {
              path: 'order',
              component: () => import('@/views/Member/components/UserOrder.vue'),
            },
          ],
        },
      ],
    },
  ],
  scrollBehavior: () => ({ top: 0, behavior: 'smooth' }),
  // 其他路由...
})

export default router
