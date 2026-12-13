import { createRouter, createWebHistory } from 'vue-router'
import TableView from '@/views/TableView.vue'
import NewBookForm from '@/components/NewBookForm.vue'
import FormView from '@/views/FormView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: TableView,
    },
    {
      path: '/new',
      name: 'form',
      component: FormView,
    },
  ],
})

export default router
