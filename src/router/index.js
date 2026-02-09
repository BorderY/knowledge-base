import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/edit/:id?',
    name: 'edit',
    component: () => import('../views/EditView.vue')
  },
  {
    path: '/preview/:id',
    name: 'preview',
    component: () => import('../views/PreviewView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router