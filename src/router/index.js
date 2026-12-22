import HomeViewPage from '@/modules/pages/homepage/HomeView.page.vue'
import { createRouter, createWebHistory } from 'vue-router'

const routes = [

  // Index
  {
    name: 'index',
    path: '/',
    children: [
        {
          name: 'indexx',
          path: '',
          component: HomeViewPage,
        }
    ]
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        top: 120,
        behavior: 'smooth',
      }
    }
  }
})

export default router
