export default {
  data() {
    return {
      role: null,
      loading: true,
      error: null
    }
  },

  async mounted() {
    await this.fetchRole()
  },

  methods: {
    // =====================================================
    // 🧭 Ambil data role berdasarkan ID
    // =====================================================
    async fetchRole() {
      this.loading = true
      this.error = null
      try {
        const res = await this.$api.get(`/roles/${this.$route.params.id}`)

        // ✅ Format baru: { status: true/false, message, data }
        if (res.data?.status === true && res.data.data) {
          this.role = res.data.data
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
    // 🗑️ Hapus role berdasarkan ID
    // =====================================================
    async deleteRole(id) {
      if (!confirm('Yakin ingin menghapus role ini?')) return

      try {
        const res = await this.$api.delete(`/roles/${id}`)

        if (res.data?.status === true) {
          alert(res.data?.message || '✅ Role berhasil dihapus.')
          this.$router.push('/roles')
        } else {
          alert(res.data?.message || '❌ Gagal menghapus role (format tidak sesuai).')
          console.warn('Unexpected response:', res.data)
        }
      } catch (err) {
        alert('❌ Gagal menghapus role: ' + (err.response?.data?.message || err.message))
        console.error('Error API:', err)
      }
    }
  }
}
