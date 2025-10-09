<template>
  <div class="create-role-page">
    <div class="card border-0 shadow-lg rounded-4 overflow-hidden">
      <!-- Header -->
      <div
        class="card-header bg-gradient-primary text-white d-flex flex-column flex-md-row justify-content-between align-items-md-center p-4"
      >
        <div class="mb-3 mb-md-0">
          <h1 class="h4 fw-bold mb-1">➕ Tambah Role</h1>
          <small class="text-light opacity-75">
            Tambahkan peran baru yang dapat diberikan ke pengguna
          </small>
        </div>

        <nuxt-link
          to="/roles"
          class="btn btn-light btn-sm fw-semibold rounded-pill shadow-sm px-3"
        >
          ← Kembali
        </nuxt-link>
      </div>

      <!-- Body -->
      <div class="card-body bg-light-subtle p-4">
        <!-- Pesan sukses/gagal -->
        <div
          v-if="message"
          :class="['alert', messageType, 'rounded-3', 'shadow-sm', 'mb-4']"
        >
          {{ message }}
        </div>

        <form @submit.prevent="createRole" class="form">
          <!-- Nama Role -->
          <div class="mb-3">
            <label class="form-label fw-semibold">Nama Role</label>
            <input
              v-model="form.name"
              type="text"
              class="form-control rounded-3 shadow-sm border-0"
              placeholder="Masukkan nama role..."
              required
            />
          </div>

          <!-- Tombol Aksi -->
          <div class="d-flex flex-wrap gap-2 mt-4">
            <button type="submit" class="btn btn-primary rounded-pill shadow-sm px-4">
              💾 Simpan
            </button>

            <nuxt-link
              to="/roles"
              class="btn btn-outline-secondary rounded-pill shadow-sm px-4"
            >
              Batal
            </nuxt-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import logic from '@/assets/js/roles/create.js'

export default {
  ...logic,
  layout: 'admin', // gunakan layout admin (Sidebar + Navbar)
}
</script>

<style scoped>
/* 🌈 Gradasi header */
.bg-gradient-primary {
  background: linear-gradient(90deg, #007bff, #0056d2);
}

/* Wrapper */
.create-role-page {
  padding: 1.5rem;
  background-color: #f8f9fa;
  min-height: 100vh;
}

/* Card modern */
.card {
  border-radius: 1rem;
  border: none;
  backdrop-filter: blur(6px);
  overflow: hidden;
}

/* Input */
.form-control {
  transition: all 0.2s ease;
}
.form-control:focus {
  box-shadow: 0 0 0 0.25rem rgba(0, 123, 255, 0.25);
}

/* Tombol */
.btn {
  font-weight: 500;
  transition: all 0.2s ease;
}
.btn:hover {
  transform: translateY(-1px);
}

/* Responsif */
@media (max-width: 768px) {
  .card-header {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 0.8rem;
  }
}
</style>
