export default {
  data() {
    return {
      user: null,
      loading: true,
      error: null
    }
  },

  async mounted() {
    await this.fetchUser()
  },

  methods: {
    async fetchUser() {
      this.loading = true
      this.error = null

      try {
        const res = await this.$api.get(`/users/${this.$route.params.id}`)

        // ✅ Format API baru: { status: true/false, message, data }
        if (res.data?.status === true && res.data.data) {
          this.user = res.data.data

          // Pastikan roles dalam bentuk array
          if (!Array.isArray(this.user.roles)) {
            this.user.roles = []
          }
        } else {
          this.error = res.data?.message || 'Format response tidak sesuai'
          console.warn('Response tidak sesuai format:', res.data)
        }
      } catch (err) {
        this.error =
          err.response?.data?.message ||
          err.message ||
          'Gagal mengambil data user'
        console.error('Error API:', err)
      } finally {
        this.loading = false
      }
    }
  }
}
