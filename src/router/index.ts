import { createRouter, createWebHistory } from 'vue-router'
import BasicLayout from "@/layout/BasicLayout.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Index',
      redirect: '/home',
      component: BasicLayout,
      children: [
        {
          path: '/home',
          name: 'Home',
          meta: { title: '首页', icon: 'HomeOutlined' },
          component: () => import('@/views/HomeView.vue'),
        },
        {
          path: '/divider',
          name: 'Divider',
          meta: { type: 'divider' },
          component: () => import('@/views/HomeView.vue'),
        },
        {
          path: '/link',
          name: 'link',
          meta: { title: '百度', icon: 'HomeOutlined' },
          component: () => import('@/views/HomeView.vue'),
        },
      ],
    },
  ],
})

export default router
