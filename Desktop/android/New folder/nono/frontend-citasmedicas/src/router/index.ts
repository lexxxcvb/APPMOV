import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue')
  },
  {
    path: '/pacientes',
    name: 'Pacientes',
    component: () => import('../views/PacientesView.vue')
  },
  {
    path: '/medicos',
    name: 'Medicos',
    component: () => import('../views/MedicosView.vue')
  },
  {
    path: '/citas',
    name: 'Citas',
    component: () => import('../views/CitasView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

