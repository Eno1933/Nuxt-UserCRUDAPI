export default {
  data() {
    return {
      form: { name: '' },
      message: null,
      messageType: '' // 'success' | 'error'
    }
  },

  methods: {
    // =====================================================
    // 🧩 Validasi input
    // =====================================================
    validate() {
      if (!this.form.name) {
        this.messageType = 'error'
        this.message = 'Nama role wajib diisi.'
        return false
      }
      return true
    },

    // =====================================================
    // 🚀 Kirim data role baru ke API
    // =====================================================
    async createRole() {
      this.message = null
      this.messageType = ''
      if (!this.validate()) return

      try {
        const res = await this.$api.post('/roles', this.form)

        // ✅ Format API baru: { status: true/false, message, data }
        if (res.data?.status === true && res.data.data) {
          this.messageType = 'success'
          this.message = res.data?.message || '✅ Role berhasil ditambahkan.'
          setTimeout(() => this.$router.push('/roles'), 700)
        } else {
          this.messageType = 'error'
          this.message = res.data?.message || '❌ Respon API tidak sesuai format.'
          console.warn('Unexpected API response:', res.data)
        }
      } catch (err) {
        this.messageType = 'error'
        this.message =
          err.response?.data?.message ||
          err.message ||
          '❌ Gagal menambahkan role.'
        console.error('Error API:', err)
      }
    }
  }
}
