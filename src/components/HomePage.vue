<template>
  <div class="w-screen min-h-screen bg-white text-gray-900 dark:bg-slate-950 dark:text-gray-100 overflow-x-hidden">
    <!-- Hero full viewport -->
    <div class="w-screen min-h-screen bg-linear-to-r from-blue-500 to-cyan-400 dark:from-slate-900 dark:to-slate-800 flex flex-col items-center justify-center text-center px-4 md:px-8">
      <h1 class="text-3xl md:text-5xl font-bold text-white drop-shadow-lg mb-4 leading-tight">
        Bem-vindos à Rede Númenor
      </h1>
      <p class="text-sm md:text-lg text-white/90 max-w-3xl">
        Descubra produtos incríveis com preços acessíveis.
        Sua experiência de compras começa aqui!
      </p>
    </div>

    <!-- Cart Icon -->
    <router-link
      v-if="cartStore.items.length > 0"
      to="/comprar"
      class="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-full shadow-xl hover:bg-blue-700 transition duration-200"
    >
      <FontAwesomeIcon :icon="['fas', 'shopping-cart']" class="text-xl" />
      <span>Carrinho ({{ cartStore.items.length }})</span>
    </router-link>

    <!-- Call to action -->
    <div class="w-full px-4 py-8 md:py-16 bg-gray-50 dark:bg-slate-900">
      <div class="text-center mb-10">
        <div class="space-y-4">
          <router-link
            to="/comprar"
            class="inline-block bg-blue-600 text-white px-6 md:px-8 py-3 rounded-lg text-base md:text-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-lg hover:shadow-xl"
          >
            Acessar Loja
          </router-link>
          <p class="text-sm md:text-base text-gray-600">
            Navegue pelos nossos produtos e adicione ao carrinho
          </p>
        </div>
      </div>

      <!-- Discord Section -->
      <div class="w-full px-4 py-8 md:py-16 bg-gray-100">
        <div class="text-center">
          <FontAwesomeIcon :icon="['fab', 'discord']" class="text-5xl mb-4 text-indigo-700 dark:text-indigo-300" />
          <h2 class="text-2xl md:text-3xl font-bold mb-4 text-gray-600">Junte-se à nossa comunidade no Discord</h2>
          <p class="text-sm md:text-base text-gray-600 mb-6">
            Conecte-se com outros jogadores, participe de discussões e fique por dentro das novidades!
          </p>
          <div class="mb-6"></div>
          <a
            href="https://discord.gg/your-invite-link"
            target="_blank"
            class="inline-block bg-indigo-600 text-white px-6 md:px-8 py-3 rounded-lg text-base md:text-lg font-semibold hover:bg-indigo-700 transition duration-300 shadow-lg hover:shadow-xl"
          >
            Entrar no Discord
          </a>
        </div>
      </div>

      <!-- Features Section -->
      <div class="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        <div class="text-center p-4 md:p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-lg transition duration-300">
          <div class="text-3xl md:text-4xl mb-4">🛒</div>
          <h3 class="text-lg md:text-xl font-semibold mb-2">Produtos Variados</h3>
          <p class="text-sm md:text-base text-gray-600">Encontre tudo que você precisa em um só lugar</p>
        </div>
        <div class="text-center p-4 md:p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-lg transition duration-300">
          <div class="text-3xl md:text-4xl mb-4">💳</div>
          <h3 class="text-lg md:text-xl font-semibold mb-2">Pagamento Seguro</h3>
          <p class="text-sm md:text-base text-gray-600">Transações protegidas e confiáveis</p>
        </div>
        <div class="text-center p-4 md:p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-lg transition duration-300 sm:col-span-2 lg:col-span-1">
          <div class="text-3xl md:text-4xl mb-4">🚚</div>
          <h3 class="text-lg md:text-xl font-semibold mb-2">Entrega Rápida</h3>
          <p class="text-sm md:text-base text-gray-600">Receba seus produtos imediatamente no servidor</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { cartStore } from '../store/cart.js'

export default {
  name: 'HomePage',
  components: {
    FontAwesomeIcon
  },
  setup() {
    return {
      cartStore
    }
  }
}
</script>

<style scoped>
/* Styles específicos da homepage */
</style>