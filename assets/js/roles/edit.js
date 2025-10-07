export default {
  data() {
    return {
      form: null,
      loading: true,
      error: null
    }
  },

  async mounted() {
    await this.load()
  },

  methods: {
    // =====================================================
    // 🧭 Ambil data role berdasarkan ID
    // =====================================================
    async load() {
      this.loading = true
      this.error = null
      try {
        const res = await this.$api.get(`/roles/${this.$route.params.id}`)

        // Format baru: { status: true/false, message, data }
        if (res.data?.status === true && res.data.data) {
          this.form = res.data.data
        } else {
          this.error = res.data?.message || 'Format response tidak sesuai'
          console.warn('Response tidak sesuai format:', res.data)
        }
      } catch (err) {
        this.error =
          err.response?.data?.message ||
          err.message ||
          'Gagal mengambil data role'
        console.error('Error API:', err)
      } finally {
        this.loading = false
      }
    },

    // =====================================================
    // 🚀 Update data role ke API
    // =====================================================
    async updateRole() {
      try {
        const res = await this.$api.put(`/roles/${this.form.id}`, {
          name: this.form.name
        })

        // Cek hasil API terbaru
        if (res.data?.status === true) {
          alert(res.data?.message || '✅ Role berhasil diperbarui!')
          this.$router.push(`/roles/${this.form.id}`)
        } else {
          alert(res.data?.message || '❌ Gagal memperbarui role (format tidak sesuai).')
          console.warn('Unexpected response:', res.data)
        }
      } catch (err) {
        alert('❌ Gagal update role: ' + (err.response?.data?.message || err.message))
        console.error('Error API:', err)
      }
    }
  }
}
