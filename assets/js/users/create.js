import Multiselect from 'vue-multiselect'

export default {
  components: { Multiselect },

  data() {
    return {
      form: {
        name: '',
        email: '',
        password: '',
        roles: []
      },
      allRoles: [],         // daftar role dari API
      selectedRoles: [],    // role yang dipilih (array objek)
      submitting: false,
      message: null,
      messageType: ''       // 'success' | 'error'
    }
  },

  async mounted() {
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
      console.error('Gagal ambil roles:', err)
    }
  },

  watch: {
    selectedRoles(newVal) {
      this.form.roles = newVal.map(r => r.id)
    }
  },

  methods: {
    // =====================================================
    // 🧩 Validasi form input
    // =====================================================
    validate() {
      if (!this.form.name || !this.form.email) {
        this.messageType = 'error'
        this.message = 'Nama dan email wajib diisi.'
        return false
      }

      const re = /\S+@\S+\.\S+/
      if (!re.test(this.form.email)) {
        this.messageType = 'error'
        this.message = 'Format email tidak valid.'
        return false
      }

      return true
    },

    // =====================================================
    // 🚀 Kirim data user baru ke API
    // =====================================================
    async createUser() {
      this.message = null
      this.messageType = ''
      if (!this.validate()) return

      this.submitting = true
      try {
        const res = await this.$api.post('/users', this.form)

        // API baru: { status: true/false, message, data }
        if (res.data?.status === true) {
          this.messageType = 'success'
          this.message = res.data?.message || '✅ User berhasil ditambahkan.'
          setTimeout(() => this.$router.push('/users'), 800)
        } else {
          this.messageType = 'error'
          this.message = res.data?.message || '❌ Gagal menambahkan user.'
          console.warn('Unexpected response:', res.data)
        }
      } catch (err) {
        this.messageType = 'error'
        this.message =
          err.response?.data?.message ||
          err.message ||
          '❌ Terjadi kesalahan saat membuat user.'
        console.error('Error API:', err)
      } finally {
        this.submitting = false
      }
    }
  }
}
