export default {
  data() {
    return {
      roles: [],
      loading: true,
      error: null,
      q: '',
      newRole: '',
      editId: null,
      editName: ''
    }
  },

  computed: {
    filteredRoles() {
      if (!this.q) return this.roles
      const q = this.q.toLowerCase().trim()
      return this.roles.filter(r => (r.name || '').toLowerCase().includes(q))
    }
  },

  async mounted() {
    await this.fetchRoles()
  },

  methods: {
    onSearch() {},

    async fetchRoles() {
      this.loading = true
      this.error = null
      try {
        const res = await this.$api.get('/roles')

        if (res.data && (res.data.status === 'success' || res.data.status === true) && Array.isArray(res.data.data)) {
          this.roles = res.data.data
        } else {
          this.error = 'Format data API tidak sesuai'
          console.warn('Unexpected roles response:', res.data)
        }
      } catch (err) {
        this.error = err.response?.data?.message || err.message
        console.error('Error fetch roles:', err)
      } finally {
        this.loading = false
      }
    },

    async createRole() {
      if (!this.newRole.trim()) return
      try {
        const res = await this.$api.post('/roles', { name: this.newRole })

        if (res.data && (res.data.status === 'success' || res.data.status === true) && res.data.data) {
          this.roles.push(res.data.data)
          this.newRole = ''
        } else {
          alert(res.data?.message || 'Respon create role tidak standar')
        }
      } catch (err) {
        alert('Gagal menambah role: ' + (err.response?.data?.message || err.message))
        console.error('Error create role:', err)
      }
    },

    startEdit(role) {
      this.editId = role.id
      this.editName = role.name
    },

    cancelEdit() {
      this.editId = null
      this.editName = ''
    },

    async updateRole(id) {
      if (!this.editName.trim()) {
        alert('Nama role tidak boleh kosong.')
        return
      }

      try {
        const res = await this.$api.put(`/roles/${id}`, { name: this.editName })

        if (res.data && (res.data.status === 'success' || res.data.status === true) && res.data.data) {
          const idx = this.roles.findIndex(r => r.id === id)
          if (idx !== -1) this.$set(this.roles, idx, res.data.data)
          this.cancelEdit()
        } else {
          alert(res.data?.message || 'Respon update role tidak standar')
        }
      } catch (err) {
        alert('Gagal mengupdate role: ' + (err.response?.data?.message || err.message))
        console.error('Error update role:', err)
      }
    },

    async deleteRole(id) {
      if (!confirm('Yakin hapus role ini?')) return
      try {
        const res = await this.$api.delete(`/roles/${id}`)

        if (res.data && (res.data.status === 'success' || res.data.status === true)) {
          this.roles = this.roles.filter(r => r.id !== id)
        } else {
          alert(res.data?.message || 'Respon delete role tidak standar')
        }
      } catch (err) {
        alert('Gagal menghapus role: ' + (err.response?.data?.message || err.message))
        console.error('Error delete role:', err)
      }
    }
  }
}
