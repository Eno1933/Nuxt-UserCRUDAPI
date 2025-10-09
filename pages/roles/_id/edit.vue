<template>
  <div class="edit-role-page">
    <div class="card border-0 shadow-lg rounded-4 overflow-hidden">
      <!-- Header -->
      <div
        class="card-header bg-gradient-primary text-white d-flex flex-column flex-md-row justify-content-between align-items-md-center p-4"
      >
        <div class="mb-3 mb-md-0">
          <h1 class="h4 fw-bold mb-1">✏️ Edit Role</h1>
          <small class="text-light opacity-75">
            Ubah informasi role sesuai kebutuhan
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
        <div v-if="loading" class="text-center my-5">
          <div class="spinner-border text-primary mb-2" role="status"></div>
          <div>Memuat data...</div>
        </div>

        <div v-else>
          <div v-if="error" class="alert alert-danger rounded-3 shadow-sm">
            {{ error }}
          </div>

          <div v-else-if="form" class="bg-white p-4 rounded-4 shadow-sm">
            <form @submit.prevent="updateRole" class="form">
              <!-- Nama Role -->
              <div class="mb-3">
                <label class="form-label fw-semibold">Nama Role</label>
                <input
                  v-model="form.name"
                  type="text"
                  class="form-control rounded-3 shadow-sm border-0"
                  placeholder="Nama role"
                  required
                />
              </div>

              <!-- Tombol Aksi -->
              <div class="d-flex flex-wrap gap-2 mt-4">
                <button
                  type="submit"
                  class="btn btn-primary rounded-pill shadow-sm px-4"
                >
                  <span v-if="submitting" class="spinner-border spinner-border-sm me-1"></span>
                  <span v-if="!submitting">💾 Update</span>
                  <span v-else> Menyimpan... </span>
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

          <div v-else class="alert alert-warning text-center mt-4 rounded-3 shadow-sm">
            Data role tidak ditemukan...
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import logic from '@/assets/js/roles/edit.js'

export default {
  ...logic,
  layout: 'admin', // ✅ gunakan layout admin (Sidebar + Navbar)
}
</script>

<style scoped>
/* 🌈 Gradasi header */
.bg-gradient-primary {
  background: linear-gradient(90deg, #007bff, #0056d2);
}

/* Wrapper */
.edit-role-page {
  padding: 1.5rem;
  background-color: #f8f9fa;
  min-height: 100vh;
}

/* Card halus dan elegan */
.card {
  backdrop-filter: blur(6px);
  border-radius: 1rem;
  overflow: hidden;
  border: none;
}

/* Input form */
.form-control {
  transition: all 0.2s ease;
}
.form-control:focus {
  box-shadow: 0 0 0 0.25rem rgba(0, 123, 255, 0.25);
}

/* Tombol animasi lembut */
.btn {
  font-weight: 500;
  transition: all 0.2s ease;
}
.btn:hover {
  transform: translateY(-1px);
}

/* Responsif header */
@media (max-width: 768px) {
  .card-header {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 0.8rem;
  }
}
</style>
