<template>
  <div class="max-w-md mx-auto p-6">
    <h1 class="text-2xl font-bold mb-4">Login</h1>

    <form @submit.prevent="submitLogin" class="space-y-4">
      <input v-model="email" type="email" placeholder="Email" class="border p-2 w-full" />
      <input v-model="password" type="password" placeholder="Password" class="border p-2 w-full" />
      <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded">Login</button>
    </form>

    <p v-if="error" class="text-red-500 mt-2">{{ error }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      email: '',
      password: '',
      error: null
    }
  },
  methods: {
    async submitLogin() {
      try {
        const res = await this.$axios.$post('/login', {
          email: this.email,
          password: this.password
        })
        console.log('Login berhasil:', res)
        // bisa simpan token ke localStorage atau Vuex
      } catch (err) {
        this.error = err.response?.data?.message || 'Login gagal'
      }
    }
  }
}
</script>
