export default {
  data() {
    return {
      users: [],
      loading: true,
      error: null,
      q: '',
    }
  },

  computed: {
    filteredUsers() {
      // Jika tidak ada pencarian
      if (!this.q) return this.users

      const q = this.q.toLowerCase().trim()
      return this.users.filter(u =>
        (u.name || '').toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q)
      )
    },
  },

  async mounted() {
    await this.fetchUsers()
  },

  methods: {
    onSearch() {
      // Jika ingin debounce, tambahkan di sini
    },

    async fetchUsers() {
      this.loading = true
      this.error = null

      try {
        // Gunakan $axios atau plugin $api (pastikan sudah dikonfigurasi di Nuxt)
        const res = await this.$api.get('/users')

        // Validasi struktur response
        if (res.data?.status === true && Array.isArray(res.data.data)) {
          this.users = res.data.data
        } else {
          this.error = res.data?.message || 'Format data API tidak sesuai.'
          console.warn('Response tidak sesuai format:', res.data)
        }
      } catch (err) {
        this.error = err.response?.data?.message || err.message || 'Gagal memuat data pengguna.'
        console.error('Error API:', err)
      } finally {
        this.loading = false
      }
    },

    async deleteUser(id) {
      if (!confirm('Yakin ingin menghapus user ini?')) return

      try {
        const res = await this.$api.delete(`/users/${id}`)

        if (res.data?.status === true) {
          // Hapus dari daftar tanpa reload
          this.users = this.users.filter(u => u.id !== id)
          alert(res.data?.message || 'User berhasil dihapus.')
        } else {
          alert(res.data?.message || 'Gagal menghapus user.')
        }
      } catch (err) {
        alert('Gagal menghapus user: ' + (err.response?.data?.message || err.message))
        console.error('Delete user error:', err)
      }
    },
  },
}
