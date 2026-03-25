<template>
  <div class="w-full min-h-screen bg-slate-950 text-white py-10 px-4 md:px-8">
    <div class="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Formulário -->
      <div class="space-y-6">
        <div class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-slate-700">
          <h2 class="text-2xl font-bold mb-4">Formas de pagamento</h2>
          <div class="space-y-3">
            <button class="w-full text-left px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 hover:bg-slate-700">Pix <span class="text-emerald-300">(Mais rápido)</span></button>
            <button class="w-full text-left px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 hover:bg-slate-700">Mercado Pago</button>
            <button class="w-full text-left px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 hover:bg-slate-700">PayPal</button>
          </div>
        </div>

        <div class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-slate-700">
          <h2 class="text-2xl font-bold mb-4 text-slate-900 dark:text-slate-200">Informações de contato</h2>
          <div class="space-y-3">
            <input class="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700" placeholder="Nome completo" />
            <input class="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700" placeholder="Email" />
            <input class="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700" placeholder="Nickname" />
          </div>
          <label class="inline-flex items-center gap-2 mt-4">
            <input type="checkbox" class="accent-blue-500" />
            Eu aceito os termos e condições desta doação.
          </label>
        </div>
      </div>

      <!-- Resumo do pedido -->
      <div class="bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-700">
        <h2 class="text-2xl font-bold mb-4">Resumo do pedido</h2>
        <p class="mb-4 text-slate-400">Seu carrinho está vazio.</p>

        <div class="space-y-4 mb-4">
          <label class="block text-slate-300">Código de cupom</label>
          <input v-model="couponCode" type="text" placeholder="Digite o cupom" class="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-700" />
          <button
            @click="aplicarCupom"
            :disabled="!couponCode"
            class="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Aplicar Cupom
          </button>
        </div>

        <div class="space-y-3">
          <div class="flex justify-between"><span class="text-slate-300">Subtotal</span><span>R$ 0,00</span></div>
          <div class="flex justify-between"><span class="text-slate-300">Cupom</span><span>{{ appliedCoupon ? appliedCoupon.code + ' (' + appliedCoupon.percent + '%)' : 'Nenhum' }}</span></div>
          <div class="flex justify-between"><span class="text-slate-300">Descontos</span><span>R$ {{ discount.toFixed(2) }}</span></div>
          <div class="flex justify-between font-bold border-t border-slate-700 pt-3"><span>Total</span><span>R$ {{ total.toFixed(2) }}</span></div>
        </div>

        <button class="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold" :disabled="checkoutDisabled">Pagar R$ {{ total.toFixed(2) }}</button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'

export default {
  name: 'CheckoutPage',
  setup() {
    const couponCode = ref('')
    const appliedCoupon = ref(null)
    const subtotal = ref(0)

    const coupons = {
      NOME10: 10,
      VIP20: 20,
      SUPER30: 30
    }

    const discount = computed(() => {
      if (!appliedCoupon.value) return 0
      return (subtotal.value * appliedCoupon.value.percent) / 100
    })

    const total = computed(() => {
      const value = subtotal.value - discount.value
      return value > 0 ? value : 0
    })

    const aplicarCupom = () => {
      const code = couponCode.value.trim().toUpperCase()
      if (!code || !coupons[code]) {
        appliedCoupon.value = null
        return
      }
      appliedCoupon.value = {
        code,
        percent: coupons[code]
      }
      couponCode.value = ''
    }

    const checkoutDisabled = computed(() => subtotal.value <= 0)

    return {
      couponCode,
      appliedCoupon,
      subtotal,
      discount,
      total,
      aplicarCupom,
      checkoutDisabled
    }
  }
}
</script>

<style scoped>
</style>
