<template>
  <div class="w-full bg-gray-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
    <div class="w-full max-w-7xl mx-auto px-4 py-6 md:py-8">
    <h1 class="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-center">Produtos Disponíveis</h1>
    <ShoppingCart />
    </div>
  </div>
</template>

<script>
import ShoppingCart from './ShoppingCart.vue'

export default {
  name: 'ShoppingPage',
  components: {
    ShoppingCart
  }
}
</script>

<style scoped>
/* Styles específicos da página de compras */
</style>