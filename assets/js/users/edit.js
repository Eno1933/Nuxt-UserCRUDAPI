import Multiselect from 'vue-multiselect'

export default {
  components: { Multiselect },

  data() {
    return {
      form: null,
      allRoles: [],         // daftar role dari API
      selectedRoles: [],    // role yang dipilih (array objek)
      loading: true,
      submitting: false,
      message: null,
      messageType: '',      // 'success' | 'error'
      error: null
    }
  },

  async mounted() {
    await this.loadRoles()
    await this.loadUser()
  },

  methods: {
    // =====================================================
    // 🧭 Ambil daftar role
    // =====================================================
    async loadRoles() {
      try {
        const res = await this.$api.get('/roles')
        if (res.data?.status === true && Array.isArray(res.data.data)) {
          this.allRoles = res.data.data
        } else if (Array.isArray(res.data)) {
          // fallback untuk API lama
          this.allRoles = res.data
        } else {
          console.warn('Format data roles tidak standar:', res.data)
        }
      } catch (err) {
        console.error('Gagal mengambil daftar roles:', err)
      }
    },

    // =====================================================
    // 🧭 Ambil data user berdasarkan ID
    // =====================================================
    async loadUser() {
      this.loading = true
      this.error = null
      try {
        const res = await this.$api.get(`/users/${this.$route.params.id}`)

        if (res.data?.status === true && res.data.data) {
          this.form = res.data.data

          // ✅ ubah roles menjadi array objek agar cocok dengan vue-multiselect
          this.selectedRoles = Array.isArray(this.form.roles)
            ? this.form.roles.map(r => ({ id: r.id, name: r.name }))
            : []
        } else {
          this.error = res.data?.message || 'Format response tidak sesuai'
          console.warn('Response tidak sesuai format:', res.data)
        }
      } catch (err) {
        this.error =
          err.response?.data?.message ||
          err.message ||
          'Gagal memuat data user'
        console.error('Error API:', err)
      } finally {
        this.loading = false
      }
    },

    // =====================================================
    // 🚀 Update data user ke API
    // =====================================================
    async updateUser() {
      this.message = null
      this.messageType = ''
      this.submitting = true
      try {
        const payload = { ...this.form }

        // kirim array role_id saja
        payload.roles = this.selectedRoles.map(r => r.id)

        // hapus password jika kosong
        if (!payload.password) delete payload.password

        const res = await this.$api.put(`/users/${this.form.id}`, payload)

        if (res.data?.status === true) {
          this.messageType = 'success'
          this.message = res.data?.message || '✅ User berhasil diperbarui.'
          setTimeout(() => this.$router.push('/users'), 800)
        } else {
          this.messageType = 'error'
          this.message = res.data?.message || '❌ Gagal memperbarui user.'
        }
      } catch (err) {
        this.messageType = 'error'
        this.message =
          err.response?.data?.message ||
          err.message ||
          '❌ Terjadi kesalahan saat memperbarui user.'
        console.error('Error API:', err)
      } finally {
        this.submitting = false
      }
    }
  }
}
