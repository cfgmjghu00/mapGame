import { createRouter, createWebHistory } from 'vue-router'

import map from '@/views/map.vue'
import gogo from '@/views/gogo.vue'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      children: [
        { path: '', name: '', component: map, meta: { title: '場景一' } },
        { path: 'gogo', name: 'gogo', component: gogo, meta: { title: '戰鬥場景' } },
      ],
    },
  ],
})

export default router
