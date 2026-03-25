<template>
  <div class="shopping-cart text-default transition-colors duration-300">
    <h2 class="text-xl md:text-2xl font-semibold mb-6">Produtos Disponíveis</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="product in products" :key="product.id" class="card border p-4 md:p-6 rounded-lg shadow-sm hover:shadow-md transition duration-200 dark:border-slate-700">
        <h3 class="font-bold text-base md:text-lg mb-2">{{ product.name }}</h3>
        <p class="text-gray-600 text-sm md:text-base mb-3">{{ product.description }}</p>
        <p class="text-lg md:text-xl font-semibold text-green-600 mb-3">R$ {{ product.price.toFixed(2) }}</p>
        <button
          @click="addToCart(product)"
          class="w-full bg-blue-600 text-white px-4 py-2 md:py-3 rounded-lg hover:bg-blue-700 transition duration-200 text-sm md:text-base font-medium"
        >
          Adicionar ao Carrinho
        </button>
      </div>
    </div>

    <button
      @click="isCartOpen = true"
      class="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-full shadow-xl hover:bg-blue-700 transition duration-200"
    >
      <span class="text-xl">🛒</span>
      <span>Carrinho ({{ cart.length }})</span>
      <span class="font-bold">R$ {{ total.toFixed(2) }}</span>
    </button>

    <div
      v-show="isCartOpen"
      class="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
      @click.self="isCartOpen = false"
    >
      <div class="absolute right-0 top-0 h-full w-full max-w-md bg-slate-800 shadow-2xl p-6 overflow-y-auto">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-bold text-white">Meu Carrinho</h3>
          <button @click="isCartOpen = false" class="text-gray-400 hover:text-gray-200">Fechar ✕</button>
        </div>

        <div v-if="cart.length === 0" class="text-center py-10 text-gray-400">
          Carrinho vazio
        </div>

        <div v-else class="space-y-3">
          <div class="flex gap-2 overflow-x-auto pb-3">
            <button
              v-for="item in cart"
              :key="item.id"
              @click="selectedItemId = item.id"
              :class="[
                'px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap',
                selectedItemId === item.id ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
              ]"
            >
              ID {{ item.id }}
            </button>
          </div>

          <div v-if="selectedItem" class="card border p-3 rounded-lg border-slate-700 bg-slate-900">
            <div class="flex justify-between items-center mb-2">
              <div>
                <p class="font-semibold text-white">{{ selectedItem.name }}</p>
                <p class="text-sm text-gray-400">ID {{ selectedItem.id }} • Qtd: {{ selectedItem.quantity }}</p>
              </div>
              <button
                @click="removeFromCart(cart.findIndex(i => i.id === selectedItem.id))"
                class="bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600"
              >
                Remover
              </button>
            </div>
            <p class="text-gray-300 mb-1">{{ selectedItem.description }}</p>
            <p class="text-right font-bold text-green-500">Subtotal: R$ {{ (selectedItem.price * selectedItem.quantity).toFixed(2) }}</p>
          </div>

          <div v-else class="text-center text-gray-400 py-4">Nenhum item selecionado.</div>

          <div class="pt-4 border-t border-slate-700">
            <p class="text-lg font-bold text-white">Total: R$ {{ total.toFixed(2) }}</p>
            <button
              @click="router.push('/checkout')"
              :disabled="cart.length === 0"
              class="w-full mt-3 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Finalizar Compra
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { cartStore } from '../store/cart.js'

export default {
  name: 'ShoppingCart',
  setup() {
    const router = useRouter()
    const products = ref([
      { id: 1, name: 'Hobbit', description: 'Descrição do produto 1', price: 14.90 },
      { id: 2, name: 'Anão', description: 'Descrição do produto 2', price: 29.90 },
      { id: 3, name: 'Elfo', description: 'Descrição do produto 3', price: 39.90 },
      { id: 4, name: 'Mago', description: 'Descrição do produto 4', price: 69.90 },
    ])

    const cart = cartStore.items
    const selectedItemId = ref(null)

    const selectedItem = computed(() => {
      return cart.find(item => item.id === selectedItemId.value) || null
    })

    watch(cart, (newCart) => {
      if (newCart.length === 0) {
        selectedItemId.value = null
      } else if (!newCart.some(item => item.id === selectedItemId.value)) {
        selectedItemId.value = newCart[0].id
      }
    })

    const addToCart = (product) => {
      const existingItem = cart.find(item => item.id === product.id)
      if (existingItem) {
        existingItem.quantity++
      } else {
        cart.push({ ...product, quantity: 1 })
      }
      if (!selectedItemId.value) {
        selectedItemId.value = product.id
      }
    }

    const removeFromCart = (index) => {
      const removed = cart[index]
      cart.splice(index, 1)
      if (removed && selectedItemId.value === removed.id) {
        selectedItemId.value = cart.length ? cart[0].id : null
      }
    }

    const isCartOpen = ref(false)

    const closeCart = () => {
      isCartOpen.value = false
    }

    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        closeCart()
      }
    }

    onMounted(() => {
      window.addEventListener('keydown', handleEsc)
    })

    onUnmounted(() => {
      window.removeEventListener('keydown', handleEsc)
    })

    const total = computed(() => {
      return cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    })

    return {
      products,
      cart,
      isCartOpen,
      selectedItemId,
      selectedItem,
      addToCart,
      removeFromCart,
      closeCart,
      total,
      router
    }
  }
}
</script>

<style scoped>
/* Styles específicos do componente */
</style>