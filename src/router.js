import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './components/HomePage.vue'
import ShoppingPage from './components/ShoppingPage.vue'
import CheckoutPage from './components/CheckoutPage.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage
  },
  {
    path: '/comprar',
    name: 'Comprar',
    component: ShoppingPage
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: CheckoutPage
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router