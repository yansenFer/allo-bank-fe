import { createRouter, createWebHistory } from 'vue-router'
import RocketView from '../views/RocketView.vue'
import DetailRocketView from '../views/DetailRocketView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'rocket',
      component: RocketView,
    },
    {
      path: '/detail-rocket/:id',
      name: 'detail rocket',
      component: DetailRocketView,
    },
  ],
})

export default router
