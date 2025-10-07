export default {
  data() {
    return {
      users: [],
      loading: true,
      error: null,
      q: ''
    }
  },

  computed: {
    filteredUsers() {
      if (!this.q) return this.users
      const q = this.q.toLowerCase().trim()
      return this.users.filter(u =>
        (u.name || '').toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q)
      )
    }
  },

  async mounted() {
    await this.fetchUsers()
  },

  methods: {
    onSearch() {
      // bisa tambahkan debounce di sini jika mau
    },

    async fetchUsers() {
      this.loading = true
      this.error = null
      try {
        const res = await this.$api.get('/users')
        // Sesuaikan dengan format baru: status = true/false
        if (res.data?.status === true && Array.isArray(res.data.data)) {
          this.users = res.data.data
        } else {
          this.error = res.data?.message || 'Format data API tidak sesuai'
          console.warn('Response tidak sesuai format:', res.data)
        }
      } catch (err) {
        this.error = err.response?.data?.message || err.message || 'Gagal memuat data'
        console.error('Error API:', err)
      } finally {
        this.loading = false
      }
    },

    async deleteUser(id) {
      if (!confirm('Yakin ingin menghapus user ini?')) return

      try {
        const res = await this.$api.delete(`/users/${id}`)
        // Sesuaikan dengan status true/false
        if (res.data?.status === true) {
          this.users = this.users.filter(u => u.id !== id)
          alert(res.data?.message || 'User berhasil dihapus.')
        } else {
          alert(res.data?.message || 'Gagal menghapus user.')
        }
      } catch (err) {
        alert('Gagal menghapus user: ' + (err.response?.data?.message || err.message))
      }
    }
  }
}
