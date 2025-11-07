import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'PhoneAuth',
    component: () => import('@/pages/PhoneAuth.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
