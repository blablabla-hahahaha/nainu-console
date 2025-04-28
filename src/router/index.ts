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
          path: '/article',
          name: 'Article',
          meta: { title: '文章管理', icon: 'ReadOutlined' },
          redirect: '/article/list',
          children: [
            {
              path: '/article/list',
              name: 'ArticleList',
              meta: { title: '文章列表', hidden: true },
              component: () => import('@/views/article/list/ArticleList.vue'),
            },
            {
              path: '/article/edit',
              name: 'ArticleEdit',
              meta: { title: '文章编辑', hidden: true },
              component: () => import('@/views/article/edit/ArticleEdit.vue'),
            }
          ]
        },
        {
          path: '/test',
          name: 'Test',
          meta: { title: 'Test', icon: 'ReadOutlined' },
          component: () => import('@/views/test/TestView.vue'),
        }
      ],
    },
  ],
})

export default router
