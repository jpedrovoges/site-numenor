<template>
  <div class="w-screen min-h-screen overflow-x-hidden transition-colors duration-300 ease-in-out">
    <!-- Navigation -->
    <nav class="w-screen bg-white dark:bg-slate-900 dark:text-slate-100 shadow-lg fixed top-0 left-0 z-50">
      <div class="w-full px-4">
        <div class="flex justify-between items-center py-4">
          <router-link to="/" class="text-xl md:text-2xl font-bold text-blue-600">
            Rede Númenor
          </router-link>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex space-x-4">
            <router-link
              to="/"
              class="text-gray-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
              :class="{ 'bg-blue-100 text-blue-700 dark:bg-slate-700 dark:text-blue-200': $route.name === 'Home' }"
            >
              Início
            </router-link>
            <router-link
              to="/comprar"
              class="text-gray-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
              :class="{ 'bg-blue-100 text-blue-700 dark:bg-slate-700 dark:text-blue-200': $route.name === 'Comprar' }"
            >
              Produtos
            </router-link>
          </div>

          <!-- Mobile menu button -->
          <div class="md:hidden">
            <button
              @click="toggleMobileMenu"
              class="text-gray-700 hover:text-blue-600 focus:outline-none focus:text-blue-600"
            >
              <svg class="h-6 w-6 fill-current" viewBox="0 0 24 24">
                <path v-if="!isMobileMenuOpen" fill-rule="evenodd" d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z"/>
                <path v-else fill-rule="evenodd" d="M18.278 16.864a1 1 0 0 1-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 0 1-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 0 1 1.414-1.414l4.829 4.828 4.828-4.828a1 1 0 0 1 1.414 1.414l-4.828 4.829 4.828 4.828z"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile Navigation -->
        <div v-show="isMobileMenuOpen" class="md:hidden border-t border-gray-200 dark:border-gray-700 pt-4 pb-2">
          <div class="flex flex-col space-y-2">
            <router-link
              to="/"
              @click="closeMobileMenu"
              class="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
              :class="{ 'bg-blue-100 text-blue-700': $route.name === 'Home' }"
            >
              Início
            </router-link>
            <router-link
              to="/produtos"
              @click="closeMobileMenu"
              class="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition duration-200"
              :class="{ 'bg-blue-100 text-blue-700': $route.name === 'Produtos' }"
            >
              Comprar
            </router-link>
          </div>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="w-screen min-h-screen pt-20 bg-slate-950 text-white transition-colors duration-300">
      <router-view />
    </main>

  </div>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'App',
  setup() {
    const isMobileMenuOpen = ref(false)

    const toggleMobileMenu = () => {
      isMobileMenuOpen.value = !isMobileMenuOpen.value
    }

    const closeMobileMenu = () => {
      isMobileMenuOpen.value = false
    }

    return {
      isMobileMenuOpen,
      toggleMobileMenu,
      closeMobileMenu
    }
  }
}
</script>

<style>
/* Additional styles if needed */
</style>