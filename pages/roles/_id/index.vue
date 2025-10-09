<template>
  <div class="detail-role-page">
    <div class="card border-0 shadow-lg rounded-4 overflow-hidden">
      <!-- Header -->
      <div
        class="card-header bg-gradient-primary text-white d-flex flex-column flex-md-row justify-content-between align-items-md-center p-4"
      >
        <div class="mb-3 mb-md-0">
          <h1 class="h4 fw-bold mb-1">📜 Detail Role</h1>
          <small class="text-light opacity-75">
            Lihat informasi lengkap tentang role ini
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

          <div v-else-if="role" class="bg-white p-4 rounded-4 shadow-sm">
            <table class="table table-borderless align-middle mb-4">
              <tbody>
                <tr>
                  <th class="text-secondary fw-semibold" style="width: 180px;">ID</th>
                  <td>{{ role.id }}</td>
                </tr>
                <tr>
                  <th class="text-secondary fw-semibold">Nama</th>
                  <td>{{ role.name }}</td>
                </tr>
                <tr>
                  <th class="text-secondary fw-semibold">Dibuat</th>
                  <td>{{ role.created_at || '-' }}</td>
                </tr>
              </tbody>
            </table>

            <div class="d-flex flex-wrap gap-2 mt-4">
              <nuxt-link
                :to="`/roles/${role.id}/edit`"
                class="btn btn-primary rounded-pill shadow-sm px-4"
              >
                ✏️ Edit
              </nuxt-link>

              <button
                @click="deleteRole(role.id)"
                class="btn btn-outline-danger rounded-pill shadow-sm px-4"
              >
                🗑️ Hapus
              </button>

              <nuxt-link
                to="/roles"
                class="btn btn-outline-secondary rounded-pill shadow-sm px-4"
              >
                ← Kembali
              </nuxt-link>
            </div>
          </div>

          <div v-else class="alert alert-warning text-center mt-4 rounded-3 shadow-sm">
            Role tidak ditemukan...
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import logic from '@/assets/js/roles/detail.js'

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
.detail-role-page {
  padding: 1.5rem;
  background-color: #f8f9fa;
  min-height: 100vh;
}

/* Card */
.card {
  border-radius: 1rem;
  border: none;
  backdrop-filter: blur(6px);
  overflow: hidden;
}

/* Tombol animasi lembut */
.btn {
  font-weight: 500;
  transition: all 0.2s ease;
}
.btn:hover {
  transform: translateY(-1px);
}

/* Table tampilan rapi */
th {
  width: 150px;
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
